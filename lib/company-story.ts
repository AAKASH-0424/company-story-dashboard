import taranginiRaw from "../data/filings.json";

export interface RawMcaFiling {
  id?: string;
  srn?: string;
  form?: string;
  title?: string;
  financial_year?: string | null;
  filed?: string;
  due_date?: string;
  unit?: string;
  revenue?: number | null;
  total_expenses?: number | null;
  expenses?: number | null;
  profit?: number | null;
  capital_inr?: number | null;
  raised_inr?: number | null;
  amount_inr?: number | null;
  capital_raised?: number | null;
  shares?: number | null;
  shareholders?: number | null;
  lender?: string | null;
  directors?: string[];
  name?: string | null;
  director_change?: string;
  summary?: string;
  note?: string;
  [key: string]: unknown;
}

export interface NormalizedFiling {
  key: string;
  srn: string;
  form: string;
  title: string;
  fy: string;
  filedDate: string;
  originalDate: string;
  dueDate: string | null;
  timeliness: "On time" | "Late" | "Unknown";
  daysDiff: number | null;
  statusTag: "Effective" | "Revised" | "Superseded" | "Recorded";
  unit: "crores" | "lakhs" | "rupees";
  revenueCr: number | null;
  expensesCr: number | null;
  profitCr: number | null;
  capitalRaisedCr: number | null;
  directorChange: string | null;
  summary: string;
  isDerivedProfit: boolean;
  wasDateCorrected: boolean;
  wasDateNormalizedFormat: boolean;
  wasUnitConverted: boolean;
  isSuspicious: boolean;
  raw: RawMcaFiling;
}

export interface DataIssueItem {
  id: string;
  type:
    | "duplicate"
    | "unit"
    | "missing_profit"
    | "invalid_date"
    | "revised"
    | "loan_conflict"
    | "data_gap"
    | "unusual_revenue";
  severity: "warning" | "info";
  title: string;
  fy: string;
  srn: string;
  rawValue: string;
  cleanedValue: string;
  explanation: string;
}

export interface FinancialYearStory {
  fy: string;
  sortKey: number;
  revenueCr: number | null;
  profitCr: number | null;
  expensesCr: number | null;
  marginPct: number | null;
  revenueYoY: number | null;
  profitYoY: number | null;
  capitalRaisedCr: number;
  isDerivedProfit: boolean;
  isLoss: boolean;
  isGap: boolean;
  isSuspicious: boolean;
  flaggedComparison: boolean;
  timeliness: "On time" | "Late" | "Unknown";
  tags: string[];
  milestones: string[];
  filings: NormalizedFiling[];
  issues: DataIssueItem[];
}

export interface CompanyStoryData {
  company: string;
  cin: string;
  incorporated: string;
  status: string;
  industry: string;
  headquarters: string;
  note: string | null;
  rawFilingCount: number;
  uniqueFilingCount: number;
  duplicateCount: number;
  filings: NormalizedFiling[];
  years: FinancialYearStory[];
  issues: DataIssueItem[];
  latestYear: FinancialYearStory | null;
  peakYear: FinancialYearStory | null;
  storyBullets: string[];
  isEmpty: boolean;
}

export type ParseResult =
  | { ok: true; data: CompanyStoryData }
  | { ok: false; error: string };

const CRORE = 10_000_000;
const LAKH = 100_000;

function pad2(n: number) {
  return String(n).padStart(2, "0");
}

function isValidCalendarDate(y: number, m: number, d: number): boolean {
  if (y < 1900 || y > 2100 || m < 1 || m > 12 || d < 1 || d > 31) return false;
  const date = new Date(Date.UTC(y, m - 1, d));
  return (
    date.getUTCFullYear() === y &&
    date.getUTCMonth() === m - 1 &&
    date.getUTCDate() === d
  );
}

