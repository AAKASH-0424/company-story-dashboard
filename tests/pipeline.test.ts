import { describe, expect, it } from "vitest";
import sample from "../data/filings.json";
import { MAX_RECORDS } from "../lib/filings";
import { normalizeDate } from "../lib/normalize";
import { processDataset } from "../lib/pipeline";

const account = (start: number, revenue = 100, extra: Record<string, unknown> = {}) => ({
  id: `A${start}`, form: "Accounts", filed: `${start + 1}-10-01`,
  financial_year: `${start}-${String((start + 1) % 100).padStart(2, "0")}`,
  revenue, profit: 10, unit: "rupees", ...extra,
});

function process(filings: unknown[]) {
  const result = processDataset({ company: "Test Company", filings });
  if (!result.ok) throw new Error(result.error);
  return result.data;
}

describe("calendar and validation", () => {
  it.each(["2024-02-29", "29/02/2024"])("normalizes %s", value => {
    expect(normalizeDate(value)).toBe("2024-02-29");
  });

  it.each(["2023-02-29", "29/02/1900", "31/04/2024", "2024-13-01", "0000-01-01", "2024/04/05"])("rejects %s", value => {
    expect(normalizeDate(value)).toBeNull();
  });

  it.each([null, [], { filings: [] }, { company: "Company", filings: {} }])("rejects malformed root %j", input => {
    expect(processDataset(input).ok).toBe(false);
  });

  it("supports empty filings", () => {
    expect(process([])).toMatchObject({ uniqueCount: 0, latest: null, margin: null, years: [] });
  });

  it("quarantines invalid rows and preserves unknown filings", () => {
    const result = process([
      null, account(2020, 100, { financial_year: "2020-22" }),
      { id: "X", form: "Unfamiliar", filed: "2023-12-31", financial_year: null, extra: "preserved" },
    ]);
    expect(result.rejected).toHaveLength(2);
    expect(result.events[0]).toMatchObject({ id: "X", year: null, raw: { extra: "preserved" } });
  });

  it("rejects unknown units and invalid normalized values with an explanation", () => {
    const result = process([
      account(2021, 1, { unit: "dollars" }),
      account(2022, Number.MAX_SAFE_INTEGER, { unit: "crores" }),
      account(2023, 1, { profit: Infinity }),
    ]);
    expect(result.rejected).toHaveLength(3);
    expect(result.rejected[0].reason).toMatch(/unsupported monetary unit/i);
    expect(result.years.every(year => year.availability === "Withdrawn")).toBe(true);
  });
});

