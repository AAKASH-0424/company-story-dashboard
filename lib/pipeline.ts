import { FILING_TYPES, MAX_RECORDS, type Dataset, type Filing, type Issue, type RejectedRecord } from "./filings";
import { addToGroup, buildYears, DEFAULT_ANOMALY_RULE, flagLoans, flagRevenueSwings } from "./financials";
import { compareFilings, financialYear, getRawId, isRevisionNote, normalizeFiling, rootSchema } from "./normalize";

type Result = { ok: true; data: Dataset } | { ok: false; error: string };

function orderedValue(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(orderedValue);
  if (value && typeof value === "object") {
    const object = value as Record<string, unknown>;
    return Object.fromEntries(Object.keys(object).sort().map(key => [key, orderedValue(object[key])]));
  }
  return value;
}

function fingerprint(record: Filing): string {
  return JSON.stringify(orderedValue({
    ...record.raw, id: record.id, form: record.form, filed: record.date, financial_year: record.year,
    ...(record.form === "Accounts" && isRevisionNote(record.raw.note) ? { note: "Revised" } : {}),
    ...(record.unit ? { unit: "INR", revenue: record.revenue, profit: record.profit } : {}),
  }));
}

function markWithheld(raw: unknown, withheldYears: Set<string>) {
  if (!raw || typeof raw !== "object") return;
  const { form, financial_year: year } = raw as Record<string, unknown>;
  if (typeof form !== "string" || form.trim() !== "Accounts" || typeof year !== "string") return;
  const start = Number(year.slice(0, 4));
  if (start > 0 && start < 10_000 && financialYear(start) === year) withheldYears.add(year);
}

export function processDataset(input: unknown, anomalyRule = DEFAULT_ANOMALY_RULE): Result {
  const root = rootSchema.safeParse(input);
  if (!root.success) {
    const field = root.error.issues[0]?.path[0];
    return { ok: false, error: field === "company"
      ? 'Provide a non-empty company name in the "company" field.'
      : 'Provide a JSON object with "company" and a "filings" array. The optional "note" must be text.' };
  }

  const { company, note, filings } = root.data;
  if (filings.length > MAX_RECORDS) return { ok: false, error: "This dataset exceeds 20,000 filings. Choose a smaller JSON file." };
  const rejected: RejectedRecord[] = [];
  const records: Filing[] = [];
  const byId = new Map<string, Filing[]>();
  const rejectedIds = new Set<string>();
  const uniqueIds = new Set<string>();
  const withheldYears = new Set<string>();
  const issues: Issue[] = [];

  for (const [index, raw] of filings.entries()) {
    const id = getRawId(raw);
    if (id) uniqueIds.add(id);
    const result = normalizeFiling(raw, index);
    if (typeof result === "string") {
      if (id) rejectedIds.add(id);
      rejected.push({ index, raw, id: id ?? `Row ${index + 1}`, reason: result });
      markWithheld(raw, withheldYears);
      continue;
    }
    records.push(result);
    addToGroup(byId, result.id, result);
  }

  const events: Filing[] = [];
  for (const [id, group] of byId) {
    const first = group[0];
    if (!rejectedIds.has(id) && group.length === 1) {
      events.push(first);
      continue;
    }
    let equivalent = false;
    if (!rejectedIds.has(id)) {
      try {
        const expected = fingerprint(first);
        equivalent = group.slice(1).every(record => fingerprint(record) === expected);
      } catch {
        // Excessively nested extra fields cannot be compared reliably.
      }
    }
    if (equivalent) {
      events.push(first);
      for (const record of group.slice(1)) record.status = "Duplicate";
      issues.push({
        level: "Processed", category: "Duplicate filing", references: [id],
        finding: `${group.length} source rows describe the same filing once dates and amounts are compared in a common format.`,
        handling: "Counted the filing once and kept the original rows for inspection.",
      });
    } else {
      for (const record of group) {
        record.status = "Conflict";
        markWithheld(record.raw, withheldYears);
      }
      issues.push({
        level: "Review", category: "Conflicting filing ID", references: [id],
        finding: "Rows sharing this ID contain conflicting information or include an invalid row.",
        handling: "Excluded all rows with this ID from the timeline and withheld affected annual figures.",
      });
    }
  }

  const reformatted = records.filter(r => r.originalDate !== r.date);
  if (reformatted.length) issues.push({
    level: "Processed", category: "Date normalization", references: [...new Set(reformatted.map(r => r.id))],
    finding: `Converted ${reformatted.length} filing ${reformatted.length === 1 ? "date" : "dates"} to match the other dates in the report.`,
    handling: "Used a single date format to compare and sort filings. See the original dates in the filing details.",
  });
  const converted = records.filter(r => r.unit && r.unit !== "rupees");
  if (converted.length) issues.push({
    level: "Processed", category: "Unit normalization", references: [...new Set(converted.map(r => r.id))],
    finding: "Accounts include monetary amounts reported in lakhs or crores.",
    handling: "The report compares amounts in rupees. The amounts and units as filed remain in each record.",
  });
  const unknown = records.filter(r => !(FILING_TYPES as readonly string[]).includes(r.form));
  if (unknown.length) issues.push({
    level: "Processed", category: "Other filing types", references: [...new Set(unknown.map(r => r.id))],
    finding: `${unknown.length} ${unknown.length === 1 ? "row uses a filing type" : "rows use filing types"} outside the supported event categories.`,
    handling: "Preserved the source and displayed a generic filing description.",
  });

  for (const record of rejected) issues.push({
    level: "Review", category: record.reason.startsWith("Unsupported monetary unit") ? "Unsupported monetary unit" : "Invalid filing",
    references: [record.id], finding: record.reason,
    handling: "Quarantined this row and withheld its annual figures when an account year was identified.",
  });

  events.sort(compareFilings);
  records.sort(compareFilings);
  // Resolve annual accounts from canonical events only. Keep duplicate source rows for the audit.
  const years = buildYears(events, withheldYears, issues);
  flagRevenueSwings(years, issues, anomalyRule);
  flagLoans(events, issues);

  let latest: Dataset["latest"] = null;
  let highest: Dataset["highest"] = null;
  for (const point of years) {
    if (point.revenue === null) continue;
    latest = point;
    if (highest?.revenue == null || point.revenue > highest.revenue) highest = point;
  }
  const ratio = latest?.revenue && latest.profit !== null ? latest.profit / latest.revenue : null;
  return { ok: true, data: {
    company, note: note ?? null, rawCount: filings.length, uniqueCount: uniqueIds.size,
    records, events, rejected, issues, years, latest, highest,
    margin: ratio !== null && Number.isFinite(ratio) ? ratio : null,
    incorporated: events.find(record => record.form === "Incorporation") ?? null,
    firstDate: records[0]?.date ?? null, lastDate: records.at(-1)?.date ?? null,
  } };
}