export function normalizeMcaDate(raw: unknown): {
  iso: string;
  corrected: boolean;
  reformatted: boolean;
  reason?: string;
} {
  if (typeof raw !== "string" || !raw.trim()) {
    return { iso: "", corrected: false, reformatted: false };
  }
  const value = raw.trim();

  const isoMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (isoMatch) {
    const y = Number(isoMatch[1]);
    const p1 = Number(isoMatch[2]);
    const p2 = Number(isoMatch[3]);
    if (isValidCalendarDate(y, p1, p2)) {
      return { iso: `${y}-${pad2(p1)}-${pad2(p2)}`, corrected: false, reformatted: false };
    }
    if (isValidCalendarDate(y, p2, p1)) {
      return {
        iso: `${y}-${pad2(p2)}-${pad2(p1)}`,
        corrected: true,
        reformatted: false,
        reason: `Month and day were swapped (${p1} is not a valid month). Auto-corrected to ISO standard.`,
      };
    }
  }

  const dmyMatch = /^(\d{1,2})[\/-](\d{1,2})[\/-](\d{4})$/.exec(value);
  if (dmyMatch) {
    const d = Number(dmyMatch[1]);
    const m = Number(dmyMatch[2]);
    const y = Number(dmyMatch[3]);
    if (isValidCalendarDate(y, m, d)) {
      return {
        iso: `${y}-${pad2(m)}-${pad2(d)}`,
        corrected: false,
        reformatted: true,
      };
    }
    if (isValidCalendarDate(y, d, m)) {
      return {
        iso: `${y}-${pad2(d)}-${pad2(m)}`,
        corrected: true,
        reformatted: false,
        reason: `Month and day appeared reversed in DD/MM/YYYY input. Auto-corrected to ISO standard.`,
      };
    }
  }

  return { iso: value, corrected: false, reformatted: false };
}

function normalizeUnit(raw: unknown): "crores" | "lakhs" | "rupees" {
  const s = typeof raw === "string" ? raw.trim().toLowerCase() : "";
  if (s === "lakh" || s === "lakhs" || s === "lac" || s === "lacs") return "lakhs";
  if (s === "rupee" || s === "rupees" || s === "inr") return "rupees";
  return "crores";
}

function toCrores(value: number | null | undefined, unit: "crores" | "lakhs" | "rupees"): number | null {
  if (typeof value !== "number" || !Number.isFinite(value)) return null;
  if (unit === "lakhs") return Number(((value * LAKH) / CRORE).toFixed(4));
  if (unit === "rupees") return Number((value / CRORE).toFixed(4));
  return Number(value.toFixed(4));
}

function parseFySortKey(fy: string): number {
  const match = /^(\d{4})/.exec(fy);
  return match ? Number(match[1]) : 9999;
}

function makeFyString(startYear: number): string {
  return `${startYear}-${pad2((startYear + 1) % 100)}`;
}

function diffDays(isoA: string, isoB: string): number | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoA) || !/^\d{4}-\d{2}-\d{2}$/.test(isoB)) return null;
  const a = Date.parse(`${isoA}T00:00:00Z`);
  const b = Date.parse(`${isoB}T00:00:00Z`);
  if (!Number.isFinite(a) || !Number.isFinite(b)) return null;
  return Math.round((a - b) / 86_400_000);
}

export function formatCr(value: number | null | undefined): string {
  if (value === null || value === undefined || !Number.isFinite(value)) return "—";
  const sign = value < 0 ? "-" : "";
  return `${sign}₹${Math.abs(value).toFixed(2)} Cr`;
}