describe("effective records and chronology", () => {
  it("deduplicates equivalent dates, units and property order", () => {
    const first = account(2021, 29000);
    const result = process([{ ...first, filed: "01/10/2022", unit: "lakhs", revenue: 0.29, profit: 0.0001 }, first]);
    expect(result.events).toHaveLength(1);
    expect(result.records.map(x => x.status)).toEqual(["Effective", "Duplicate"]);
    expect(result.latest?.revenue).toBe(29000);
  });

  it("withholds conflicting IDs including combinations with invalid rows", () => {
    expect(process([account(2021), account(2021, 110)])).toMatchObject({
      latest: null, uniqueCount: 1, events: [], issues: [{ category: "Conflicting filing ID" }],
    });
    expect(process([account(2021), account(2021, 2, { unit: "dollars" })]).latest).toBeNull();
  });

  it("applies a later explicit revision and retains the original", () => {
    const original = account(2021);
    const revised = { ...original, id: "Revision", revenue: 90, filed: "2022-11-01", note: "Revised" };
    expect(process([revised, original])).toMatchObject({
      latest: { filingId: "Revision", revenue: 90 },
      events: [{ id: original.id, status: "Superseded" }, { id: "Revision", status: "Revised" }],
    });
    expect(process([original, { ...revised, note: "Other" }]).latest).toBeNull();
    expect(process([original, { ...revised, filed: original.filed }]).latest).toBeNull();
  });

  it("resolves a revision after removing equivalent duplicate rows of that revision", () => {
    const original = account(2021);
    const revised = { ...original, id: "Revision", revenue: 90, filed: "01/11/2022", note: "Revised" };
    const result = process([revised, original, { ...revised, filed: "2022-11-01", note: " revised " }]);
    expect(result.latest).toMatchObject({ filingId: "Revision", revenue: 90 });
    expect(result.records.map(record => [record.id, record.status])).toEqual([
      [original.id, "Superseded"], ["Revision", "Revised"], ["Revision", "Duplicate"],
    ]);
  });

  it("sorts normalized dates and uses IDs as a tie-breaker", () => {
    const event = { form: "Other", filed: "04/05/2024" };
    expect(process([
      { ...event, id: "C" }, { ...event, id: "A" }, { ...event, id: "B", filed: "2023-01-01" },
    ]).events.map(x => x.id)).toEqual(["B", "A", "C"]);
  });

  it("flags possible loan chronology without merging records", () => {
    const loan = { lender: "Sample Bank", amount_inr: 12000000 };
    const result = process([
      { ...loan, id: "R", form: "Loan registered", filed: "2020-01-20" },
      { ...loan, id: "P", form: "Loan repaid", filed: "30/06/2019" },
    ]);
    expect(result.events).toHaveLength(2);
    expect(result.issues.find(x => x.category.includes("loan"))).toMatchObject({ level: "Review", references: ["P", "R"] });
  });

  it("does not flag two correctly ordered loans with the same lender and amount", () => {
    const loan = { lender: "Sample Bank", amount_inr: 12000000 };
    const result = process([
      { ...loan, id: "R1", form: "Loan registered", filed: "2019-01-10" },
      { ...loan, id: "P1", form: "Loan repaid", filed: "2019-06-30" },
      { ...loan, id: "R2", form: "Loan registered", filed: "2020-01-20" },
      { ...loan, id: "P2", form: "Loan repaid", filed: "2020-06-30" },
    ]);
    expect(result.events).toHaveLength(4);
    expect(result.issues.some(issue => issue.category === "Possible loan chronology conflict")).toBe(false);
  });
});

