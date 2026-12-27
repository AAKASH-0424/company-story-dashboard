import { type AnnualPoint, type Filing, type Issue } from "./filings";
import { compareFilings, financialYear, isRevisionNote } from "./normalize";

export function addToGroup<K, V>(map: Map<K, V[]>, key: K, value: V) {
  const group = map.get(key);
  if (group) group.push(value);
  else map.set(key, [value]);
}

export function buildYears(records: Filing[], withheldYears: Set<string>, issues: Issue[]): AnnualPoint[] {
  const groups = new Map<string, Filing[]>();
  for (const record of records) {
    if (record.form === "Accounts" && record.year) addToGroup(groups, record.year, record);
  }
  const starts = [...new Set([...groups.keys(), ...withheldYears])].map(year => Number(year.slice(0, 4)));
  if (!starts.length) return [];

  const years: AnnualPoint[] = [];
  const missing: string[] = [];
  const last = Math.max(...starts);
  for (let start = Math.min(...starts); start <= last; start++) {
    const year = financialYear(start);
    const group = groups.get(year) ?? [];
    const ordered = group.sort(compareFilings);
    const latest = ordered.at(-1);
    let effective: Filing | undefined;
    if (!withheldYears.has(year)) {
      if (group.length === 1) effective = latest;
      else if (latest && ordered.slice(0, -1).every(record => record.date < latest.date)
        && isRevisionNote(latest.raw.note)) {
        effective = latest;
        for (const record of ordered.slice(0, -1)) record.status = "Superseded";
        issues.push({
          level: "Processed", category: "Revised accounts", references: [year, ...group.map(r => r.id)],
          finding: `${latest.id} is explicitly marked Revised and was filed after the other accounts for this year.`,
          handling: "Used the revised filing for annual figures and kept earlier accounts in the filing history.",
        });
      } else if (group.length > 1) {
        for (const record of group) record.status = "Conflict";
        issues.push({
          level: "Review", category: "Conflicting accounts", references: [year, ...group.map(r => r.id)],
          finding: "Multiple account filings exist without a clear, later revision.",
          handling: "Withheld figures for this year pending verification.",
        });
      }
    } else {
      for (const record of group) record.status = "Conflict";
    }

    if (effective) {
      effective.status = isRevisionNote(effective.raw.note) ? "Revised" : "Effective";
    }
    const availability = effective ? "Reported" : group.length || withheldYears.has(year) ? "Withdrawn" : "Missing";
    if (availability === "Missing") missing.push(year);
    const previous = years.at(-1)?.revenue;
    const revenue = effective?.revenue ?? null;
    const comparison = revenue !== null && previous != null && previous > 0 ? (revenue - previous) / previous : null;
    years.push({
      year, start, filingId: effective?.id ?? null, revenue, profit: effective?.profit ?? null,
      growth: comparison !== null && Number.isFinite(comparison) ? comparison : null,
      suspicious: false, flaggedComparison: false, availability,
    });
  }
  if (missing.length) issues.push({
    level: "Data gap", category: "Missing financial years", references: missing,
    finding: `${missing.length} financial ${missing.length === 1 ? "year has" : "years have"} no accounts in the dataset.`,
    handling: "Left gaps in the charts and skipped growth comparisons across missing years.",
  });
  return years;
}

export const DEFAULT_ANOMALY_RULE = { dropFraction: 0.9, reboundMultiple: 10 };

export function flagRevenueSwings(years: AnnualPoint[], issues: Issue[], rule = DEFAULT_ANOMALY_RULE) {
  for (let i = 1; i < years.length - 1; i++) {
    const [before, current, after] = [years[i - 1], years[i], years[i + 1]];
    const [prior, low, next] = [before.revenue, current.revenue, after.revenue];
    if (prior === null || low === null || next === null || prior <= 0 || low <= 0 || next <= 0) continue;
    if ((prior - low) / prior < rule.dropFraction || next / low < rule.reboundMultiple) continue;
    current.suspicious = true;
    current.flaggedComparison = true;
    after.flaggedComparison = true;
    issues.push({
      level: "Review", category: "Unusual revenue change",
      references: [current.year, ...(current.filingId ? [current.filingId] : [])],
      finding: `Revenue fell ${((1 - low / prior) * 100).toFixed(2)}% from FY ${before.year}. In FY ${after.year} it reached ${(next / low).toFixed(2)}× the low. The reported figure or unit may warrant verification.`,
      handling: "Kept the original figures and unit, and flagged both year-over-year comparisons.",
    });
  }
}

export function flagLoans(events: Filing[], issues: Issue[]) {
  const groups = new Map<string, { registered: Filing[]; repaid: Filing[] }>();
  for (const event of events) {
    if (event.form !== "Loan registered" && event.form !== "Loan repaid") continue;
    const { lender, amount_inr } = event.raw;
    if (typeof lender !== "string" || typeof amount_inr !== "number") continue;
    const key = JSON.stringify([lender.trim().toLowerCase(), amount_inr]);
    const group = groups.get(key) ?? { registered: [], repaid: [] };
    if (event.form === "Loan registered") group.registered.push(event);
    else group.repaid.push(event);
    groups.set(key, group);
  }
  for (const { registered, repaid } of groups.values()) {
    const lastRegistration = registered.at(-1);
    if (!lastRegistration) continue;
    const unmatched: Filing[] = [];
    let seenRegistrations = 0;
    let priorMatches = 0;
    for (const repayment of repaid) {
      while (seenRegistrations < registered.length && registered[seenRegistrations].date <= repayment.date) {
        seenRegistrations++;
      }
      // Counts test whether an in-order grouping is possible without assigning loan identities.
      if (priorMatches < seenRegistrations) priorMatches++;
      else if (repayment.date < lastRegistration.date) unmatched.push(repayment);
    }
    const firstRepayment = unmatched[0];
    if (!firstRepayment) continue;
    const laterRegistrations = registered.filter(record => record.date > firstRepayment.date);
    const nextRegistration = laterRegistrations[0];
    const amount = new Intl.NumberFormat("en-IN").format(nextRegistration.raw.amount_inr as number);
    issues.push({
      level: "Review", category: "Possible loan chronology conflict",
      references: [
        ...unmatched.map(r => r.id),
        ...laterRegistrations.map(r => r.id),
      ],
      finding: `${firstRepayment.id} was filed on ${firstRepayment.date}, before an available registration for the same lender and amount. A later registration, ${nextRegistration.id}, was filed on ${nextRegistration.date} (${nextRegistration.raw.lender}, ₹${amount}).`,
      handling: "Kept the filings. The available fields do not establish a unique loan relationship or its status.",
    });
  }
}