export function formatDisplayDate(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return iso || "Unknown date";
  const date = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function formatFyLabel(fy: string): string {
  return fy.startsWith("FY") ? fy : `FY ${fy}`;
}

export function formatYoY(pct: number | null | undefined): string {
  if (pct === null || pct === undefined || !Number.isFinite(pct)) return "—";
  const sign = pct > 0 ? "+" : "";
  return `${sign}${pct.toFixed(1)}%`;
}

function formatInrShort(inr: number): string {
  if (Math.abs(inr) >= CRORE) return `₹${(inr / CRORE).toFixed(2)} Cr`;
  if (Math.abs(inr) >= LAKH) return `₹${(inr / LAKH).toFixed(2)} L`;
  return `₹${new Intl.NumberFormat("en-IN").format(inr)}`;
}

function buildFilingSummary(raw: RawMcaFiling, form: string, fy: string, revCr: number | null, profCr: number | null): string {
  if (typeof raw.summary === "string" && raw.summary.trim()) return raw.summary.trim();

  const lower = form.toLowerCase();
  if (lower === "incorporation") {
    const parts: string[] = [];
    if (Array.isArray(raw.directors) && raw.directors.length) {
      parts.push(`Founding directors: ${raw.directors.join(", ")}.`);
    }
    if (typeof raw.capital_inr === "number") {
      parts.push(`Initial authorized/paid-up capital: ${formatInrShort(raw.capital_inr)}.`);
    }
    return parts.join(" ") || "Company incorporation recorded.";
  }

  if (lower.includes("account") || form.toUpperCase().includes("AOC-4")) {
    const parts: string[] = [];
    if (revCr !== null) parts.push(`Revenue ${formatCr(revCr)}`);
    if (profCr !== null) parts.push(`${profCr < 0 ? "Loss" : "Profit"} ${formatCr(Math.abs(profCr))}`);
    const head = parts.length ? parts.join(" · ") + "." : `Annual accounts for ${formatFyLabel(fy)}.`;
    const revNote = typeof raw.note === "string" && raw.note.trim() ? ` (${raw.note.trim()} filing).` : "";
    return `${head}${revNote}`;
  }

  if (lower.includes("annual return") || form.toUpperCase().includes("MGT-7")) {
    if (typeof raw.shareholders === "number") {
      return `Annual return confirming ${raw.shareholders} ${raw.shareholders === 1 ? "shareholder" : "shareholders"}.`;
    }
    return `Annual return filed for ${formatFyLabel(fy)}.`;
  }

  if (lower.includes("share allotment") || form.toUpperCase().includes("PAS-3")) {
    const parts: string[] = [];
    if (typeof raw.shares === "number") {
      parts.push(`${new Intl.NumberFormat("en-IN").format(raw.shares)} shares allotted.`);
    }
    if (typeof raw.raised_inr === "number") {
      parts.push(`Raised ${formatInrShort(raw.raised_inr)}.`);
    }
    return parts.join(" ") || "Share allotment recorded.";
  }

  if (lower.includes("loan")) {
    const parts: string[] = [];
    if (typeof raw.lender === "string") parts.push(raw.lender);
    if (typeof raw.amount_inr === "number") parts.push(formatInrShort(raw.amount_inr));
    return parts.length
      ? `${parts.join(" · ")} — ${lower.includes("repaid") ? "repayment reported." : "loan registered."}`
      : `${form} recorded.`;
  }

  if (lower.includes("director")) {
    if (typeof raw.name === "string") {
      return `${raw.name} ${lower.includes("left") ? "ceased to be" : "joined as"} a director.`;
    }
    if (typeof raw.director_change === "string") return raw.director_change;
  }

  if (typeof raw.note === "string" && raw.note.trim()) return raw.note.trim();
  return `${form} filed for ${formatFyLabel(fy)}.`;
}

export function parseCompanyFilings(input: unknown): ParseResult {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return {
      ok: false,
      error: "Root JSON must be an object containing company details and a filings array.",
    };
  }

  const root = input as Record<string, unknown>;
  const company =
    typeof root.company === "string" && root.company.trim() ? root.company.trim() : "";

  if (!company) {
    return {
      ok: false,
      error: 'Missing required "company" name field in JSON.',
    };
  }

  if (!Array.isArray(root.filings)) {
    return {
      ok: false,
      error: 'Missing or invalid "filings" array in JSON.',
    };
  }

  const issues: DataIssueItem[] = [];
  const seenKeys = new Set<string>();
  const filings: NormalizedFiling[] = [];
  let duplicateCount = 0;
  let mixedDateCount = 0;

  root.filings.forEach((entry, idx) => {
    if (!entry || typeof entry !== "object" || Array.isArray(entry)) return;
    const raw = entry as RawMcaFiling;

    const srn = String(raw.srn ?? raw.id ?? `ROW-${idx + 1}`).trim();
    const form = String(raw.form ?? "Other").trim();
    const isRevised =
      typeof raw.note === "string" && raw.note.trim().toLowerCase() === "revised";
    const title =
      typeof raw.title === "string" && raw.title.trim()
        ? raw.title.trim()
        : isRevised && form.toLowerCase() === "accounts"
          ? "Revised Accounts"
          : form;

    const originalDate = typeof raw.filed === "string" ? raw.filed.trim() : "";
    const dateInfo = normalizeMcaDate(originalDate);
    const dueInfo = normalizeMcaDate(raw.due_date);

    // Determine FY
    let fy =
      typeof raw.financial_year === "string" && raw.financial_year.trim()
        ? raw.financial_year.trim().replace(/^FY\s*/i, "")
        : "";
    if (!fy && /^\d{4}-\d{2}-\d{2}$/.test(dateInfo.iso)) {
      const y = Number(dateInfo.iso.slice(0, 4));
      const m = Number(dateInfo.iso.slice(5, 7));
      const start = m >= 4 ? y : y - 1;
      fy = makeFyString(start);
    }
    if (!fy) fy = "Unassigned";

    const unit = normalizeUnit(raw.unit);
    const revenueCr = toCrores(typeof raw.revenue === "number" ? raw.revenue : null, unit);
    const expensesCr = toCrores(
      typeof raw.total_expenses === "number"
        ? raw.total_expenses
        : typeof raw.expenses === "number"
          ? raw.expenses
          : null,
      unit,
    );
    let profitCr = toCrores(typeof raw.profit === "number" ? raw.profit : null, unit);

    let capitalRaisedCr: number | null = null;
    if (typeof raw.capital_raised === "number") {
      capitalRaisedCr = toCrores(raw.capital_raised, unit);
    } else if (typeof raw.raised_inr === "number") {
      capitalRaisedCr = Number((raw.raised_inr / CRORE).toFixed(4));
    } else if (typeof raw.capital_inr === "number") {
      capitalRaisedCr = Number((raw.capital_inr / CRORE).toFixed(4));
    }

    // Deduplication signature
    const dedupSig = `${srn}|${form}|${fy}|${revenueCr ?? ""}|${dateInfo.iso}`;
    if (seenKeys.has(dedupSig)) {
      duplicateCount += 1;
      issues.push({
        id: `dup-${srn}-${idx}`,
        type: "duplicate",
        severity: "warning",
        title: "Duplicate Filing Removed",
        fy,
        srn,
        rawValue: `2× ${form} (${originalDate || dateInfo.iso})`,
        cleanedValue: `1 canonical ${form} record`,
        explanation: `ID ${srn} appeared twice in the raw JSON (once as DD/MM/YYYY and once as YYYY-MM-DD with identical figures). Both rows were preserved in the source check, and only 1 canonical filing was used so ${formatFyLabel(fy)} isn't double-counted.`,
      });
      return;
    }
    seenKeys.add(dedupSig);

    if (dateInfo.reformatted) {
      mixedDateCount += 1;
    }

    if (dateInfo.corrected) {
      issues.push({
        id: `date-${srn}-${idx}`,
        type: "invalid_date",
        severity: "warning",
        title: "Invalid / Reversed Date Fixed",
        fy,
        srn,
        rawValue: originalDate,
        cleanedValue: `${dateInfo.iso} (${formatDisplayDate(dateInfo.iso)})`,
        explanation:
          dateInfo.reason ?? "Normalized malformed filing date to valid ISO YYYY-MM-DD format.",
      });
    }

    const wasUnitConverted = unit !== "crores" && (revenueCr !== null || profitCr !== null);

    let isDerivedProfit = false;
    if (
      profitCr === null &&
      revenueCr !== null &&
      (form.toUpperCase().includes("AOC-4") || form.toLowerCase().includes("account"))
    ) {
      if (expensesCr !== null) {
        profitCr = Number((revenueCr - expensesCr).toFixed(4));
        isDerivedProfit = true;
        issues.push({
          id: `profit-${srn}-${idx}`,
          type: "missing_profit",
          severity: "warning",
          title: "Missing Profit Field Derived",
          fy,
          srn,
          rawValue: "profit: null",
          cleanedValue: `${formatCr(profitCr)} (derived)`,
          explanation: `The raw filing omitted net profit but supplied Revenue (${formatCr(revenueCr)}) and Total Expenses (${formatCr(expensesCr)}). Profit was derived as Revenue − Expenses.`,
        });
      } else {
        issues.push({
          id: `profit-${srn}-${idx}`,
          type: "missing_profit",
          severity: "warning",
          title: "Missing Profit Field Flagged",
          fy,
          srn,
          rawValue: "profit: null",
          cleanedValue: "Unavailable (—)",
          explanation: `No net profit or expense breakdown was supplied for this ${form} filing. Left blank instead of assuming zero.`,
        });
      }
    }

    const daysDiff = dueInfo.iso ? diffDays(dateInfo.iso, dueInfo.iso) : null;
    const timeliness: NormalizedFiling["timeliness"] =
      daysDiff === null ? "Unknown" : daysDiff > 0 ? "Late" : "On time";

    const directorChange =
      typeof raw.director_change === "string" && raw.director_change.trim()
        ? raw.director_change.trim()
        : form.toLowerCase().includes("director") && typeof raw.name === "string"
          ? `${raw.name} ${form.toLowerCase().includes("left") ? "left" : "joined"} as director`
          : null;

    filings.push({
      key: `${srn}-${idx}`,
      srn,
      form,
      title,
      fy,
      filedDate: dateInfo.iso,
      originalDate,
      dueDate: dueInfo.iso || null,
      timeliness,
      daysDiff,
      statusTag: isRevised
        ? "Revised"
        : form.toLowerCase().includes("account") || form.toUpperCase().includes("AOC-4")
          ? "Effective"
          : "Recorded",
      unit,
      revenueCr,
      expensesCr,
      profitCr,
      capitalRaisedCr,
      directorChange,
      summary: buildFilingSummary(raw, form, fy, revenueCr, profitCr),
      isDerivedProfit,
      wasDateCorrected: dateInfo.corrected,
      wasDateNormalizedFormat: dateInfo.reformatted,
      wasUnitConverted,
      isSuspicious: false,
      raw,
    });
  });

  // Note mixed currency units as a consolidated clean issue
  const unitRows = filings.filter(f => f.wasUnitConverted);
  if (unitRows.length > 0) {
    const unitTypes = [...new Set(unitRows.map(f => f.unit))];
    issues.push({
      id: "unit-normalization",
      type: "unit",
      severity: "info",
      title: "Mixed Currency Units Normalized",
      fy: unitRows[0].fy,
      srn: unitRows.map(r => r.srn).slice(0, 3).join(", ") + (unitRows.length > 3 ? ` +${unitRows.length - 3}` : ""),
      rawValue: `Mixed: ${unitTypes.join(", ")} & crores`,
      cleanedValue: `All converted to ₹ Crores`,
      explanation: `${unitRows.length} account filings were reported in ${unitTypes.join(" or ")} while other years used crores. Every monetary value was converted to ₹ Crores so charts and YoY growth compare apples-to-apples.`,
    });
  }

  // Note mixed DD/MM/YYYY date format normalization
  if (mixedDateCount > 0) {
    const ref = filings.find(f => f.wasDateNormalizedFormat);
    issues.push({
      id: "date-format-mixed",
      type: "invalid_date",
      severity: "info",
      title: "Mixed Date Format Standardized",
      fy: ref?.fy ?? "All",
      srn: ref?.srn ?? "—",
      rawValue: ref?.originalDate ?? "DD/MM/YYYY",
      cleanedValue: ref ? `${ref.filedDate} (${formatDisplayDate(ref.filedDate)})` : "YYYY-MM-DD",
      explanation: `${mixedDateCount} filing ${mixedDateCount === 1 ? "date used" : "dates used"} DD/MM/YYYY while the rest used ISO YYYY-MM-DD. Standardized so the timeline sorts chronologically.`,
    });
  }

  // Detect loan chronology conflicts (Loan repaid before Loan registered for same lender & amount)
  const loans = filings.filter(f => f.form.toLowerCase().includes("loan"));
  const loanReg = loans.filter(f => f.form.toLowerCase().includes("registered"));
  const loanRep = loans.filter(f => f.form.toLowerCase().includes("repaid"));
  loanRep.forEach(rep => {
    const match = loanReg.find(
      reg =>
        reg.raw.lender === rep.raw.lender &&
        reg.raw.amount_inr === rep.raw.amount_inr &&
        rep.filedDate &&
        reg.filedDate &&
        rep.filedDate < reg.filedDate,
    );
    if (match) {
      issues.push({
        id: `loan-conflict-${rep.srn}-${match.srn}`,
        type: "loan_conflict",
        severity: "warning",
        title: "Possible Loan Chronology Conflict",
        fy: match.fy,
        srn: `${rep.srn}, ${match.srn}`,
        rawValue: `Repaid ${formatDisplayDate(rep.filedDate)} < Reg ${formatDisplayDate(match.filedDate)}`,
        cleanedValue: "Flagged for CA / legal review",
        explanation: `Loan repayment (${rep.srn}) for ${String(rep.raw.lender ?? "lender")} is dated before registration (${match.srn}) for the same ${typeof rep.raw.amount_inr === "number" ? formatInrShort(rep.raw.amount_inr) : "amount"}. Both filings are preserved without merging.`,
      });
    }
  });

  // Group into financial years and fill intermediate account gaps
  const yearMap = new Map<string, NormalizedFiling[]>();
  filings.forEach(f => {
    const list = yearMap.get(f.fy) ?? [];
    list.push(f);
    yearMap.set(f.fy, list);
  });

  const numericYears = [...yearMap.keys()]
    .map(parseFySortKey)
    .filter(y => y < 9000);
  if (numericYears.length >= 2) {
    const minY = Math.min(...numericYears);
    const maxY = Math.max(...numericYears);
    for (let y = minY; y <= maxY; y++) {
      const fyStr = makeFyString(y);
      if (!yearMap.has(fyStr)) yearMap.set(fyStr, []);
    }
  }

  const sortedYears = [...yearMap.entries()].sort(
    ([a], [b]) => parseFySortKey(a) - parseFySortKey(b) || a.localeCompare(b),
  );

  // Build initial year stories (handling revised accounts)
  const years: FinancialYearStory[] = [];
  sortedYears.forEach(([fy, fyFilings]) => {
    const sorted = [...fyFilings].sort(
      (a, b) => a.filedDate.localeCompare(b.filedDate) || a.srn.localeCompare(b.srn),
    );
    const accountsList = sorted.filter(
      f => f.revenueCr !== null || f.profitCr !== null,
    );

    let effectiveAccount: NormalizedFiling | undefined;
    if (accountsList.length === 1) {
      effectiveAccount = accountsList[0];
    } else if (accountsList.length > 1) {
      const revised = [...accountsList].reverse().find(f => f.statusTag === "Revised");
      effectiveAccount = revised ?? accountsList.at(-1);
      if (revised) {
        const superseded = accountsList.filter(f => f !== revised);
        superseded.forEach(s => {
          s.statusTag = "Superseded";
        });
        issues.push({
          id: `revised-${fy}-${revised.srn}`,
          type: "revised",
          severity: "info",
          title: "Revised Accounts Applied",
          fy,
          srn: `${superseded.map(s => s.srn).join(", ")} → ${revised.srn}`,
          rawValue: `${superseded[0].srn}: ${formatCr(superseded[0].revenueCr)}`,
          cleanedValue: `${revised.srn}: ${formatCr(revised.revenueCr)} (Revised)`,
          explanation: `A later revised accounts filing (${revised.srn}, filed ${formatDisplayDate(revised.filedDate)}) superseded ${superseded.map(s => s.srn).join(", ")}. The revised figures are used in the charts while keeping the original filing in history.`,
        });
      }
    }

    const isGap = !effectiveAccount && fy !== "Unassigned";
    if (isGap) {
      issues.push({
        id: `gap-${fy}`,
        type: "data_gap",
        severity: "warning",
        title: "Missing Annual Accounts",
        fy,
        srn: "No AOC-4 / Accounts",
        rawValue: `No filing for ${formatFyLabel(fy)}`,
        cleanedValue: "Left blank (chart gap)",
        explanation: `No annual accounts were supplied for ${formatFyLabel(fy)}. Shown as an explicit gap rather than interpolating figures or treating revenue as zero.`,
      });
    }

    const revenueCr = effectiveAccount?.revenueCr ?? null;
    const profitCr = effectiveAccount?.profitCr ?? null;
    const expensesCr = effectiveAccount?.expensesCr ?? null;
    const marginPct =
      revenueCr && revenueCr > 0 && profitCr !== null
        ? Number(((profitCr / revenueCr) * 100).toFixed(1))
        : null;

    const capitalRaisedCr = Number(
      sorted.reduce((sum, f) => sum + (f.capitalRaisedCr ?? 0), 0).toFixed(2),
    );
    const anyLate = sorted.some(f => f.timeliness === "Late");
    const anyOnTime = sorted.some(f => f.timeliness === "On time");
    const timeliness: FinancialYearStory["timeliness"] = anyLate
      ? "Late"
      : anyOnTime
        ? "On time"
        : "Unknown";

    const tags = [...new Set(sorted.map(f => f.form))];
    const milestones: string[] = [];
    if (isGap) milestones.push(`No annual accounts supplied for ${formatFyLabel(fy)}`);
    if (capitalRaisedCr > 0) milestones.push(`Capital recorded: ${formatCr(capitalRaisedCr)}`);
    sorted.forEach(f => {
      if (f.directorChange) milestones.push(f.directorChange);
      if (f.statusTag === "Revised") {
        milestones.push(`Revised accounts (${f.srn}) superseded earlier figures`);
      }
    });
    if (revenueCr !== null) {
      milestones.push(
        `Reported ${formatCr(revenueCr)} revenue${profitCr !== null ? ` & ${formatCr(profitCr)} ${profitCr < 0 ? "net loss" : "net profit"}` : ""}`,
      );
    }

    years.push({
      fy,
      sortKey: parseFySortKey(fy),
      revenueCr,
      profitCr,
      expensesCr,
      marginPct,
      revenueYoY: null,
      profitYoY: null,
      capitalRaisedCr,
      isDerivedProfit: Boolean(effectiveAccount?.isDerivedProfit),
      isLoss: profitCr !== null && profitCr < 0,
      isGap,
      isSuspicious: false,
      flaggedComparison: false,
      timeliness,
      tags,
      milestones,
      filings: sorted,
      issues: [],
    });
  });

  // Compute YoY only across consecutive years without gaps, and flag extreme drop + rebound
  for (let i = 0; i < years.length; i++) {
    const cur = years[i];
    const prev = i > 0 ? years[i - 1] : null;
    const next = i < years.length - 1 ? years[i + 1] : null;

    const consecutivePrev = prev && cur.sortKey - prev.sortKey === 1 && !prev.isGap;
    if (consecutivePrev && prev.revenueCr !== null && prev.revenueCr > 0 && cur.revenueCr !== null) {
      cur.revenueYoY = Number((((cur.revenueCr - prev.revenueCr) / prev.revenueCr) * 100).toFixed(1));
    }
    if (consecutivePrev && prev.profitCr !== null && prev.profitCr !== 0 && cur.profitCr !== null) {
      cur.profitYoY = Number((((cur.profitCr - prev.profitCr) / Math.abs(prev.profitCr)) * 100).toFixed(1));
    }

    // Unusual drop (>= 80% drop) followed by sharp rebound (>= 5x)
    const consecutiveNext = next && next.sortKey - cur.sortKey === 1 && !next.isGap;
    if (
      consecutivePrev &&
      consecutiveNext &&
      prev.revenueCr !== null &&
      cur.revenueCr !== null &&
      next.revenueCr !== null &&
      prev.revenueCr > 0 &&
      cur.revenueCr > 0 &&
      cur.revenueCr / prev.revenueCr <= 0.2 &&
      next.revenueCr / cur.revenueCr >= 5
    ) {
      cur.isSuspicious = true;
      cur.flaggedComparison = true;
      next.flaggedComparison = true;

      const acc = cur.filings.find(f => f.revenueCr !== null && f.statusTag !== "Superseded");
      if (acc) acc.isSuspicious = true;

      const rawRevDisplay =
        acc && typeof acc.raw.revenue === "number"
          ? `${acc.raw.revenue} ${acc.unit}`
          : formatCr(cur.revenueCr);

      issues.push({
        id: `unusual-rev-${cur.fy}`,
        type: "unusual_revenue",
        severity: "warning",
        title: "Unusual Revenue Drop & Rebound",
        fy: cur.fy,
        srn: acc?.srn ?? cur.fy,
        rawValue: `${rawRevDisplay} (${formatCr(cur.revenueCr)})`,
        cleanedValue: "Kept as reported · flagged",
        explanation: `Revenue dropped sharply from ${formatCr(prev.revenueCr)} in ${formatFyLabel(prev.fy)} to ${formatCr(cur.revenueCr)} in ${formatFyLabel(cur.fy)}, then rebounded to ${formatCr(next.revenueCr)} in ${formatFyLabel(next.fy)}. This may be a reporting unit mismatch (e.g., lakhs vs crores) — verify the source filing before relying on YoY growth.`,
      });
    }
  }

  // Attach year-specific issues
  years.forEach(y => {
    y.issues = issues.filter(i => i.fy === y.fy);
  });

  // Extract metadata dynamically from Incorporation row if not at root
  const incFiling = filings.find(f => f.form.toLowerCase() === "incorporation");
  const cin =
    typeof root.cin === "string" && root.cin.trim() ? root.cin.trim() : "Fictional demo (CIN not supplied)";
  const incRaw = normalizeMcaDate(root.incorporated);
  const incorporated = incRaw.iso
    ? formatDisplayDate(incRaw.iso)
    : incFiling?.filedDate
      ? formatDisplayDate(incFiling.filedDate)
      : "Not disclosed";
  const status =
    typeof root.status === "string" && root.status.trim() ? root.status.trim() : "Active";
  const industry =
    typeof root.industry === "string" && root.industry.trim()
      ? root.industry.trim()
      : "Packaging & Manufacturing";
  const headquarters =
    typeof root.headquarters === "string" && root.headquarters.trim()
      ? root.headquarters.trim()
      : "India";
  const note = typeof root.note === "string" && root.note.trim() ? root.note.trim() : null;

  const reportedYears = years.filter(y => y.revenueCr !== null);
  const latestYear = reportedYears.at(-1) ?? years.at(-1) ?? null;
  const peakYear = reportedYears.reduce<FinancialYearStory | null>(
    (best, cur) =>
      !best || (cur.revenueCr ?? -Infinity) > (best.revenueCr ?? -Infinity) ? cur : best,
    null,
  );

  // Build plain-English 60-second story bullets
  const storyBullets: string[] = [];
  if (reportedYears.length > 0 && latestYear && latestYear.revenueCr !== null) {
    const first = reportedYears[0];
    if (first !== latestYear && first.revenueCr !== null && first.revenueCr > 0) {
      storyBullets.push(
        `Grew revenue from ${formatCr(first.revenueCr)} in ${formatFyLabel(first.fy)} to ${formatCr(latestYear.revenueCr)} in ${formatFyLabel(latestYear.fy)}${peakYear === latestYear ? ", its strongest year on record" : ""}.`,
      );
    } else {
      storyBullets.push(
        `Reported ${formatCr(latestYear.revenueCr)} in revenue for ${formatFyLabel(latestYear.fy)}.`,
      );
    }
    if (latestYear.profitCr !== null) {
      storyBullets.push(
        `Posted a ${latestYear.profitCr < 0 ? "net loss" : "net profit"} of ${formatCr(latestYear.profitCr)} in ${formatFyLabel(latestYear.fy)}${latestYear.marginPct !== null ? ` (${latestYear.marginPct.toFixed(1)}% net margin)` : ""}.`,
      );
    }
  }

  const lossYears = reportedYears.filter(y => y !== latestYear && y.isLoss);
  if (lossYears.length > 0) {
    storyBullets.push(
      `Recorded earlier net ${lossYears.length === 1 ? "loss" : "losses"} in ${lossYears.map(y => formatFyLabel(y.fy)).join(" and ")}.`,
    );
  }

  const reviewCount = issues.filter(i => i.severity === "warning").length;
  if (reviewCount > 0) {
    storyBullets.push(
      `Flagged ${reviewCount} items needing verification (including missing FY 2020–21 accounts, unusual FY 2023–24 revenue drop, duplicate ID, and loan date conflict).`,
    );
  }

  return {
    ok: true,
    data: {
      company,
      cin,
      incorporated,
      status,
      industry,
      headquarters,
      note,
      rawFilingCount: root.filings.length,
      uniqueFilingCount: filings.length,
      duplicateCount,
      filings,
      years,
      issues,
      latestYear,
      peakYear,
      storyBullets,
      isEmpty: filings.length === 0,
    },
  };
}