describe("financial accuracy", () => {
  it.each([["rupees", 2], ["lakhs", 200000], ["crores", 20000000]])("converts %s", (unit, expected) => {
    const result = process([
      account(2022, 2, { unit, profit: -2 }),
      { id: "I", form: "Incorporation", filed: "2022-01-01", unit, capital_inr: 2 },
    ]);
    expect(result.latest).toMatchObject({ revenue: expected, profit: -expected });
    expect(result.incorporated?.raw.capital_inr).toBe(2);
  });

  it("distinguishes gaps, losses and zero and guards denominators", () => {
    const result = process([account(2020), account(2022, 0, { profit: -50 }), account(2023, 0, { profit: 0 })]);
    expect(result.years.map(x => [x.revenue, x.profit, x.growth])).toEqual([
      [100, 10, null], [null, null, null], [0, -50, null], [0, 0, null],
    ]);
    expect(result.margin).toBeNull();
    expect(process([account(2020), account(2021, 0)]).latest?.growth).toBe(-1);
  });

  it("flags a configurable drop and rebound and skips gaps", () => {
    const filings = [account(2001, 1000), account(2002, 10), account(2003, 500)];
    expect(process(filings).years.map(x => [x.suspicious, x.flaggedComparison])).toEqual([
      [false, false], [true, true], [false, true],
    ]);
    expect(process([filings[0], filings[2]]).years.some(x => x.suspicious)).toBe(false);
    const stricter = processDataset({ company: "Test", filings }, { dropFraction: 0.9, reboundMultiple: 100 });
    expect(stricter.ok && stricter.data.years.some(x => x.suspicious)).toBe(false);
  });

  it("reconciles the unmodified sample to the exact annual baseline", () => {
    const result = process(sample.filings);
    expect(result).toMatchObject({ rawCount: 19, uniqueCount: 18, firstDate: "2016-07-11", lastDate: "2025-10-30" });
    expect(result.years.map(x => [x.year, x.revenue, x.profit])).toEqual([
      ["2016-17", 1840000, -310000], ["2017-18", 9640000, 410000],
      ["2018-19", 21470000, 1820000], ["2019-20", 19830000, -2260000],
      ["2020-21", null, null], ["2021-22", 41290000, 2980000],
      ["2022-23", 63800000, 5400000], ["2023-24", 891000, 77000],
      ["2024-25", 112460000, 10230000],
    ]);
    expect(result.latest?.filingId).toBe("S1266");
    expect(result.highest?.filingId).toBe("S1266");
    expect(result.margin).toBeCloseTo(0.090965677, 8);
    expect(result.years.find(x => x.year === "2021-22")?.growth).toBeNull();
    expect(result.years.find(x => x.year === "2023-24")?.suspicious).toBe(true);
  });

  it("keeps both S1081 source rows and uses one canonical event and account", () => {
    const result = process(sample.filings);
    expect(result.records.filter(record => record.id === "S1081")).toMatchObject([
      { originalDate: "29/10/2019", date: "2019-10-29", status: "Effective" },
      { originalDate: "2019-10-29", date: "2019-10-29", status: "Duplicate" },
    ]);
    expect(result.events.filter(record => record.id === "S1081")).toHaveLength(1);
    expect(result.years.filter(point => point.year === "2018-19")).toMatchObject([
      { filingId: "S1081", revenue: 21_470_000, profit: 1_820_000 },
    ]);
    expect(result.issues).toContainEqual(expect.objectContaining({
      level: "Processed", category: "Duplicate filing", references: ["S1081"],
    }));
  });

  it("uses S1171 as the effective FY 2021–22 account and keeps S1166 in history", () => {
    const result = process(sample.filings);
    expect(result.events.filter(record => record.year === "2021-22" && record.form === "Accounts")).toMatchObject([
      { id: "S1166", status: "Superseded" },
      { id: "S1171", status: "Revised", raw: { note: "Revised" } },
    ]);
    expect(result.years.filter(point => point.year === "2021-22")).toMatchObject([
      { filingId: "S1171", revenue: 41_290_000, profit: 2_980_000 },
    ]);
    expect(result.issues).toContainEqual(expect.objectContaining({
      level: "Processed", category: "Revised accounts", references: ["2021-22", "S1166", "S1171"],
    }));
  });

  it("flags the sample anomalies while preserving the reported figures and loan events", () => {
    const snapshot = structuredClone(sample.filings);
    const result = process(sample.filings);
    expect(sample.filings).toEqual(snapshot);
    expect(result.records.find(record => record.id === "S1239")).toMatchObject({
      status: "Effective", raw: { revenue: 8.91, profit: 0.77, unit: "lakhs" },
      revenue: 891_000, profit: 77_000,
    });
    expect(result.years.find(point => point.year === "2023-24")).toMatchObject({
      filingId: "S1239", suspicious: true, flaggedComparison: true, revenue: 891_000, profit: 77_000,
    });
    expect(result.years.find(point => point.year === "2024-25")?.flaggedComparison).toBe(true);
    expect(result.events.filter(record => record.id === "S1190" || record.id === "S1102")).toMatchObject([
      { id: "S1190", form: "Loan repaid", originalDate: "2019-06-30", date: "2019-06-30", status: "Recorded" },
      { id: "S1102", form: "Loan registered", originalDate: "2020-01-20", date: "2020-01-20", status: "Recorded" },
    ]);
    expect(result.issues.filter(issue => issue.level === "Review")).toMatchObject([
      { category: "Unusual revenue change", references: ["2023-24", "S1239"] },
      { category: "Possible loan chronology conflict", references: ["S1190", "S1102"] },
    ]);
  });

  it("handles a large history and enforces the record limit", () => {
    const filings = Array.from({ length: MAX_RECORDS }, (_, i) => ({
      id: `R${i}`, form: "Annual return", filed: "2025-02-28", financial_year: "2024-25",
    }));
    expect(process(filings).events).toHaveLength(MAX_RECORDS);
    expect(processDataset({ company: "Test", filings: [...filings, filings[0]] }).ok).toBe(false);
  });
});