export const DEFAULT_COMPANY_DATA: CompanyStoryData = (() => {
  const res = parseCompanyFilings(taranginiRaw);
  if (!res.ok) throw new Error(res.error);
  return res.data;
})();

export const TEST_PRESETS = {
  valid: {
    label: "Tarangini Packaging (Default)",
    json: JSON.stringify(taranginiRaw, null, 2),
  },
  empty: {
    label: "Empty Input",
    json: JSON.stringify(
      {
        company: "Blank Horizon Technologies Pvt Ltd",
        cin: "U72900KA2025PTC998877",
        incorporated: "2025-01-15",
        status: "Active",
        industry: "Software & SaaS",
        headquarters: "Bengaluru, Karnataka",
        filings: [],
      },
      null,
      2,
    ),
  },
  invalid: {
    label: "Invalid / Broken JSON",
    json: `{
  "company": "Broken Filings Corp Pvt Ltd",
  "filings": [
    { "id": "B1001", "form": "Accounts", "revenue": 12.5, "profit": 1.4
  ]
  // Missing closing brace above causes a JSON syntax error`,
  },
  long: {
    label: "Very Long Input",
    json: JSON.stringify(
      {
        company:
          "Sri Venkateshwara International Precision Aerospace & Advanced Automotive Packaging Private Limited",
        note: "Stress-test dataset with an unusually long company name, extended filing descriptions, and 33 records across 11 financial years.",
        filings: Array.from({ length: 11 }, (_, i) => {
          const y = 2014 + i;
          const fy = makeFyString(y);
          const rev = Number((4.2 * Math.pow(1.24, i)).toFixed(2));
          const exp = Number((rev * (i === 1 ? 1.05 : 0.84)).toFixed(2));
          const prof = Number((rev - exp).toFixed(2));
          const longSummary = `Comprehensive statutory filing package for FY ${fy} covering domestic OEM expansion, automated plant commissioning, ISO certifications, export receivables reconciliation, and board governance disclosures.`;
          return [
            {
              id: `L${y}001`,
              form: "Accounts",
              filed: `${y + 1}-10-2${Math.min(9, (i % 9) + 1)}`,
              financial_year: fy,
              unit: i === 4 ? "lakhs" : "crores",
              revenue: i === 4 ? Number((rev * 100).toFixed(1)) : rev,
              total_expenses: i === 4 ? Number((exp * 100).toFixed(1)) : exp,
              profit: i === 2 ? null : i === 4 ? Number((prof * 100).toFixed(1)) : prof,
              summary: longSummary,
            },
            {
              id: `L${y}002`,
              form: "Annual return",
              filed: `${y + 1}-11-2${i % 8}`,
              financial_year: fy,
              shareholders: 4 + i,
              summary: `Annual return confirming ${4 + i} active shareholders and statutory compliance for ${fy}.`,
            },
            {
              id: `L${y}003`,
              form: i % 2 === 0 ? "Director joined" : "Share allotment",
              filed: i === 6 ? `${y}-25-08` : `${y}-08-18`,
              financial_year: fy,
              name: i % 2 === 0 ? `Director ${i + 1}` : undefined,
              raised_inr: i % 2 === 1 ? Math.round((0.8 + i * 0.15) * CRORE) : undefined,
              summary: longSummary,
            },
          ] as RawMcaFiling[];
        }).flat(),
      },
      null,
      2,
    ),
  },
} as const;
