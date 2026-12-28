# Project! FileSure — A Company's Story Role Act as a senior…

**User:** Anonymous  
**Created:**   
**Updated:**   
**Exported:** 12/28/2026 12:17:01  
**Link:** [https://chatgpt.com/s/cx_6b3205c8ed74819181d8861c11d26442](https://chatgpt.com/s/cx_6b3205c8ed74819181d8861c11d26442)  

## Response:
I’ll read the FileSure brief and inspect the workspace before I start building.

Phase 1 is blocked on the source file. I found the pasted assessment brief, but `filings.json` is missing from the workspace and attachments. Please attach the original JSON or place it in `D:\company project\data\filings.json`.

The brief gives six checks for the audit: the mixed date formats, the duplicate `S1081`, the rupee/lakh/crore conversions, the `S1171` revision, the missing FY 2020–21 accounts, and the unresolved loan chronology. I’ll also verify the FY 2023–24 revenue drop and subsequent rebound against the reported values. The filing counts and financial totals in the brief are test expectations. I haven’t verified them against the source.

### Proposed implementation plan

1. **Audit the complete JSON.** Inventory the root structure, filing types, fields, date formats, and monetary units. Reconcile the raw and unique filing counts, trace every expected issue to its source records, and report any additional findings. Then pause for your approval.
2. **Build and test the data pipeline.** Use strict TypeScript, Zod, and Vitest. Keep the source JSON untouched and separate the pipeline from the UI so bundled and uploaded data follow the same rules. Preserve raw records for traceability. Quarantine invalid records, flag conflicting duplicates, and use revised accounts only when the filing provides clear evidence. Keep missing years as `null` and preserve suspicious figures as reported.
3. **Build the static dashboard.** Use Next.js App Router, Tailwind, Recharts, and Lucide. Lead with the company overview and one-minute story, then show the financial charts and accessible table, timeline, data quality report, and searchable filing explorer. Process any replacement file locally, and keep the current dashboard available if an upload fails.
4. **Verify and prepare submission.** Run the baseline and edge-case tests, lint, type checking, and production build. Check the requested viewport sizes and keyboard navigation. Document the decisions and actual results, prepare GitHub and Vercel instructions, and create the `ai-chats` folder for your genuine exports. Publishing requires your approval.

No files changed, and no tests ran. Once you provide the JSON, I’ll return the completed audit and pause before writing application code.

I’ll audit the supplied JSON against the Phase 1 brief and check which findings the file supports.

## Phase 1 audit

I inspected all 19 records in the supplied [filings.json](C:/Users/Asus/Downloads/filings.json). The JSON is the source for company facts, and the earlier assessment brief defines the acceptance criteria. **The counts and all nine financial-year rows reconcile with the baseline.** No files changed, and no application code was written.

### Source structure

The root contains `company`, `note`, and `filings`. It identifies Tarangini Packaging Private Limited and states that the company and figures are fictional. The 19 raw rows contain **18 unique filing IDs** across eight types.

| Filing type | Raw rows | Type-specific fields present |
|---|---:|---|
| Accounts | 10 | `unit`, `revenue`, `profit`, optional `note` |
| Annual return | 3 | `shareholders` |
| Incorporation | 1 | `directors`, `capital_inr` |
| Share allotment | 1 | `shares`, `raised_inr` |
| Loan registered / Loan repaid | 2 | `lender`, `amount_inr` |
| Director joined / Director left | 2 | `name` |

Every row has `id`, `form`, `filed`, and `financial_year`. Accounts and annual returns have a financial year. The other events have `null`, which is expected. All 19 dates passed strict calendar parsing. The recorded filing history spans **11 July 2016 to 30 October 2025**.

### Confirmed findings and proposed handling

| Finding | Evidence and handling |
|---|---|
| Equivalent duplicate | `S1081` appears with `29/10/2019` and `2019-10-29`. The other fields match. Normalize the date, count the filing once, and retain both original rows in the audit details. |
| Mixed monetary units | `S1014` uses rupees, `S1204` uses crores, and the other accounts use lakhs. Convert account values to INR and preserve their original units. Fields ending in `_inr` already contain rupees. |
| Explicit revision | `S1171` is marked `Revised` and replaces `S1166` for FY 2021–22. Keep both in the filing explorer and label `S1166` superseded. |
| Missing accounts | FY 2020–21 has no accounts in the file. Show a chart gap and omit growth comparisons across that year. |
| Possible loan chronology conflict | `S1190` was filed on 30 June 2019, before `S1102` on 20 January 2020. Both name Sample Bank and report ₹1,20,00,000. The file contains no loan identifier to establish a match. Preserve both and leave the relationship unresolved. |
| Revenue swing requiring verification | Revenue fell **98.60%**, from ₹638 lakh to ₹8.91 lakh in FY 2023–24, then rose **12,521.77%** from that small base to ₹1,124.6 lakh. Preserve `S1239` as reported, including its ₹0.77 lakh profit, and flag the figures for verification. |

Two additional ordering cases are present. The file is out of chronological order, and `S1130` and `S1131` share the same filing date. Sort by normalized date and then filing ID for a stable display, with no inference about the order of the same-day events. Only three annual returns appear in the source, which limits what the dashboard can say about return history.

### Reconciled financial baseline

Amounts are in INR lakh.

| FY | Effective filing | Revenue | Profit / loss |
|---|---|---:|---:|
| 2016–17 | S1014 | 18.40 | −3.10 |
| 2017–18 | S1042 | 96.40 | 4.10 |
| 2018–19 | S1081 | 214.70 | 18.20 |
| 2019–20 | S1129 | 198.30 | −22.60 |
| 2020–21 | Missing | — | — |
| 2021–22 | S1171 | 412.90 | 29.80 |
| 2022–23 | S1204 | 638.00 | 54.00 |
| 2023–24 | S1239 | 8.91 | 0.77 |
| 2024–25 | S1266 | 1,124.60 | 102.30 |

FY 2024–25 has the latest and highest reported revenue at **₹11,24,60,000**, with **₹1,02,30,000 profit** and a **9.10% margin**. The audit used direct checks against the complete JSON. The application test suite is still pending.

### Implementation plan for approval

1. **Phase 2 — Scaffold and build the pipeline.** Use Next.js App Router, strict TypeScript, Tailwind, and Zod. Keep the source JSON unchanged. Use the same pipeline for bundled and uploaded data, preserve raw records, and withhold affected summaries when filings conflict and there is no clear revision evidence.
2. **Phase 3 — Test the pipeline before building the dashboard.** Use Vitest to assert the full baseline and cover the requested edge cases with synthetic fixtures. For the revenue warning, I propose a configurable starting rule that flags a year when revenue falls at least 90% from the preceding year and rebounds to at least 10 times the low in the following year. Apply it only to three consecutive years with positive reported revenue. The threshold is a review trigger. The filing supplies the figures.
3. **Phase 4 — Build the dashboard.** Lead with the overview and filing-based story. Add Recharts trends, an accessible financial table, a filterable timeline, a data quality report, and a paginated filing explorer with raw and normalized details. Support local JSON upload and reset, keeping the current dashboard visible if an upload fails.
4. **Phases 5–6 — Verify and prepare submission.** Run tests, lint, type checking, and the production build. Inspect the five requested viewport sizes and keyboard behavior. Document the results, set up `ai-chats` for your genuine exports, and prepare GitHub and Vercel deployment instructions.

For your review, the main policy choice is the proposed revenue warning threshold. The loan warning also needs to keep the distinction between a matching lender and amount and a verified match between filings. **Please approve the plan to begin Phase 2**, or tell me which policy you’d like adjusted.

## Prompt:
&#x20; start the work

## Response:
I’ll start with the approved data pipeline and verify its financial output against the supplied filings before building the dashboard.

The pipeline and its 27 tests pass. They reproduce all nine financial-year rows, including the missing year, and confirm the conflict and quarantine rules. I’ll now build the dashboard around that verified output.

The dashboard sections are in place, including the filing details and local upload flow. I’ll use the computer-use skill to inspect the rendered layout and check the key interactions.

Edge checks at all five requested widths showed readable charts, including the missing-year gap. At 320 px the filing table wrapped short IDs across lines, so I widened its columns inside the scrollable region. I also fixed a missing favicon that caused a browser-console 404.

The FileSure dashboard is implemented and open in Edge. [Open the local preview](http://127.0.0.1:4173/).

The original dataset is unchanged. The dashboard derives **₹11,24,60,000 in revenue**, **₹1,02,30,000 in profit**, and a **9.10% profit margin** for FY 2024–25. It uses the revised FY 2021–22 accounts, leaves a visible gap for FY 2020–21, and flags the unusual revenue swing and possible loan chronology conflict for verification.

All **27 Vitest tests**, linting, TypeScript checks, and the production build passed. I checked Edge at 320, 375, 768, 1024, and 1440 px and verified keyboard access to source records, filing search, invalid upload recovery, and reset to the sample.

For your live review, search for `S1081` to compare the two original dates and see why only one row counts. Then compare `S1166` and `S1171` to trace the revision. The [README](<D:/company project/README.md>) covers setup, processing rules, and deployment. GitHub and Vercel publishing remain pending your approval.

`.gitignore`

```diff
+node_modules/
+.next/
+out/
+coverage/
+*.tsbuildinfo
+next-env.d.ts
+.env*
+.vercel/
```

`eslint.config.mjs`

```diff
+import { defineConfig, globalIgnores } from "eslint/config";
+import coreWebVitals from "eslint-config-next/core-web-vitals";
+import typescript from "eslint-config-next/typescript";
+
+export default defineConfig([
+  ...coreWebVitals,
+  ...typescript,
+  globalIgnores([".next/**", "out/**", "next-env.d.ts", "coverage/**"]),
+]);
```

`next.config.ts`

```diff
+import type { NextConfig } from "next";
+
+const config: NextConfig = { output: "export", devIndicators: false };
+export default config;
```

`package.json`

```diff
+{
+  "name": "filesure-company-story",
+  "version": "1.0.0",
+  "private": true,
+  "engines": {
+    "node": ">=22.12.0"
+  },
+  "scripts": {
+    "dev": "next dev",
+    "build": "next build",
+    "lint": "eslint .",
+    "typecheck": "tsc --noEmit",
+    "test": "vitest run"
+  },
+  "dependencies": {
+    "next": "^16.2.0",
+    "react": "^19.2.0",
+    "react-dom": "^19.2.0",
+    "recharts": "^3.7.0",
+    "lucide-react": "^0.577.0",
+    "zod": "^4.3.0"
+  },
+  "devDependencies": {
+    "@tailwindcss/postcss": "^4.2.0",
+    "tailwindcss": "^4.2.0",
+    "postcss": "^8.5.0",
+    "typescript": "~5.9.3",
+    "@types/node": "^24.0.0",
+    "@types/react": "^19.2.0",
+    "@types/react-dom": "^19.2.0",
+    "eslint": "^9.39.0",
+    "eslint-config-next": "^16.2.0",
+    "vitest": "^4.1.0"
+  }
+}
```

`postcss.config.mjs`

```diff
+export default { plugins: { "@tailwindcss/postcss": {} } };
```

`tsconfig.json`

```diff
+{
+  "compilerOptions": {
+    "target": "ES2017",
+    "lib": [
+      "dom",
+      "dom.iterable",
+      "esnext"
+    ],
+    "strict": true,
+    "skipLibCheck": true,
+    "noEmit": true,
+    "esModuleInterop": true,
+    "module": "esnext",
+    "moduleResolution": "bundler",
+    "resolveJsonModule": true,
+    "isolatedModules": true,
+    "jsx": "react-jsx",
+    "incremental": true,
+    "plugins": [
+      {
+        "name": "next"
+      }
+    ]
+  },
+  "include": [
+    "next-env.d.ts",
+    "**/*.ts",
+    "**/*.tsx",
+    ".next/types/**/*.ts",
+    ".next/dev/types/**/*.ts"
+  ],
+  "exclude": [
+    "node_modules"
+  ]
+}
```

`lib/filings.ts`

```diff
+export const FILING_TYPES = [
+  "Incorporation", "Accounts", "Annual return", "Share allotment",
+  "Loan registered", "Loan repaid", "Director joined", "Director left",
+] as const;
+
+export const UNIT_FACTORS = { rupees: 1, lakhs: 100_000, crores: 10_000_000 };
+export type Unit = keyof typeof UNIT_FACTORS;
+export type FilingStatus = "Recorded" | "Effective" | "Revised" | "Superseded" | "Duplicate" | "Conflict" | "Quarantined";
+
+export interface Filing {
+  index: number;
+  id: string;
+  form: string;
+  date: string;
+  originalDate: string;
+  year: string | null;
+  raw: Record<string, unknown>;
+  status: FilingStatus;
+  unit?: Unit;
+  revenue?: number;
+  profit?: number;
+}
+
+export interface RejectedRecord {
+  index: number;
+  raw: unknown;
+  id: string;
+  reason: string;
+}
+
+export interface Issue {
+  level: "Processed" | "Data gap" | "Review";
+  category: string;
+  references: string[];
+  finding: string;
+  handling: string;
+}
+
+export interface AnnualPoint {
+  year: string;
+  start: number;
+  filingId: string | null;
+  revenue: number | null;
+  profit: number | null;
+  growth: number | null;
+  suspicious: boolean;
+  flaggedComparison: boolean;
+  availability: "Reported" | "Missing" | "Withdrawn";
+}
+
+export interface Dataset {
+  company: string;
+  note: string | null;
+  rawCount: number;
+  uniqueCount: number;
+  records: Filing[];
+  events: Filing[];
+  rejected: RejectedRecord[];
+  issues: Issue[];
+  years: AnnualPoint[];
+  latest: AnnualPoint | null;
+  highest: AnnualPoint | null;
+  margin: number | null;
+  incorporated: Filing | null;
+  firstDate: string | null;
+  lastDate: string | null;
+}
+
+export const MAX_RECORDS = 20_000;
+export const MAX_FILE_BYTES = 5 * 1024 * 1024;
```

`lib/normalize.ts`

```diff
+import { z } from "zod";
+import { UNIT_FACTORS, type Filing, type Unit } from "./filings";
+
+const text = z.string().trim().min(1);
+const count = z.number().int().nonnegative().max(Number.MAX_SAFE_INTEGER);
+const inr = z.number().nonnegative().max(Number.MAX_SAFE_INTEGER);
+
+export const rootSchema = z.object({
+  company: text,
+  note: z.string().optional(),
+  filings: z.array(z.unknown()),
+});
+
+const commonSchema = z.object({
+  id: text,
+  form: text,
+  filed: z.string(),
+  financial_year: z.string().nullish(),
+  note: z.string().optional(),
+});
+
+const details: Record<string, z.ZodType> = {
+  Accounts: z.object({ unit: text, revenue: z.number().nonnegative(), profit: z.number() }),
+  Incorporation: z.object({ directors: z.array(text).optional(), capital_inr: inr.optional() }),
+  "Annual return": z.object({ shareholders: count.optional() }),
+  "Share allotment": z.object({ shares: count.optional(), raised_inr: inr.optional() }),
+  "Loan registered": z.object({ lender: text.optional(), amount_inr: inr.optional() }),
+  "Loan repaid": z.object({ lender: text.optional(), amount_inr: inr.optional() }),
+  "Director joined": z.object({ name: text.optional() }),
+  "Director left": z.object({ name: text.optional() }),
+};
+
+export function normalizeDate(value: string): string | null {
+  const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
+  const local = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value);
+  if (!iso && !local) return null;
+  const [year, month, day] = iso ? iso.slice(1) : local!.slice(1).reverse();
+  const y = Number(year);
+  const m = Number(month);
+  const d = Number(day);
+  const leap = y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0);
+  const days = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
+  if (!y || m < 1 || m > 12 || d < 1 || d > days[m - 1]) return null;
+  return `${year}-${month}-${day}`;
+}
+
+export function financialYear(start: number): string {
+  return `${String(start).padStart(4, "0")}-${String((start + 1) % 100).padStart(2, "0")}`;
+}
+
+export function getRawId(raw: unknown): string | null {
+  if (raw && typeof raw === "object" && "id" in raw && typeof raw.id === "string") {
+    return raw.id.trim() || null;
+  }
+  return null;
+}
+
+export function normalizeFiling(raw: unknown, index: number): Filing | string {
+  const common = commonSchema.safeParse(raw);
+  if (!common.success) return common.error.issues.map(i => `${i.path.join(".") || "Filing"}: ${i.message}`).join("; ");
+  const { id, form, filed, financial_year } = common.data;
+  const date = normalizeDate(filed);
+  if (!date) return "filed must be a valid YYYY-MM-DD or DD/MM/YYYY calendar date.";
+  const year = financial_year ?? null;
+  if (year !== null && (!/^\d{4}-\d{2}$/.test(year) || Number(year.slice(0, 4)) < 1 || financialYear(Number(year.slice(0, 4))) !== year)) {
+    return "financial_year must be a consecutive year in YYYY-YY format.";
+  }
+  if (form === "Accounts" && !year) return "Accounts require a financial year.";
+  const detail = Object.hasOwn(details, form) ? details[form].safeParse(raw) : null;
+  if (detail && !detail.success) {
+    return detail.error.issues.map(i => `${i.path.join(".")}: ${i.message}`).join("; ");
+  }
+  const fields = raw as Record<string, unknown>;
+  const filing: Filing = { index, id, form, date, originalDate: filed, year, raw: fields, status: "Recorded" };
+  if (form !== "Accounts") return filing;
+
+  const unit = (fields.unit as string).trim().toLowerCase();
+  if (!Object.hasOwn(UNIT_FACTORS, unit)) return `Unsupported monetary unit: ${String(fields.unit)}.`;
+  const factor = UNIT_FACTORS[unit as Unit];
+  const revenue = (fields.revenue as number) * factor;
+  const profit = (fields.profit as number) * factor;
+  if (Math.abs(revenue) > Number.MAX_SAFE_INTEGER || Math.abs(profit) > Number.MAX_SAFE_INTEGER) {
+    return "Normalized monetary value exceeds the supported INR range.";
+  }
+  return { ...filing, unit: unit as Unit, revenue, profit };
+}
+
+export function compareFilings(a: Filing, b: Filing): number {
+  if (a.date !== b.date) return a.date < b.date ? -1 : 1;
+  if (a.id !== b.id) return a.id < b.id ? -1 : 1;
+  return a.index - b.index;
+}
```

`lib/financials.ts`

```diff
+import { type AnnualPoint, type Filing, type Issue } from "./filings";
+import { compareFilings, financialYear } from "./normalize";
+
+export function addToGroup<K, V>(map: Map<K, V[]>, key: K, value: V) {
+  const group = map.get(key);
+  if (group) group.push(value);
+  else map.set(key, [value]);
+}
+
+export function buildYears(records: Filing[], withheldYears: Set<string>, issues: Issue[]): AnnualPoint[] {
+  const groups = new Map<string, Filing[]>();
+  for (const record of records) {
+    if (record.form === "Accounts" && record.year) addToGroup(groups, record.year, record);
+  }
+  const starts = [...new Set([...groups.keys(), ...withheldYears])].map(year => Number(year.slice(0, 4)));
+  if (!starts.length) return [];
+
+  const years: AnnualPoint[] = [];
+  const missing: string[] = [];
+  for (let start = Math.min(...starts); start <= Math.max(...starts); start++) {
+    const year = financialYear(start);
+    const group = groups.get(year) ?? [];
+    const ordered = group.sort(compareFilings);
+    const latest = ordered.at(-1);
+    let effective: Filing | undefined;
+    if (!withheldYears.has(year)) {
+      if (group.length === 1) effective = latest;
+      else if (latest && ordered.slice(0, -1).every(record => record.date < latest.date)
+        && typeof latest.raw.note === "string" && /^revised$/i.test(latest.raw.note.trim())) {
+        effective = latest;
+        for (const record of ordered.slice(0, -1)) record.status = "Superseded";
+        issues.push({
+          level: "Processed", category: "Revised accounts", references: [year, ...group.map(r => r.id)],
+          finding: `${latest.id} is explicitly marked Revised and was filed after the other accounts for this year.`,
+          handling: "Used the revised filing for annual figures and kept earlier accounts in the filing history.",
+        });
+      } else if (group.length > 1) {
+        for (const record of group) record.status = "Conflict";
+        issues.push({
+          level: "Review", category: "Conflicting accounts", references: [year, ...group.map(r => r.id)],
+          finding: "Multiple account filings exist without a clear, later revision.",
+          handling: "Withheld figures for this year pending verification.",
+        });
+      }
+    } else {
+      for (const record of group) record.status = "Conflict";
+    }
+
+    if (effective) {
+      effective.status = typeof effective.raw.note === "string" && /^revised$/i.test(effective.raw.note.trim())
+        ? "Revised" : "Effective";
+    }
+    const availability = effective ? "Reported" : group.length || withheldYears.has(year) ? "Withdrawn" : "Missing";
+    if (availability === "Missing") missing.push(year);
+    const previous = years.at(-1)?.revenue;
+    const revenue = effective?.revenue ?? null;
+    const comparison = revenue !== null && previous != null && previous > 0 ? (revenue - previous) / previous : null;
+    years.push({
+      year, start, filingId: effective?.id ?? null, revenue, profit: effective?.profit ?? null,
+      growth: comparison !== null && Number.isFinite(comparison) ? comparison : null,
+      suspicious: false, flaggedComparison: false, availability,
+    });
+  }
+  if (missing.length) issues.push({
+    level: "Data gap", category: "Missing financial years", references: missing,
+    finding: `${missing.length} financial ${missing.length === 1 ? "year has" : "years have"} no accounts in the dataset.`,
+    handling: "Left gaps in the charts and skipped growth comparisons across missing years.",
+  });
+  return years;
+}
+
+export const DEFAULT_ANOMALY_RULE = { dropFraction: 0.9, reboundMultiple: 10 };
+
+export function flagRevenueSwings(years: AnnualPoint[], issues: Issue[], rule = DEFAULT_ANOMALY_RULE) {
+  for (let i = 1; i < years.length - 1; i++) {
+    const [before, current, after] = [years[i - 1], years[i], years[i + 1]];
+    const [prior, low, next] = [before.revenue, current.revenue, after.revenue];
+    if (prior === null || low === null || next === null || prior <= 0 || low <= 0 || next <= 0) continue;
+    if ((prior - low) / prior < rule.dropFraction || next / low < rule.reboundMultiple) continue;
+    current.suspicious = true;
+    current.flaggedComparison = true;
+    after.flaggedComparison = true;
+    issues.push({
+      level: "Review", category: "Unusual revenue change",
+      references: [current.year, ...(current.filingId ? [current.filingId] : [])],
+      finding: `Revenue fell ${((1 - low / prior) * 100).toFixed(2)}% from FY ${before.year} and rebounded by ${(next / low).toFixed(2)}× in FY ${after.year}. The reported figure or unit may warrant verification.`,
+      handling: "Kept the original figures and unit, and flagged both year-over-year comparisons.",
+    });
+  }
+}
+
+export function flagLoans(events: Filing[], issues: Issue[]) {
+  const groups = new Map<string, { registered: Filing[]; repaid: Filing[] }>();
+  for (const event of events) {
+    if (event.form !== "Loan registered" && event.form !== "Loan repaid") continue;
+    const { lender, amount_inr } = event.raw;
+    if (typeof lender !== "string" || typeof amount_inr !== "number") continue;
+    const key = JSON.stringify([lender.trim().toLowerCase(), amount_inr]);
+    const group = groups.get(key) ?? { registered: [], repaid: [] };
+    if (event.form === "Loan registered") group.registered.push(event);
+    else group.repaid.push(event);
+    groups.set(key, group);
+  }
+  for (const { registered, repaid } of groups.values()) {
+    const firstRepayment = repaid[0];
+    const lastRegistration = registered.at(-1);
+    if (!firstRepayment || !lastRegistration || firstRepayment.date >= lastRegistration.date) continue;
+    const amount = new Intl.NumberFormat("en-IN").format(lastRegistration.raw.amount_inr as number);
+    issues.push({
+      level: "Review", category: "Possible loan chronology conflict",
+      references: [
+        ...repaid.filter(r => r.date < lastRegistration.date).map(r => r.id),
+        ...registered.filter(r => r.date > firstRepayment.date).map(r => r.id),
+      ],
+      finding: `${firstRepayment.id} was filed on ${firstRepayment.date}, before registration ${lastRegistration.id} on ${lastRegistration.date}. The records share a lender (${lastRegistration.raw.lender}) and amount (₹${amount}).`,
+      handling: "Kept the filings. The available fields do not establish a unique loan relationship or its status.",
+    });
+  }
+}
```

`lib/pipeline.ts`

```diff
+import { FILING_TYPES, MAX_RECORDS, type Dataset, type Filing, type Issue, type RejectedRecord } from "./filings";
+import { addToGroup, buildYears, DEFAULT_ANOMALY_RULE, flagLoans, flagRevenueSwings } from "./financials";
+import { compareFilings, financialYear, getRawId, normalizeFiling, rootSchema } from "./normalize";
+
+type Result = { ok: true; data: Dataset } | { ok: false; error: string };
+
+function orderedValue(value: unknown): unknown {
+  if (Array.isArray(value)) return value.map(orderedValue);
+  if (value && typeof value === "object") {
+    const object = value as Record<string, unknown>;
+    return Object.fromEntries(Object.keys(object).sort().map(key => [key, orderedValue(object[key])]));
+  }
+  return value;
+}
+
+function fingerprint(record: Filing): string {
+  return JSON.stringify(orderedValue({
+    ...record.raw, id: record.id, form: record.form, filed: record.date, financial_year: record.year,
+    ...(record.unit ? { unit: "INR", revenue: record.revenue, profit: record.profit } : {}),
+  }));
+}
+
+function markWithheld(raw: unknown, withheldYears: Set<string>) {
+  if (!raw || typeof raw !== "object") return;
+  const { form, financial_year: year } = raw as Record<string, unknown>;
+  if (typeof form !== "string" || form.trim() !== "Accounts" || typeof year !== "string") return;
+  const start = Number(year.slice(0, 4));
+  if (start > 0 && start < 10_000 && financialYear(start) === year) withheldYears.add(year);
+}
+
+export function processDataset(input: unknown, anomalyRule = DEFAULT_ANOMALY_RULE): Result {
+  const root = rootSchema.safeParse(input);
+  if (!root.success) {
+    const field = root.error.issues[0]?.path[0];
+    return { ok: false, error: field === "company"
+      ? 'Provide a non-empty company name in the "company" field.'
+      : 'Provide a JSON object with "company" and a "filings" array. The optional "note" must be text.' };
+  }
+
+  const { company, note, filings } = root.data;
+  if (filings.length > MAX_RECORDS) return { ok: false, error: "This dataset exceeds 20,000 filings. Choose a smaller JSON file." };
+  const rejected: RejectedRecord[] = [];
+  const records: Filing[] = [];
+  const byId = new Map<string, Filing[]>();
+  const rejectedIds = new Set<string>();
+  const uniqueIds = new Set<string>();
+  const withheldYears = new Set<string>();
+  const issues: Issue[] = [];
+
+  for (const [index, raw] of filings.entries()) {
+    const id = getRawId(raw);
+    if (id) uniqueIds.add(id);
+    const result = normalizeFiling(raw, index);
+    if (typeof result === "string") {
+      if (id) rejectedIds.add(id);
+      rejected.push({ index, raw, id: id ?? `Row ${index + 1}`, reason: result });
+      markWithheld(raw, withheldYears);
+      continue;
+    }
+    records.push(result);
+    addToGroup(byId, result.id, result);
+  }
+
+  const events: Filing[] = [];
+  for (const [id, group] of byId) {
+    const first = group[0];
+    if (!rejectedIds.has(id) && group.length === 1) {
+      events.push(first);
+      continue;
+    }
+    let equivalent = false;
+    if (!rejectedIds.has(id)) {
+      try {
+        const expected = fingerprint(first);
+        equivalent = group.slice(1).every(record => fingerprint(record) === expected);
+      } catch {
+        // Excessively nested extra fields cannot be compared reliably.
+      }
+    }
+    if (equivalent) {
+      events.push(first);
+      for (const record of group.slice(1)) record.status = "Duplicate";
+      issues.push({
+        level: "Processed", category: "Duplicate filing", references: [id],
+        finding: `${group.length} rows describe the same filing after normalization.`,
+        handling: "Counted the filing once and kept the original rows for inspection.",
+      });
+    } else {
+      for (const record of group) {
+        record.status = "Conflict";
+        markWithheld(record.raw, withheldYears);
+      }
+      issues.push({
+        level: "Review", category: "Conflicting filing ID", references: [id],
+        finding: "Rows sharing this ID contain conflicting information or include an invalid row.",
+        handling: "Excluded all rows with this ID from the timeline and withheld affected annual figures.",
+      });
+    }
+  }
+
+  const reformatted = records.filter(r => r.originalDate !== r.date);
+  if (reformatted.length) issues.push({
+    level: "Processed", category: "Date normalization", references: [...new Set(reformatted.map(r => r.id))],
+    finding: `Converted ${reformatted.length} DD/MM/YYYY filing ${reformatted.length === 1 ? "date" : "dates"} to ISO format.`,
+    handling: "Used calendar dates for matching and sorting. Original dates remain available in record details.",
+  });
+  const converted = records.filter(r => r.unit && r.unit !== "rupees");
+  if (converted.length) issues.push({
+    level: "Processed", category: "Unit normalization", references: [...new Set(converted.map(r => r.id))],
+    finding: "Accounts include monetary amounts reported in lakhs or crores.",
+    handling: "Converted account amounts to INR while preserving reported units and leaving _inr fields as supplied.",
+  });
+  const unknown = records.filter(r => !(FILING_TYPES as readonly string[]).includes(r.form));
+  if (unknown.length) issues.push({
+    level: "Processed", category: "Other filing types", references: [...new Set(unknown.map(r => r.id))],
+    finding: `${unknown.length} ${unknown.length === 1 ? "row uses a filing type" : "rows use filing types"} outside the supported event categories.`,
+    handling: "Preserved the source and displayed a generic filing description.",
+  });
+
+  for (const record of rejected) issues.push({
+    level: "Review", category: record.reason.startsWith("Unsupported monetary unit") ? "Unsupported monetary unit" : "Invalid filing",
+    references: [record.id], finding: record.reason,
+    handling: "Quarantined this row and withheld its annual figures when an account year was identified.",
+  });
+
+  events.sort(compareFilings);
+  records.sort(compareFilings);
+  const years = buildYears(events, withheldYears, issues);
+  flagRevenueSwings(years, issues, anomalyRule);
+  flagLoans(events, issues);
+
+  let latest: Dataset["latest"] = null;
+  let highest: Dataset["highest"] = null;
+  for (const point of years) {
+    if (point.revenue === null) continue;
+    latest = point;
+    if (highest?.revenue == null || point.revenue > highest.revenue) highest = point;
+  }
+  const ratio = latest?.revenue && latest.profit !== null ? latest.profit / latest.revenue : null;
+  return { ok: true, data: {
+    company, note: note ?? null, rawCount: filings.length, uniqueCount: uniqueIds.size,
+    records, events, rejected, issues, years, latest, highest,
+    margin: ratio !== null && Number.isFinite(ratio) ? ratio : null,
+    incorporated: events.find(record => record.form === "Incorporation") ?? null,
+    firstDate: records[0]?.date ?? null, lastDate: records.at(-1)?.date ?? null,
+  } };
+}
```

`lib/financials.ts`

```diff
@@ -19,3 +19,4 @@
   const missing: string[] = [];
-  for (let start = Math.min(...starts); start <= Math.max(...starts); start++) {
+  const last = Math.max(...starts);
+  for (let start = Math.min(...starts); start <= last; start++) {
     const year = financialYear(start);
```

`lib/normalize.ts`

```diff
@@ -57,2 +57,7 @@
 
+function scaleToInr(amount: number, factor: number): number {
+  const [coefficient, exponent = "0"] = String(amount).split("e");
+  return Number(`${coefficient}e${Number(exponent) + Math.log10(factor)}`);
+}
+
 export function normalizeFiling(raw: unknown, index: number): Filing | string {
@@ -79,4 +84,4 @@
   const factor = UNIT_FACTORS[unit as Unit];
-  const revenue = (fields.revenue as number) * factor;
-  const profit = (fields.profit as number) * factor;
+  const revenue = scaleToInr(fields.revenue as number, factor);
+  const profit = scaleToInr(fields.profit as number, factor);
   if (Math.abs(revenue) > Number.MAX_SAFE_INTEGER || Math.abs(profit) > Number.MAX_SAFE_INTEGER) {
```

`tests/pipeline.test.ts`

```diff
+import { describe, expect, it } from "vitest";
+import sample from "../data/filings.json";
+import { MAX_RECORDS } from "../lib/filings";
+import { normalizeDate } from "../lib/normalize";
+import { processDataset } from "../lib/pipeline";
+
+const account = (start: number, revenue = 100, extra: Record<string, unknown> = {}) => ({
+  id: `A${start}`, form: "Accounts", filed: `${start + 1}-10-01`,
+  financial_year: `${start}-${String((start + 1) % 100).padStart(2, "0")}`,
+  revenue, profit: 10, unit: "rupees", ...extra,
+});
+
+function process(filings: unknown[]) {
+  const result = processDataset({ company: "Test Company", filings });
+  if (!result.ok) throw new Error(result.error);
+  return result.data;
+}
+
+describe("calendar and validation", () => {
+  it.each(["2024-02-29", "29/02/2024"])("normalizes %s", value => {
+    expect(normalizeDate(value)).toBe("2024-02-29");
+  });
+
+  it.each(["2023-02-29", "29/02/1900", "31/04/2024", "2024-13-01", "0000-01-01", "2024/04/05"])("rejects %s", value => {
+    expect(normalizeDate(value)).toBeNull();
+  });
+
+  it.each([null, [], { filings: [] }, { company: "Company", filings: {} }])("rejects malformed root %j", input => {
+    expect(processDataset(input).ok).toBe(false);
+  });
+
+  it("supports empty filings", () => {
+    expect(process([])).toMatchObject({ uniqueCount: 0, latest: null, margin: null, years: [] });
+  });
+
+  it("quarantines invalid rows and preserves unknown filings", () => {
+    const result = process([
+      null, account(2020, 100, { financial_year: "2020-22" }),
+      { id: "X", form: "Unfamiliar", filed: "2023-12-31", financial_year: null, extra: "preserved" },
+    ]);
+    expect(result.rejected).toHaveLength(2);
+    expect(result.events[0]).toMatchObject({ id: "X", year: null, raw: { extra: "preserved" } });
+  });
+
+  it("rejects unknown units and invalid normalized values with an explanation", () => {
+    const result = process([
+      account(2021, 1, { unit: "dollars" }),
+      account(2022, Number.MAX_SAFE_INTEGER, { unit: "crores" }),
+      account(2023, 1, { profit: Infinity }),
+    ]);
+    expect(result.rejected).toHaveLength(3);
+    expect(result.rejected[0].reason).toMatch(/unsupported monetary unit/i);
+    expect(result.years.every(year => year.availability === "Withdrawn")).toBe(true);
+  });
+});
+
+describe("effective records and chronology", () => {
+  it("deduplicates equivalent dates, units and property order", () => {
+    const first = account(2021, 29000);
+    const result = process([{ ...first, filed: "01/10/2022", unit: "lakhs", revenue: 0.29, profit: 0.0001 }, first]);
+    expect(result.events).toHaveLength(1);
+    expect(result.records.map(x => x.status)).toEqual(["Effective", "Duplicate"]);
+    expect(result.latest?.revenue).toBe(29000);
+  });
+
+  it("withholds conflicting IDs including combinations with invalid rows", () => {
+    expect(process([account(2021), account(2021, 110)])).toMatchObject({
+      latest: null, uniqueCount: 1, events: [], issues: [{ category: "Conflicting filing ID" }],
+    });
+    expect(process([account(2021), account(2021, 2, { unit: "dollars" })]).latest).toBeNull();
+  });
+
+  it("applies a later explicit revision and retains the original", () => {
+    const original = account(2021);
+    const revised = { ...original, id: "Revision", revenue: 90, filed: "2022-11-01", note: "Revised" };
+    expect(process([revised, original])).toMatchObject({
+      latest: { filingId: "Revision", revenue: 90 },
+      events: [{ id: original.id, status: "Superseded" }, { id: "Revision", status: "Revised" }],
+    });
+    expect(process([original, { ...revised, note: "Other" }]).latest).toBeNull();
+    expect(process([original, { ...revised, filed: original.filed }]).latest).toBeNull();
+  });
+
+  it("sorts normalized dates and uses IDs as a tie-breaker", () => {
+    const event = { form: "Other", filed: "04/05/2024" };
+    expect(process([
+      { ...event, id: "C" }, { ...event, id: "A" }, { ...event, id: "B", filed: "2023-01-01" },
+    ]).events.map(x => x.id)).toEqual(["B", "A", "C"]);
+  });
+
+  it("flags possible loan chronology without merging records", () => {
+    const loan = { lender: "Sample Bank", amount_inr: 12000000 };
+    const result = process([
+      { ...loan, id: "R", form: "Loan registered", filed: "2020-01-20" },
+      { ...loan, id: "P", form: "Loan repaid", filed: "30/06/2019" },
+    ]);
+    expect(result.events).toHaveLength(2);
+    expect(result.issues.find(x => x.category.includes("loan"))).toMatchObject({ level: "Review", references: ["P", "R"] });
+  });
+});
+
+describe("financial accuracy", () => {
+  it.each([["rupees", 2], ["lakhs", 200000], ["crores", 20000000]])("converts %s", (unit, expected) => {
+    const result = process([
+      account(2022, 2, { unit, profit: -2 }),
+      { id: "I", form: "Incorporation", filed: "2022-01-01", unit, capital_inr: 2 },
+    ]);
+    expect(result.latest).toMatchObject({ revenue: expected, profit: -expected });
+    expect(result.incorporated?.raw.capital_inr).toBe(2);
+  });
+
+  it("distinguishes gaps, losses and zero and guards denominators", () => {
+    const result = process([account(2020), account(2022, 0, { profit: -50 }), account(2023, 0, { profit: 0 })]);
+    expect(result.years.map(x => [x.revenue, x.profit, x.growth])).toEqual([
+      [100, 10, null], [null, null, null], [0, -50, null], [0, 0, null],
+    ]);
+    expect(result.margin).toBeNull();
+    expect(process([account(2020), account(2021, 0)]).latest?.growth).toBe(-1);
+  });
+
+  it("flags a configurable drop and rebound and skips gaps", () => {
+    const filings = [account(2001, 1000), account(2002, 10), account(2003, 500)];
+    expect(process(filings).years.map(x => [x.suspicious, x.flaggedComparison])).toEqual([
+      [false, false], [true, true], [false, true],
+    ]);
+    expect(process([filings[0], filings[2]]).years.some(x => x.suspicious)).toBe(false);
+    const stricter = processDataset({ company: "Test", filings }, { dropFraction: 0.9, reboundMultiple: 100 });
+    expect(stricter.ok && stricter.data.years.some(x => x.suspicious)).toBe(false);
+  });
+
+  it("reconciles the unmodified sample to the exact annual baseline", () => {
+    const result = process(sample.filings);
+    expect(result).toMatchObject({ rawCount: 19, uniqueCount: 18, firstDate: "2016-07-11", lastDate: "2025-10-30" });
+    expect(result.years.map(x => [x.year, x.revenue, x.profit])).toEqual([
+      ["2016-17", 1840000, -310000], ["2017-18", 9640000, 410000],
+      ["2018-19", 21470000, 1820000], ["2019-20", 19830000, -2260000],
+      ["2020-21", null, null], ["2021-22", 41290000, 2980000],
+      ["2022-23", 63800000, 5400000], ["2023-24", 891000, 77000],
+      ["2024-25", 112460000, 10230000],
+    ]);
+    expect(result.latest?.filingId).toBe("S1266");
+    expect(result.highest?.filingId).toBe("S1266");
+    expect(result.margin).toBeCloseTo(0.090965677, 8);
+    expect(result.years.find(x => x.year === "2021-22")?.growth).toBeNull();
+    expect(result.years.find(x => x.year === "2023-24")?.suspicious).toBe(true);
+  });
+
+  it("handles a large history and enforces the record limit", () => {
+    const filings = Array.from({ length: MAX_RECORDS }, (_, i) => ({
+      id: `R${i}`, form: "Annual return", filed: "2025-02-28", financial_year: "2024-25",
+    }));
+    expect(process(filings).events).toHaveLength(MAX_RECORDS);
+    expect(processDataset({ company: "Test", filings: [...filings, filings[0]] }).ok).toBe(false);
+  });
+});
```

`app/layout.tsx`

```diff
+import type { Metadata } from "next";
+import type { ReactNode } from "react";
+import "./globals.css";
+
+export const metadata: Metadata = {
+  title: "A Company's Story | FileSure assessment",
+  description: "A company intelligence assessment prototype based on available filings.",
+};
+
+export default function RootLayout({ children }: { children: ReactNode }) {
+  return <html lang="en-IN"><body>{children}</body></html>;
+}
```

`app/page.tsx`

```diff
+import { Dashboard } from "../components/dashboard";
+
+export default function Home() {
+  return <Dashboard />;
+}
```

`components/overview.tsx`

```diff
+import { ArrowDownRight, ArrowUpRight, Building2, CalendarDays, FileStack, IndianRupee, Percent, Sparkles, Wallet } from "lucide-react";
+import type { Dataset } from "../lib/filings";
+import { formatAmount, formatDate, formatFY, formatGrowth, formatINR, formatNumber, formatPercent } from "../lib/format";
+
+export function Overview({ data, sample }: { data: Dataset; sample: boolean }) {
+  const { latest, margin, incorporated, highest } = data;
+  const range = data.firstDate && data.lastDate ? `${formatDate(data.firstDate)} – ${formatDate(data.lastDate)}` : null;
+  const growth = latest?.growth ?? null;
+  const GrowthIcon = growth !== null && growth < 0 ? ArrowDownRight : ArrowUpRight;
+  const cards = [
+    { label: "Annual revenue", amount: latest?.revenue, icon: IndianRupee, value: latest?.revenue != null ? formatAmount(latest.revenue) : "—" },
+    { label: "Net profit / loss", amount: latest?.profit, icon: Wallet, value: latest?.profit != null ? formatAmount(latest.profit) : "—" },
+    { label: "Profit margin", amount: null, icon: Percent, value: margin !== null ? formatPercent(margin) : "—" },
+    { label: "Unique filing IDs", amount: null, icon: FileStack, value: formatNumber(data.uniqueCount) },
+  ];
+
+  return <section id="overview" aria-labelledby="company-name">
+    <div className="company-heading">
+      <span className="company-icon"><Building2 size={29} aria-hidden="true" /></span>
+      <div className="company-title">
+        <h1 id="company-name">{data.company}</h1>
+        <div className="company-meta">
+          {incorporated && <span><CalendarDays size={15} aria-hidden="true" /> Incorporated {formatDate(incorporated.date)}</span>}
+          {range && <span>Filings {range}</span>}
+        </div>
+      </div>
+      {latest && <div className="period"><span>Latest financial year</span><strong>{formatFY(latest.year)}</strong></div>}
+    </div>
+    <div className="kpi-grid">
+      {cards.map(({ label, amount, value, icon: Icon }, index) => <div className="kpi surface" key={label}>
+        <div className="kpi-label"><Icon size={16} aria-hidden="true" />{label}</div>
+        <strong className={amount != null && amount < 0 ? "loss" : undefined} title={amount != null ? formatINR(amount) : undefined}>{value}</strong>
+        <div className="kpi-caption">
+          {index === 0 && growth !== null && <span className={latest?.flaggedComparison ? "growth-review" : undefined}>
+            <GrowthIcon size={14} aria-hidden="true" /> {formatGrowth(growth)} YoY{latest?.flaggedComparison ? " · Review" : ""}
+          </span>}
+          {index === 0 && growth === null && (latest ? "No comparable prior year" : "No reported figures")}
+          {index === 1 && (latest ? formatFY(latest.year) : "No reported figures")}
+          {index === 2 && "Profit ÷ revenue"}
+          {index === 3 && `${formatNumber(data.rawCount)} source rows`}
+        </div>
+      </div>)}
+    </div>
+    {sample && <p className="dataset-note">The sample company and all financial figures are fictional.</p>}
+    {!sample && data.note && <p className="dataset-note">{data.note}</p>}
+    <CompanyStory data={data} highest={highest} />
+  </section>;
+}
+
+function CompanyStory({ data, highest }: { data: Dataset; highest: Dataset["highest"] }) {
+  const { incorporated, latest, years, events, issues } = data;
+  const losses = years.filter(year => year.profit !== null && year.profit < 0);
+  const gaps = years.filter(year => year.availability === "Missing");
+  const withheld = years.filter(year => year.availability === "Withdrawn");
+  const unusual = years.filter(year => year.suspicious);
+  const first = years.find(year => year.revenue !== null);
+  const allotments = events.filter(event => event.form === "Share allotment");
+  const directors = events.filter(event => event.form.startsWith("Director "));
+  const loanReview = issues.some(issue => issue.category === "Possible loan chronology conflict");
+  const listYears = (items: typeof years) => items.length <= 3
+    ? items.map(item => formatFY(item.year)).join(", ")
+    : `${items.length} years between ${formatFY(items[0].year)} and ${formatFY(items.at(-1)!.year)}`;
+
+  return <article className="story" aria-labelledby="story-title">
+    <span className="story-icon"><Sparkles size={18} aria-hidden="true" /></span>
+    <div>
+      <h2 id="story-title">The story in 60 seconds</h2>
+      <p>
+        {incorporated && <>Incorporated on {formatDate(incorporated.date)}. </>}
+        {allotments.length === 1 && <>The filings record a share allotment on {formatDate(allotments[0].date)}. </>}
+        {allotments.length > 1 && <>The filings record {allotments.length} share allotments. </>}
+        {directors.length > 0 && <>Director changes appear in the filing history. </>}
+        {latest && latest.revenue !== null && latest.profit !== null
+          ? <>In {formatFY(latest.year)}, the company reported {formatAmount(latest.revenue)} in revenue{highest === latest && first !== latest ? ", its highest reported annual revenue," : ""} and a {latest.profit < 0 ? "loss" : "profit"} of {formatAmount(Math.abs(latest.profit))}. </>
+          : <>The available filings provide no usable annual accounts. </>}
+        {losses.length > 0 && <>The accounts record {losses.length === 1 ? "a loss" : "losses"} in {listYears(losses)}.</>}
+      </p>
+      {(gaps.length > 0 || unusual.length > 0 || loanReview || withheld.length > 0) && <p className="story-context">
+        {gaps.length > 0 && <>Accounts are missing for {listYears(gaps)}. </>}
+        {withheld.length > 0 && <>Figures are withheld for {listYears(withheld)}. </>}
+        {unusual.length > 0 && <>The revenue drop and rebound around {listYears(unusual)} warrants verification. </>}
+        {loanReview && <>A potential loan date conflict remains unresolved. </>}
+        <a href="#quality">Review data quality</a>
+      </p>}
+    </div>
+  </article>;
+}
```

`components/shared.tsx`

```diff
+import { ChevronLeft, ChevronRight, FileText, Landmark, Building2, BookOpen, Coins, UserRoundMinus, UserRoundPlus } from "lucide-react";
+import type { ReactNode } from "react";
+import type { FilingStatus } from "../lib/filings";
+
+export const statusStyle: Record<FilingStatus, string> = {
+  Recorded: "neutral", Effective: "positive", Revised: "purple", Superseded: "neutral",
+  Duplicate: "neutral", Conflict: "warning", Quarantined: "warning",
+};
+
+export function FilingIcon({ form, size = 17 }: { form: string; size?: number }) {
+  const icons = new Map([
+    ["Incorporation", Building2], ["Accounts", BookOpen], ["Share allotment", Coins],
+    ["Loan registered", Landmark], ["Loan repaid", Landmark],
+    ["Director joined", UserRoundPlus], ["Director left", UserRoundMinus],
+  ]);
+  const Icon = icons.get(form) ?? FileText;
+  return <Icon size={size} aria-hidden="true" />;
+}
+
+export function SectionHeading({ id, title, children }: { id: string; title: string; children: ReactNode }) {
+  return <header className="section-heading"><h2 id={id}>{title}</h2><p>{children}</p></header>;
+}
+
+export function Pagination({ page, total, size, setPage, label }: {
+  page: number; total: number; size: number; setPage: (page: number) => void; label: string;
+}) {
+  const last = Math.max(0, Math.ceil(total / size) - 1);
+  if (last < 1) return null;
+  return <nav className="pagination" aria-label={`${label} pagination`}>
+    <span aria-live="polite">{page * size + 1}–{Math.min((page + 1) * size, total)} of {total}</span>
+    <div>
+      <button className="icon-button" type="button" aria-label={`Previous ${label} page`} disabled={page === 0} onClick={() => setPage(page - 1)}><ChevronLeft size={18} /></button>
+      <button className="icon-button" type="button" aria-label={`Next ${label} page`} disabled={page === last} onClick={() => setPage(page + 1)}><ChevronRight size={18} /></button>
+    </div>
+  </nav>;
+}
```

`lib/format.ts`

```diff
+const number = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 });
+const full = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 12 });
+const percentage = new Intl.NumberFormat("en-IN", { style: "percent", maximumFractionDigits: 2 });
+const date = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
+
+export const formatNumber = (amount: number) => number.format(amount);
+export const formatINR = (amount: number) => `${amount < 0 ? "−" : ""}₹${full.format(Math.abs(amount))}`;
+export const formatAmount = (amount: number) => {
+  const abs = Math.abs(amount);
+  const prefix = amount < 0 ? "−₹" : "₹";
+  if (abs >= 10_000_000) return `${prefix}${number.format(abs / 10_000_000)} cr`;
+  if (abs >= 100_000) return `${prefix}${number.format(abs / 100_000)} lakh`;
+  return `${prefix}${number.format(abs)}`;
+};
+export const formatPercent = (value: number) => percentage.format(value).replace(/^-/, "−");
+export const formatGrowth = (value: number) => `${value > 0 ? "+" : ""}${formatPercent(value)}`;
+export const formatDate = (value: string) => date.format(new Date(`${value}T00:00:00Z`));
+export const formatFY = (value: string) => `FY ${value.replace("-", "–")}`;
```

`components/financial-performance.tsx`

```diff
+"use client";
+
+import { useState } from "react";
+import { ChartNoAxesCombined, ChevronDown } from "lucide-react";
+import {
+  Bar, BarChart, CartesianGrid, Line, LineChart, ReferenceLine, ResponsiveContainer,
+  Tooltip, XAxis, YAxis, type TooltipContentProps,
+} from "recharts";
+import type { AnnualPoint } from "../lib/filings";
+import { formatFY, formatGrowth, formatINR, formatNumber } from "../lib/format";
+import { Pagination, SectionHeading } from "./shared";
+
+const PAGE_SIZE = 12;
+const LAKH = 100_000;
+const PURPLE = "#8651a0";
+const POSITIVE = "#267a65";
+const NEGATIVE = "#b84a64";
+const WARNING = "#975515";
+const AXIS = "#5c6679";
+
+type ChartPoint = AnnualPoint & { revenueLakh: number | null; profitLakh: number | null };
+
+function ChartTooltip({ active, payload }: TooltipContentProps<number, string>) {
+  const point = payload?.[0]?.payload as ChartPoint | undefined;
+  if (!active || !point) return null;
+  return <div className="chart-tooltip" role="status">
+    <strong>{formatFY(point.year)}</strong>
+    <span>Revenue {point.revenue === null ? "unavailable" : formatINR(point.revenue)}</span>
+    <span>Profit / loss {point.profit === null ? "unavailable" : formatINR(point.profit)}</span>
+    {point.suspicious && <span>Reported figure flagged for review</span>}
+  </div>;
+}
+
+function RevenueDot({ cx, cy, payload }: { cx?: number; cy?: number; payload?: ChartPoint }) {
+  if (cx === undefined || cy === undefined || payload?.revenue == null) return null;
+  if (payload.suspicious) return <rect x={cx - 4} y={cy - 4} width={8} height={8} transform={`rotate(45 ${cx} ${cy})`} fill={WARNING} stroke="white" strokeWidth={1} />;
+  return <circle cx={cx} cy={cy} r={3.5} fill="white" stroke={PURPLE} strokeWidth={2} />;
+}
+
+function ProfitBar({ x, y, width, height, value, payload }: {
+  x?: number; y?: number; width?: number; height?: number; value?: number; payload?: ChartPoint;
+}) {
+  if (x === undefined || y === undefined || width === undefined || height === undefined || !payload || payload.profit === null) return null;
+  const color = payload.suspicious ? WARNING : (value ?? 0) < 0 ? NEGATIVE : POSITIVE;
+  const actualY = Math.min(y, y + height);
+  return <rect x={x} y={height === 0 ? actualY - 1 : actualY} width={width} height={Math.max(2, Math.abs(height))} fill={color} rx={2} />;
+}
+
+const grid = <CartesianGrid vertical={false} stroke="#e8e7ee" strokeDasharray="3 4" />;
+const xAxis = <XAxis dataKey="year" tickFormatter={value => String(value).slice(2).replace("-", "–")}
+  tick={{ fill: AXIS, fontSize: 11 }} tickLine={false} axisLine={{ stroke: "#dedde6" }}
+  minTickGap={5} interval="preserveStartEnd" tickMargin={9} />;
+const yAxis = <YAxis width={54} tick={{ fill: AXIS, fontSize: 11 }} tickLine={false}
+  axisLine={false} tickMargin={7} tickFormatter={formatNumber} domain={[(min: number) => Math.min(0, min), (max: number) => Math.max(0, max) || 1]} />;
+const chartMargin = { top: 12, right: 15, bottom: 3, left: 0 };
+const tooltip = <Tooltip<number, string> content={ChartTooltip} cursor={{ stroke: "#b3a5c2", fill: "#eee7f560" }} />;
+
+export function FinancialPerformance({ years }: { years: AnnualPoint[] }) {
+  const [page, setPage] = useState(Math.max(0, Math.ceil(years.length / PAGE_SIZE) - 1));
+  const visible = years.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);
+  const points: ChartPoint[] = visible.map(point => ({
+    ...point,
+    revenueLakh: point.revenue === null ? null : point.revenue / LAKH,
+    profitLakh: point.profit === null ? null : point.profit / LAKH,
+  }));
+  const missing = visible.filter(point => point.availability === "Missing");
+  const withheld = visible.filter(point => point.availability === "Withdrawn");
+  const labelYears = (items: AnnualPoint[]) => items.map(item => formatFY(item.year)).join(", ");
+
+  return <section id="financials" aria-labelledby="financial-heading" className="dashboard-section">
+    <SectionHeading id="financial-heading" title="Financial performance">Revenue and profit from effective annual accounts.</SectionHeading>
+    {visible.length ? <>
+      <div className="chart-grid">
+        <figure className="surface chart" aria-labelledby="revenue-chart-title">
+          <figcaption><h3 id="revenue-chart-title">Revenue trend</h3><span>₹ lakh</span></figcaption>
+          <div className="chart-plot">
+            <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 360, height: 230 }}>
+              <LineChart data={points} margin={chartMargin} accessibilityLayer>
+                {grid}{xAxis}{yAxis}{tooltip}
+                <Line name="Revenue" dataKey="revenueLakh" type="linear" stroke={PURPLE} strokeWidth={2.5} connectNulls={false} dot={<RevenueDot />} isAnimationActive={false} />
+              </LineChart>
+            </ResponsiveContainer>
+          </div>
+          <div className="chart-key"><span><i className="legend-dot purple-dot" />Revenue</span>
+            {visible.some(point => point.suspicious) && <span><i className="legend-dot flagged-dot" />Flagged figure</span>}</div>
+        </figure>
+        <figure className="surface chart" aria-labelledby="profit-chart-title">
+          <figcaption><h3 id="profit-chart-title">Profit and loss</h3><span>₹ lakh</span></figcaption>
+          <div className="chart-plot">
+            <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 360, height: 230 }}>
+              <BarChart data={points} margin={chartMargin} accessibilityLayer>
+                {grid}{xAxis}{yAxis}{tooltip}
+                <ReferenceLine y={0} stroke="#7b8291" />
+                <Bar name="Profit / loss" dataKey="profitLakh" maxBarSize={32} shape={<ProfitBar />} isAnimationActive={false} />
+              </BarChart>
+            </ResponsiveContainer>
+          </div>
+          <div className="chart-key"><span><i className="legend-dot profit-dot" />Profit above zero</span>
+            <span><i className="legend-dot loss-dot" />Loss below zero</span>
+            {visible.some(point => point.suspicious) && <span><i className="legend-dot flagged-dot" />Flagged figure</span>}</div>
+        </figure>
+      </div>
+      {(missing.length > 0 || withheld.length > 0) && <p className="financial-note">
+        {missing.length > 0 && <>No accounts in {labelYears(missing)}. </>}
+        {withheld.length > 0 && <>Figures withheld in {labelYears(withheld)} pending verification. </>}
+        Chart gaps indicate unavailable figures.
+      </p>}
+      <Pagination page={page} total={years.length} size={PAGE_SIZE} setPage={setPage} label="financial years" />
+      <details className="surface financial-table">
+        <summary><span>View financial table</span><ChevronDown size={17} aria-hidden="true" /></summary>
+        <div className="table-scroll" tabIndex={0} role="region" aria-label="Financial figures in INR">
+          <table>
+            <caption className="sr-only">Annual financial figures in INR for the displayed financial years</caption>
+            <thead><tr><th scope="col">Financial year</th><th scope="col">Revenue</th><th scope="col">Profit / loss</th><th scope="col">Revenue YoY</th><th scope="col">Source</th></tr></thead>
+            <tbody>{visible.map(point => <tr key={point.year}>
+              <th scope="row">{formatFY(point.year)}</th>
+              <td>{point.revenue === null ? "—" : formatINR(point.revenue)}{point.suspicious && <small>Flagged</small>}</td>
+              <td className={point.profit !== null && point.profit < 0 ? "loss" : undefined}>{point.profit === null ? "—" : formatINR(point.profit)}</td>
+              <td>{point.growth === null ? "—" : formatGrowth(point.growth)}{point.flaggedComparison && <small>Review</small>}</td>
+              <td>{point.filingId ?? (point.availability === "Missing" ? "No accounts" : "Withheld")}</td>
+            </tr>)}</tbody>
+          </table>
+        </div>
+      </details>
+    </> : <div className="surface empty"><ChartNoAxesCombined size={23} /><h3>No annual accounts</h3><p>Financial charts will appear when the dataset includes account filings.</p></div>}
+  </section>;
+}
```

`components/filing-history.tsx`

```diff
+"use client";
+
+import { useEffect, useMemo, useRef, useState } from "react";
+import { ArrowUpRight, ChevronDown, FileSearch, Search, X } from "lucide-react";
+import { type Dataset, type Filing, type FilingStatus, type RejectedRecord } from "../lib/filings";
+import { formatDate, formatFY, formatINR, formatNumber } from "../lib/format";
+import { FilingIcon, Pagination, SectionHeading, statusStyle } from "./shared";
+
+type SourceEntry = { record: Filing; rejected?: never } | { record?: never; rejected: RejectedRecord };
+const PAGE_SIZE = 8;
+
+function filingDescription(record: Filing) {
+  const { form, raw, year, status } = record;
+  const parts: string[] = [];
+  if (form === "Incorporation" && Array.isArray(raw.directors) && raw.directors.length) {
+    parts.push(`Directors recorded at incorporation: ${raw.directors.join(", ")}.`);
+  }
+  if (form === "Accounts" && record.revenue !== undefined && record.profit !== undefined) {
+    parts.push(`Revenue ${formatINR(record.revenue)} · ${record.profit < 0 ? "Loss" : "Profit"} ${formatINR(Math.abs(record.profit))}.`);
+    if (status === "Superseded") parts.push("Superseded by revised accounts.");
+  }
+  if (form === "Share allotment") {
+    if (typeof raw.shares === "number") parts.push(`${formatNumber(raw.shares)} shares allotted.`);
+    if (typeof raw.raised_inr === "number") parts.push(`${formatINR(raw.raised_inr)} raised.`);
+  }
+  if (form === "Director joined" || form === "Director left") {
+    if (typeof raw.name === "string") parts.push(`${raw.name} ${form === "Director joined" ? "joined" : "left"} as a director.`);
+  }
+  if (form === "Loan registered" || form === "Loan repaid") {
+    const source = [typeof raw.lender === "string" ? raw.lender : null, typeof raw.amount_inr === "number" ? formatINR(raw.amount_inr) : null].filter(Boolean);
+    if (source.length) parts.push(source.join(" · ") + ".");
+    parts.push(form === "Loan repaid" ? "Repayment reported in the filing." : "Registration reported in the filing.");
+  }
+  if (form === "Annual return" && typeof raw.shareholders === "number") {
+    parts.push(`${formatNumber(raw.shareholders)} ${raw.shareholders === 1 ? "shareholder" : "shareholders"} reported.`);
+  }
+  return parts.join(" ") || (year ? `Filing for ${formatFY(year)}.` : "See the source record for details.");
+}
+
+function typeLabel(entry: SourceEntry): string {
+  if (entry.record) return entry.record.form;
+  const raw = entry.rejected.raw;
+  return raw && typeof raw === "object" && "form" in raw && typeof raw.form === "string" && raw.form.trim()
+    ? raw.form.trim() : "Unclassified";
+}
+
+function FilingDetails({ entry, close }: { entry: SourceEntry; close: () => void }) {
+  const dialog = useRef<HTMLDialogElement>(null);
+  useEffect(() => {
+    dialog.current?.showModal();
+  }, []);
+  const { record, rejected } = entry;
+  return <dialog ref={dialog} className="source-dialog" aria-labelledby="source-title" onClose={close}>
+    <header>
+      <div>
+        <p className="source-kicker">{record?.id ?? rejected?.id}</p>
+        <h2 id="source-title">{typeLabel(entry)}</h2>
+      </div>
+      <button className="icon-button" type="button" aria-label="Close record details" onClick={() => dialog.current?.close()}><X size={20} /></button>
+    </header>
+    {rejected && <p className="source-error">{rejected.reason}</p>}
+    <div className="source-content">
+      <h3>Original record</h3>
+      <pre tabIndex={0}>{JSON.stringify(record?.raw ?? rejected?.raw, null, 2)}</pre>
+      {record && <>
+        <h3>Normalized fields</h3>
+        <pre tabIndex={0}>{JSON.stringify({
+          id: record.id, form: record.form, filed: record.date, financial_year: record.year, status: record.status,
+          ...(record.revenue !== undefined ? { revenue_inr: record.revenue, profit_inr: record.profit } : {}),
+          ...Object.fromEntries(Object.entries(record.raw).filter(([key]) => key.endsWith("_inr"))),
+        }, null, 2)}</pre>
+      </>}
+    </div>
+  </dialog>;
+}
+
+export function FilingHistory({ data }: { data: Dataset }) {
+  const [entry, setEntry] = useState<SourceEntry | null>(null);
+  return <>
+    <Timeline events={data.events} open={record => setEntry({ record })} />
+    <FilingExplorer data={data} open={setEntry} />
+    {entry && <FilingDetails entry={entry} close={() => setEntry(null)} />}
+  </>;
+}
+
+export function Timeline({ events, open }: { events: Filing[]; open: (record: Filing) => void }) {
+  const [type, setType] = useState("");
+  const [page, setPage] = useState(0);
+  const types = useMemo(() => [...new Set(events.map(event => event.form))].sort(), [events]);
+  const filtered = useMemo(() => [...events].reverse().filter(event => !type || event.form === type), [events, type]);
+  const visible = filtered.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);
+
+  return <section id="journey" className="dashboard-section" aria-labelledby="journey-heading">
+    <div className="section-toolbar">
+      <SectionHeading id="journey-heading" title="Company journey">Key events and filing milestones, most recent first.</SectionHeading>
+      {events.length > 0 && <SelectType types={types} type={type} label="Filter journey by filing type" change={value => { setType(value); setPage(0); }} />}
+    </div>
+    {visible.length ? <div className="surface timeline">
+      {visible.map((record, index) => {
+        const year = record.date.slice(0, 4);
+        const newYear = index === 0 || year !== visible[index - 1].date.slice(0, 4);
+        return <div key={record.index} className="timeline-row">
+          {newYear && <h3 className="timeline-year">{year}</h3>}
+          <div className="timeline-event">
+            <div className="event-icon"><FilingIcon form={record.form} /></div>
+            <div className="event-text">
+              <h4>{record.status === "Revised" ? "Revised accounts" : record.form}</h4>
+              <p>{filingDescription(record)}</p>
+              <span className="event-meta"><time dateTime={record.date}>Filed {formatDate(record.date)}</time>{record.year && <> · {formatFY(record.year)}</>}</span>
+            </div>
+            <button className="record-link" type="button" aria-label={`View filing ${record.id}`} onClick={() => open(record)}>{record.id}<ArrowUpRight size={13} aria-hidden="true" /></button>
+          </div>
+        </div>;
+      })}
+      <Pagination page={page} total={filtered.length} size={PAGE_SIZE} setPage={setPage} label="journey" />
+    </div> : <div className="surface empty"><h3>No filing events</h3><p>Recorded events will appear here when available.</p></div>}
+  </section>;
+}
+
+function SelectType({ type, types, label, change }: { type: string; types: string[]; label: string; change: (value: string) => void }) {
+  return <label className="select-wrap">
+    <span className="sr-only">{label}</span>
+    <select value={type} onChange={event => change(event.target.value)}>
+      <option value="">All filing types</option>
+      {types.map(value => <option key={value} value={value}>{value}</option>)}
+    </select>
+    <ChevronDown size={16} aria-hidden="true" />
+  </label>;
+}
+
+function FilingExplorer({ data, open }: { data: Dataset; open: (entry: SourceEntry) => void }) {
+  const [search, setSearch] = useState("");
+  const [type, setType] = useState("");
+  const [page, setPage] = useState(0);
+  const entries = useMemo<SourceEntry[]>(() => [
+    ...[...data.records].reverse().map(record => ({ record })),
+    ...data.rejected.map(rejected => ({ rejected })),
+  ], [data]);
+  const types = useMemo(() => [...new Set(entries.map(typeLabel))].sort(), [entries]);
+  const filtered = useMemo(() => {
+    const query = search.trim().toLowerCase();
+    return entries.filter(entry => {
+      const { record, rejected } = entry;
+      const form = typeLabel(entry);
+      if (type && form !== type) return false;
+      return !query || [form, record?.id ?? rejected?.id, record?.date, record && formatDate(record.date), record?.year,
+        record?.year && formatFY(record.year), record?.originalDate, record?.status ?? "Quarantined"]
+        .some(value => value && value.toLowerCase().includes(query));
+    });
+  }, [entries, search, type]);
+  const visible = filtered.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);
+
+  return <section id="filings" className="dashboard-section" aria-labelledby="filings-heading">
+    <SectionHeading id="filings-heading" title="Filing explorer">Search the source records and inspect how each filing was handled.</SectionHeading>
+    <div className="surface explorer">
+      <div className="explorer-toolbar">
+        <label className="search-wrap"><Search size={17} aria-hidden="true" /><span className="sr-only">Search filings</span>
+          <input type="search" placeholder="Search ID, date, year or type" value={search} onChange={event => { setSearch(event.target.value); setPage(0); }} />
+        </label>
+        <SelectType types={types} type={type} label="Filter explorer by filing type" change={value => { setType(value); setPage(0); }} />
+      </div>
+      {visible.length ? <div tabIndex={0} role="region" aria-label="Filing records" className="table-scroll">
+        <table>
+          <caption className="sr-only">Filing source records</caption>
+          <thead><tr><th scope="col">Filing ID</th><th scope="col">Filing type</th><th scope="col">Filed on</th><th scope="col">Financial year</th><th scope="col">Record status</th></tr></thead>
+          <tbody>{visible.map(entry => {
+            const { record, rejected } = entry;
+            const id = record?.id ?? rejected?.id;
+            const status: FilingStatus = record?.status ?? "Quarantined";
+            return <tr key={record?.index ?? rejected?.index}>
+              <th scope="row"><button className="record-link" type="button" onClick={() => open(entry)} aria-label={`View ${id}, ${status}`}>{id}<ArrowUpRight size={13} aria-hidden="true" /></button></th>
+              <td>{typeLabel(entry)}</td>
+              <td>{record ? <time dateTime={record.date}>{formatDate(record.date)}</time> : "—"}</td>
+              <td>{record?.year ? formatFY(record.year) : "—"}</td>
+              <td><span className={`badge ${statusStyle[status]}`}>{status}</span></td>
+            </tr>;
+          })}</tbody>
+        </table>
+      </div> : <div className="empty" role="status"><FileSearch size={22} /><h3>{entries.length ? "No matching filings" : "No filings in this dataset"}</h3>
+        <p>{entries.length ? "Try a different search or filing type." : "Load a dataset with filing records to browse them here."}</p>
+      </div>}
+      <Pagination page={page} total={filtered.length} size={PAGE_SIZE} setPage={setPage} label="filings" />
+    </div>
+  </section>;
+}
```

`components/filing-history.tsx`

```diff
@@ -2,3 +2,3 @@
 
-import { useEffect, useMemo, useRef, useState } from "react";
+import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
 import { ArrowUpRight, ChevronDown, FileSearch, Search, X } from "lucide-react";
@@ -76,3 +76,3 @@
 
-export function FilingHistory({ data }: { data: Dataset }) {
+export function FilingHistory({ data, children }: { data: Dataset; children: ReactNode }) {
   const [entry, setEntry] = useState<SourceEntry | null>(null);
@@ -80,2 +80,3 @@
     <Timeline events={data.events} open={record => setEntry({ record })} />
+    {children}
     <FilingExplorer data={data} open={setEntry} />
```

`components/dashboard.tsx`

```diff
+"use client";
+
+import { useRef, useState, type ChangeEvent } from "react";
+import { Activity, AlertCircle, Building2, FileText, Layers3, RotateCcw, ShieldCheck, Timeline, Upload } from "lucide-react";
+import source from "../data/filings.json";
+import { MAX_FILE_BYTES } from "../lib/filings";
+import { processDataset } from "../lib/pipeline";
+import { FilingHistory } from "./filing-history";
+import { FinancialPerformance } from "./financial-performance";
+import { Overview } from "./overview";
+import { DataQuality } from "./quality";
+
+const sample = processDataset(source);
+if (!sample.ok) throw new Error(sample.error);
+const sampleData = sample.data;
+
+const links = [
+  { id: "overview", label: "Overview", icon: Building2 },
+  { id: "financials", label: "Financial performance", icon: Activity },
+  { id: "journey", label: "Company journey", icon: Timeline },
+  { id: "quality", label: "Data quality", icon: ShieldCheck },
+  { id: "filings", label: "Filing explorer", icon: FileText },
+];
+
+export function Dashboard() {
+  const [active, setActive] = useState("overview");
+  const [view, setView] = useState({ data: sampleData, sample: true, version: 0 });
+  const [message, setMessage] = useState("");
+  const [loading, setLoading] = useState(false);
+  const [error, setError] = useState("");
+  const input = useRef<HTMLInputElement>(null);
+
+  async function upload(event: ChangeEvent<HTMLInputElement>) {
+    const file = event.target.files?.[0];
+    event.target.value = "";
+    if (!file) return;
+    setError("");
+    setMessage("");
+    if (file.size > MAX_FILE_BYTES) {
+      setError("This file exceeds 5 MB. Choose a smaller JSON file.");
+      return;
+    }
+    setLoading(true);
+    try {
+      const contents = (await file.text()).replace(/^\uFEFF/, "");
+      if (!contents.trim()) {
+        setError("The file is empty. Choose a JSON file containing company and filing data.");
+        return;
+      }
+      let raw: unknown;
+      try { raw = JSON.parse(contents); }
+      catch {
+        setError("This file contains invalid JSON. Check its syntax and try again.");
+        return;
+      }
+      const result = processDataset(raw);
+      if (!result.ok) {
+        setError(result.error);
+        return;
+      }
+      setView(previous => ({ data: result.data, sample: false, version: previous.version + 1 }));
+      setMessage(`Loaded ${result.data.rawCount} filing rows from ${file.name}.`);
+    } catch {
+      setError("This file could not be processed. Check its format and try again.");
+    } finally {
+      setLoading(false);
+    }
+  }
+
+  function reset() {
+    setView(previous => ({ data: sampleData, sample: true, version: previous.version + 1 }));
+    setError("");
+    setMessage("Sample dataset restored.");
+  }
+
+  return <div className="shell">
+    <a className="skip-link" href="#main">Skip to dashboard</a>
+    <aside className="sidebar">
+      <a className="brand" href="#overview" onClick={() => setActive("overview")}><span><Layers3 size={21} aria-hidden="true" /></span>FileSure</a>
+      <nav aria-label="Dashboard sections" className="navigation">
+        {links.map(({ id, label, icon: Icon }) => <a key={id} href={`#${id}`} onClick={() => setActive(id)} aria-current={active === id ? "location" : undefined}>
+          <Icon size={17} aria-hidden="true" /><span>{label}</span>
+        </a>)}
+      </nav>
+      <p className="sidebar-note">Assessment prototype</p>
+    </aside>
+    <div className="workspace">
+      <header className="topbar">
+        <div className="topbar-label"><span>A Company’s Story</span><span className="dataset-label"><i />{view.sample ? "Sample dataset" : "Local dataset"}</span></div>
+        <div className="dataset-actions">
+          {!view.sample && <button type="button" className="button reset-button" onClick={reset} disabled={loading}><RotateCcw size={16} aria-hidden="true" /> <span>Reset sample</span></button>}
+          <button type="button" className="button upload-button" onClick={() => input.current?.click()} disabled={loading} title="Choose a local JSON file, up to 5 MB.">
+            <Upload size={16} aria-hidden="true" /> <span>{loading ? "Reading…" : "Upload JSON"}</span>
+          </button>
+          <input ref={input} type="file" accept=".json,application/json" onChange={upload} hidden aria-label="Choose a local JSON file" />
+        </div>
+      </header>
+      <main id="main" className="main" tabIndex={-1}>
+        {error && <div className="upload-error" role="alert"><AlertCircle size={18} aria-hidden="true" /><p>{error} The previous dataset is still displayed.</p></div>}
+        <div className="sr-only" role="status">{message}</div>
+        <Overview data={view.data} sample={view.sample} />
+        <FinancialPerformance key={`financials-${view.version}`} years={view.data.years} />
+        <FilingHistory key={`filings-${view.version}`} data={view.data}><DataQuality issues={view.data.issues} /></FilingHistory>
+        <footer className="footer"><span>FileSure assessment prototype</span><span>Uploaded files are processed on this device.</span></footer>
+      </main>
+    </div>
+  </div>;
+}
```

`components/quality.tsx`

```diff
+"use client";
+
+import { useMemo, useState } from "react";
+import { AlertTriangle, CalendarX2, CheckCircle2, Info } from "lucide-react";
+import type { Issue } from "../lib/filings";
+import { Pagination, SectionHeading } from "./shared";
+
+const PAGE_SIZE = 6;
+
+export function DataQuality({ issues }: { issues: Issue[] }) {
+  const [notes, setNotes] = useState(false);
+  const [page, setPage] = useState(0);
+  const { reviews, processed } = useMemo(() => ({
+    reviews: issues.filter(issue => issue.level !== "Processed"),
+    processed: issues.filter(issue => issue.level === "Processed"),
+  }), [issues]);
+  const selected = notes ? processed : reviews;
+  const visible = selected.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);
+
+  return <section id="quality" className="dashboard-section" aria-labelledby="quality-heading">
+    <SectionHeading id="quality-heading" title="Data quality">See what needs verification and what was resolved during processing.</SectionHeading>
+    <div className="surface quality">
+      <div className="quality-controls" role="group" aria-label="Data quality view">
+        <button type="button" aria-pressed={!notes} onClick={() => { setNotes(false); setPage(0); }}>Gaps and warnings <span>{reviews.length}</span></button>
+        <button type="button" aria-pressed={notes} onClick={() => { setNotes(true); setPage(0); }}>Processing notes <span>{processed.length}</span></button>
+      </div>
+      {visible.length ? <ul className="issue-list">
+        {visible.map((issue, index) => {
+          const Icon = issue.level === "Review" ? AlertTriangle : issue.level === "Data gap" ? CalendarX2 : Info;
+          const label = issue.level === "Processed" ? "Resolved" : issue.level === "Review" ? "Needs verification" : "Missing data";
+          return <li key={index} className="issue-item">
+            <span className={`issue-icon ${issue.level === "Processed" ? "purple" : "warning"}`}><Icon size={18} aria-hidden="true" /></span>
+            <div className="issue-body">
+              <div className="issue-title"><h3>{issue.category}</h3><span className={`badge ${issue.level === "Processed" ? "positive" : "warning"}`}>{label}</span></div>
+              {issue.references.length > 0 && <div className="issue-refs">{issue.references.slice(0, 6).join(" · ")}
+                {issue.references.length > 6 && <details><summary>All {issue.references.length} references</summary><p>{issue.references.join(", ")}</p></details>}
+              </div>}
+              <p>{issue.finding}</p><p className="issue-handling">{issue.handling}</p>
+            </div>
+          </li>;
+        })}
+      </ul> : <div className="empty"><CheckCircle2 size={22} /><h3>{notes ? "No processing notes" : "No gaps or warnings detected"}</h3></div>}
+      <Pagination page={page} total={selected.length} size={PAGE_SIZE} setPage={setPage} label="data quality" />
+    </div>
+  </section>;
+}
```

`app/globals.css`

```diff
+@import "tailwindcss";
+
+:root {
+  color-scheme: light;
+  --background: #f7f8fb;
+  --surface: #fff;
+  --text: #172033;
+  --secondary: #536078;
+  --muted: #59657c;
+  --border: #e1e4ec;
+  --purple: #78428d;
+  --purple-light: #f2eaf7;
+  --positive: #17624f;
+  --negative: #aa3451;
+  --warning: #85490c;
+}
+
+* { box-sizing: border-box; }
+body { margin: 0; background: var(--background); color: var(--text); font: 14px/1.55 system-ui, -apple-system, "Segoe UI", sans-serif; }
+a { color: inherit; }
+button, select { cursor: pointer; }
+button:disabled { cursor: default; opacity: .48; }
+:focus-visible { outline: 2px solid #814397; outline-offset: 3px; }
+section[id] { scroll-margin-top: 18px; }
+h1, h2, h3, h4, p, figure { margin: 0; }
+.sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0; }
+.skip-link { position: fixed; left: 12px; top: 10px; z-index: 10; padding: 10px 14px; background: white; transform: translateY(-130%); }
+.skip-link:focus { transform: none; }
+.shell { display: grid; grid-template-columns: 224px minmax(0, 1fr); min-height: 100vh; }
+.workspace { min-width: 0; }
+.sidebar { position: sticky; top: 0; align-self: start; height: 100dvh; background: #fff; border-right: 1px solid var(--border); display: flex; flex-direction: column; padding: 23px 15px; }
+.brand { display: flex; align-items: center; gap: 11px; width: fit-content; margin-left: 9px; font-size: 19px; font-weight: 750; letter-spacing: -.035em; text-decoration: none; }
+.brand > span { display: grid; place-items: center; width: 36px; height: 36px; border-radius: 10px; background: #814696; color: white; }
+.navigation { display: grid; gap: 5px; margin-top: 40px; }
+.navigation a { display: flex; align-items: center; gap: 10px; min-height: 42px; padding: 8px 11px; border-radius: 8px; color: var(--secondary); font-size: 13px; font-weight: 600; text-decoration: none; white-space: nowrap; }
+.navigation a svg { flex-shrink: 0; }
+.navigation a:hover, .navigation a[aria-current="location"] { color: #6c347f; background: var(--purple-light); }
+.sidebar-note { margin: auto 10px 0; padding-top: 16px; border-top: 1px solid var(--border); font-size: 12px; color: var(--muted); }
+.topbar { min-height: 69px; border-bottom: 1px solid var(--border); background: var(--surface); padding: 10px clamp(20px, 3vw, 46px); display: flex; align-items: center; justify-content: space-between; gap: 12px; }
+.topbar-label, .dataset-actions { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
+.topbar-label > span:first-child { font-size: 14px; font-weight: 700; white-space: nowrap; }
+.dataset-label { display: inline-flex; align-items: center; gap: 6px; background: #f0edf5; color: #624277; border-radius: 100px; padding: 3px 8px; font-size: 11px; font-weight: 650; white-space: nowrap; }
+.dataset-label i { height: 6px; width: 6px; background: #8651a0; border-radius: 50%; }
+.button, .icon-button { display: inline-flex; align-items: center; justify-content: center; gap: 7px; min-height: 40px; padding: 7px 11px; border: 1px solid #d9cbe2; border-radius: 8px; font-weight: 650; font-size: 13px; background: #fff; color: var(--purple); white-space: nowrap; }
+.button:hover:not(:disabled), .icon-button:hover:not(:disabled) { background: var(--purple-light); }
+.icon-button { width: 40px; padding: 0; }
+.reset-button { border-color: var(--border); color: var(--secondary); }
+.main { max-width: 1480px; margin: 0 auto; padding: 32px clamp(20px, 3vw, 46px) 0; }
+.main:focus { outline: 0; }
+.company-heading { display: flex; align-items: flex-start; gap: 15px; margin-bottom: 22px; }
+.company-icon { width: 58px; height: 58px; display: grid; place-items: center; flex-shrink: 0; background: var(--purple-light); color: var(--purple); border: 1px solid #e9dcee; border-radius: 13px; }
+.company-title { min-width: 0; flex: 1; }
+h1 { font-size: clamp(24px, 2.65vw, 40px); line-height: 1.12; font-weight: 750; letter-spacing: -.045em; overflow-wrap: anywhere; }
+.company-meta { display: flex; flex-wrap: wrap; align-items: center; column-gap: 16px; row-gap: 4px; margin-top: 8px; color: var(--secondary); font-size: 12px; }
+.company-meta span { display: inline-flex; gap: 6px; align-items: center; }
+.period { display: flex; flex-direction: column; gap: 1px; padding: 7px 12px; background: #fff; border: 1px solid var(--border); border-radius: 9px; white-space: nowrap; }
+.period span { color: var(--secondary); font-size: 11px; }
+.period strong { color: var(--purple); font-size: 14px; }
+.surface { border: 1px solid var(--border); background: var(--surface); border-radius: 12px; min-width: 0; }
+.kpi-grid, .chart-grid { display: grid; gap: 14px; grid-template-columns: repeat(4, minmax(0, 1fr)); }
+.kpi { padding: 14px 16px; border-top: 2px solid #dcc7e6; }
+.kpi-label { display: flex; align-items: center; gap: 8px; color: var(--secondary); font-weight: 620; font-size: 12px; }
+.kpi-label svg { color: var(--purple); flex-shrink: 0; }
+.kpi strong { display: block; margin-top: 7px; font-size: clamp(21px, 2.2vw, 33px); letter-spacing: -.045em; line-height: 1.2; font-variant-numeric: tabular-nums; overflow-wrap: anywhere; }
+.kpi-caption { color: var(--muted); font-size: 11px; margin-top: 6px; }
+.kpi-caption > span { display: inline-flex; align-items: center; gap: 4px; }
+.kpi-caption .growth-review { color: var(--warning); }
+.loss { color: var(--negative); }
+.dataset-note { font-size: 12px; color: var(--muted); margin: 8px 0 0; overflow-wrap: anywhere; }
+.story { display: grid; grid-template-columns: 32px minmax(0, 1fr); align-items: start; gap: 12px; padding: 15px 17px; border: 1px solid #e3d5eb; border-left: 3px solid #9a65ab; border-radius: 10px; margin-top: 17px; background: #f6f0f8; }
+.story-icon { display: grid; place-items: center; color: var(--purple); height: 32px; width: 32px; border-radius: 8px; background: #ebe1f2; }
+.story h2 { font-weight: 730; font-size: 16px; margin-bottom: 3px; }
+.story p { color: #443b53; font-size: 13px; }
+.story .story-context { margin-top: 6px; }
+.story a { color: #6c347f; font-weight: 700; text-decoration: underline; text-underline-offset: 2px; white-space: nowrap; }
+.dashboard-section { margin-top: 29px; }
+.section-heading { margin-bottom: 12px; }
+.section-heading h2 { font-size: 22px; line-height: 1.25; letter-spacing: -.032em; font-weight: 740; }
+.section-heading p { margin-top: 4px; color: var(--secondary); font-size: 13px; }
+.section-toolbar { display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; }
+.chart-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
+.chart { padding: 12px 13px 10px; }
+.chart figcaption { display: flex; justify-content: space-between; align-items: center; gap: 5px; padding: 0 5px; }
+.chart h3 { font-weight: 720; font-size: 15px; }
+.chart figcaption > span { font-size: 11px; color: var(--secondary); white-space: nowrap; }
+.chart-plot { width: 100%; height: 211px; }
+.chart-key { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 14px; min-height: 24px; padding: 0 5px; color: var(--secondary); font-size: 11px; }
+.chart-key span { display: inline-flex; align-items: center; gap: 6px; }
+.legend-dot { width: 8px; height: 8px; border-radius: 50%; display: inline-block; }
+.purple-dot { background: #8651a0; }
+.flagged-dot { background: #975515; transform: rotate(45deg); border-radius: 1px; }
+.profit-dot { background: #267a65; border-radius: 2px; }
+.loss-dot { background: #b84a64; border-radius: 2px; }
+.chart-tooltip { padding: 8px 11px; border: 1px solid var(--border); border-radius: 7px; background: white; color: var(--text); font-size: 12px; display: grid; gap: 2px; box-shadow: 0 3px 8px #22223816; max-width: 225px; }
+.financial-note { margin-top: 8px; color: var(--secondary); font-size: 12px; }
+.financial-table { margin-top: 9px; }
+.financial-table summary { display: flex; justify-content: space-between; align-items: center; gap: 8px; min-height: 44px; padding: 8px 14px; color: var(--purple); font-weight: 650; cursor: pointer; list-style: none; }
+.financial-table summary::-webkit-details-marker { display: none; }
+.financial-table[open] summary svg { transform: rotate(180deg); }
+.table-scroll { overflow-x: auto; }
+table { width: 100%; border-collapse: collapse; font-variant-numeric: tabular-nums; font-size: 13px; text-align: left; }
+thead { background: #f7f7fa; color: var(--secondary); }
+th, td { border-block-start: 1px solid var(--border); padding: 10px 14px; }
+th { font-weight: 650; }
+td small { display: block; color: var(--warning); font-size: 11px; }
+td time, .financial-table td, .financial-table th { white-space: nowrap; }
+.explorer td { max-width: 220px; overflow-wrap: anywhere; }
+.explorer-toolbar { display: flex; justify-content: space-between; gap: 10px; padding: 12px; }
+.search-wrap, .select-wrap { min-width: 0; position: relative; display: flex; align-items: center; color: var(--secondary); }
+.search-wrap { flex: 0 1 330px; }
+.search-wrap svg, .select-wrap svg { position: absolute; pointer-events: none; }
+.search-wrap svg { left: 10px; }
+.select-wrap svg { right: 10px; }
+.search-wrap input, .select-wrap select { min-height: 42px; width: 100%; background: #fff; border: 1px solid var(--border); border-radius: 7px; font: inherit; font-size: 13px; color: var(--text); }
+.search-wrap input { padding: 7px 9px 7px 34px; }
+.select-wrap { max-width: min(245px, 100%); }
+.select-wrap select { appearance: none; padding: 7px 29px 7px 10px; text-overflow: ellipsis; }
+.pagination { display: flex; justify-content: space-between; align-items: center; padding: 8px 12px; color: var(--secondary); font-size: 12px; border-top: 1px solid var(--border); }
+#financials > .pagination { border-top: 0; padding-inline: 0; }
+.pagination > div { display: flex; gap: 6px; }
+.badge { display: inline-block; border-radius: 5px; padding: 2px 7px; font-size: 11px; font-weight: 700; white-space: nowrap; }
+.neutral { color: #4c586d; background: #eef0f4; }
+.positive { color: var(--positive); background: #e5f3ed; }
+.purple { color: var(--purple); background: var(--purple-light); }
+.warning { color: var(--warning); background: #fff1de; }
+.timeline { padding: 0 14px; }
+.timeline-row { position: relative; }
+.timeline-year { font-size: 14px; font-weight: 750; color: var(--purple); padding: 11px 0 4px; }
+.timeline-event { display: grid; grid-template-columns: 33px minmax(0, 1fr) auto; align-items: start; gap: 10px; border-bottom: 1px solid var(--border); padding: 9px 0; }
+.timeline-row:has(+ .pagination) .timeline-event, .timeline-row:last-child .timeline-event { border-bottom: 0; }
+.event-icon { color: var(--purple); background: var(--purple-light); width: 32px; height: 32px; border-radius: 8px; display: grid; place-items: center; }
+.event-text, .issue-body { min-width: 0; overflow-wrap: anywhere; }
+.event-text h4 { font-size: 14px; font-weight: 700; }
+.event-text p { color: var(--secondary); font-size: 13px; }
+.event-meta { color: var(--muted); font-size: 11px; }
+.record-link { min-height: 37px; display: inline-flex; gap: 5px; justify-content: flex-start; align-items: center; color: var(--purple); font-size: 12px; font-weight: 720; text-align: start; overflow-wrap: anywhere; }
+.record-link:hover { text-decoration: underline; }
+.record-link svg { flex-shrink: 0; }
+.timeline .record-link { max-width: 160px; }
+.quality-controls { display: flex; flex-wrap: wrap; gap: 6px; padding: 9px 12px; border-bottom: 1px solid var(--border); }
+.quality-controls button { display: inline-flex; align-items: center; gap: 6px; padding: 7px 9px; min-height: 40px; border-radius: 7px; font-size: 13px; font-weight: 650; color: var(--secondary); }
+.quality-controls button[aria-pressed="true"] { color: var(--purple); background: var(--purple-light); }
+.quality-controls button span { font-size: 11px; border-radius: 13px; background: #fff; padding: 0 6px; }
+.issue-list { list-style: none; margin: 0; padding: 0 14px; }
+.issue-item { display: grid; grid-template-columns: 34px minmax(0, 1fr); gap: 10px; padding: 12px 0; }
+.issue-item + .issue-item { border-top: 1px solid var(--border); }
+.issue-icon { display: grid; place-items: center; height: 33px; width: 33px; border-radius: 8px; }
+.issue-title { display: flex; flex-wrap: wrap; align-items: center; gap: 5px 9px; }
+.issue-title h3 { font-size: 14px; font-weight: 720; }
+.issue-refs { color: var(--purple); font-size: 11px; font-weight: 650; margin-top: 3px; }
+.issue-refs details { display: inline-block; margin-left: 6px; }
+.issue-refs summary { cursor: pointer; }
+.issue-body > p { margin-top: 3px; color: var(--secondary); font-size: 13px; }
+.issue-body .issue-handling { color: var(--text); }
+.empty { text-align: center; padding: 23px 14px; color: var(--secondary); }
+.empty svg { color: var(--purple); margin: 0 auto 4px; }
+.empty h3 { color: var(--text); font-weight: 710; }
+.empty p { font-size: 13px; }
+.upload-error, .source-error { display: flex; align-items: flex-start; gap: 8px; padding: 10px 13px; border: 1px solid #ebcdb0; border-radius: 7px; background: #fff6e9; color: #79410b; margin-bottom: 14px; }
+.upload-error svg { flex-shrink: 0; margin-top: 2px; }
+.source-dialog { width: min(600px, calc(100% - 28px)); max-height: 88dvh; margin: auto; padding: 0; border: 1px solid var(--border); border-radius: 12px; color: var(--text); }
+.source-dialog::backdrop { background: #17142485; }
+.source-dialog header { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; padding: 15px; border-bottom: 1px solid var(--border); position: sticky; top: 0; background: white; overflow-wrap: anywhere; }
+.source-dialog header h2 { font-size: 20px; font-weight: 750; }
+.source-dialog header button { flex-shrink: 0; }
+.source-kicker { color: var(--purple); font-weight: 700; font-size: 12px; }
+.source-content { padding: 0 15px 15px; }
+.source-content h3 { margin-top: 13px; font-weight: 700; }
+.source-dialog pre { overflow: auto; max-height: 300px; padding: 9px; margin: 4px 0 0; background: #f5f4f8; border-radius: 6px; font-size: 12px; }
+.source-dialog .source-error { margin: 12px 15px 0; overflow-wrap: anywhere; }
+.footer { margin-top: 25px; padding: 15px 0; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 5px 12px; border-top: 1px solid var(--border); color: var(--muted); font-size: 12px; }
+
+@media (max-width: 1050px) {
+  .shell { grid-template-columns: 190px minmax(0, 1fr); }
+  .sidebar { padding-inline: 10px; }
+  .navigation a { gap: 7px; padding-inline: 8px; font-size: 12px; }
+  .kpi { padding-inline: 12px; }
+}
+@media (max-width: 900px) {
+  .shell { display: block; }
+  .sidebar { position: static; height: auto; border: 0; border-bottom: 1px solid var(--border); padding: 11px 18px 6px; }
+  .brand { margin-left: 0; }
+  .brand > span { width: 32px; height: 32px; }
+  .navigation { display: flex; flex-wrap: wrap; gap: 3px; margin-top: 6px; }
+  .navigation a { min-height: 36px; }
+  .sidebar-note { display: none; }
+  .topbar { min-height: 58px; }
+}
+@media (max-width: 630px) {
+  .main { padding: 21px 14px 0; }
+  .sidebar { padding-inline: 14px; }
+  .navigation a { gap: 5px; min-height: 39px; }
+  .navigation a svg { width: 14px; height: 14px; }
+  .topbar { padding: 8px 14px; align-items: flex-start; flex-wrap: wrap; gap: 6px 9px; }
+  .topbar-label { min-height: 40px; gap: 5px 8px; }
+  .dataset-actions { gap: 6px; }
+  .company-heading { flex-wrap: wrap; margin-bottom: 14px; gap: 9px 11px; }
+  .company-icon { width: 45px; height: 45px; border-radius: 9px; }
+  .company-icon svg { width: 23px; }
+  .company-title { flex-basis: calc(100% - 56px); }
+  .period { margin-left: 56px; flex-direction: row; align-items: center; gap: 7px; padding: 4px 8px; }
+  .period strong { font-size: 12px; }
+  .company-meta { gap: 3px; }
+  .company-meta span { flex-basis: 100%; }
+  .kpi-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
+  .kpi { padding: 10px; }
+  .chart-grid { grid-template-columns: minmax(0, 1fr); gap: 10px; }
+  .story { grid-template-columns: 24px minmax(0, 1fr); padding: 11px 10px; gap: 7px; }
+  .story-icon { width: 24px; height: 24px; }
+  .story-icon svg { width: 15px; }
+  .story a { white-space: normal; }
+  .section-toolbar { flex-wrap: wrap; margin-bottom: 8px; }
+  .section-toolbar .section-heading { margin-bottom: 0; }
+  .explorer-toolbar { flex-direction: column; align-items: stretch; }
+  .explorer-toolbar .search-wrap { flex-basis: auto; }
+  .timeline .record-link { max-width: 64px; }
+  .timeline-event { gap: 7px; }
+  .button, .pagination .icon-button { min-height: 44px; }
+  .pagination .icon-button { width: 44px; }
+  .chart-plot { height: 200px; }
+}
+@media (prefers-reduced-motion: reduce) {
+  *, *::before, *::after { scroll-behavior: auto !important; }
+}
```

`components/dashboard.tsx`

```diff
@@ -3,3 +3,3 @@
 import { useRef, useState, type ChangeEvent } from "react";
-import { Activity, AlertCircle, Building2, FileText, Layers3, RotateCcw, ShieldCheck, Timeline, Upload } from "lucide-react";
+import { Activity, AlertCircle, Building2, FileText, Layers3, ListTree, RotateCcw, ShieldCheck, Upload } from "lucide-react";
 import source from "../data/filings.json";
@@ -19,3 +19,3 @@
   { id: "financials", label: "Financial performance", icon: Activity },
-  { id: "journey", label: "Company journey", icon: Timeline },
+  { id: "journey", label: "Company journey", icon: ListTree },
   { id: "quality", label: "Data quality", icon: ShieldCheck },
```

`components/financial-performance.tsx`

```diff
@@ -6,3 +6,3 @@
   Bar, BarChart, CartesianGrid, Line, LineChart, ReferenceLine, ResponsiveContainer,
-  Tooltip, XAxis, YAxis, type TooltipContentProps,
+  Tooltip, XAxis, YAxis,
 } from "recharts";
@@ -22,3 +22,3 @@
 
-function ChartTooltip({ active, payload }: TooltipContentProps<number, string>) {
+function ChartTooltip({ active, payload }: { active?: boolean; payload?: readonly { payload?: unknown }[] }) {
   const point = payload?.[0]?.payload as ChartPoint | undefined;
@@ -55,3 +55,3 @@
 const chartMargin = { top: 12, right: 15, bottom: 3, left: 0 };
-const tooltip = <Tooltip<number, string> content={ChartTooltip} cursor={{ stroke: "#b3a5c2", fill: "#eee7f560" }} />;
+const tooltip = <Tooltip content={ChartTooltip} cursor={{ stroke: "#b3a5c2", fill: "#eee7f560" }} />;
```

`components/shared.tsx`

```diff
@@ -9,9 +9,10 @@
 
+const filingIcons = new Map([
+  ["Incorporation", Building2], ["Accounts", BookOpen], ["Share allotment", Coins],
+  ["Loan registered", Landmark], ["Loan repaid", Landmark],
+  ["Director joined", UserRoundPlus], ["Director left", UserRoundMinus],
+]);
+
 export function FilingIcon({ form, size = 17 }: { form: string; size?: number }) {
-  const icons = new Map([
-    ["Incorporation", Building2], ["Accounts", BookOpen], ["Share allotment", Coins],
-    ["Loan registered", Landmark], ["Loan repaid", Landmark],
-    ["Director joined", UserRoundPlus], ["Director left", UserRoundMinus],
-  ]);
-  const Icon = icons.get(form) ?? FileText;
+  const Icon = filingIcons.get(form) ?? FileText;
   return <Icon size={size} aria-hidden="true" />;
```

`postcss.config.mjs`

```diff
@@ -1 +1,2 @@
-export default { plugins: { "@tailwindcss/postcss": {} } };
+const config = { plugins: { "@tailwindcss/postcss": {} } };
+export default config;
```

`components/shared.tsx`

```diff
@@ -9,11 +9,14 @@
 
-const filingIcons = new Map([
-  ["Incorporation", Building2], ["Accounts", BookOpen], ["Share allotment", Coins],
-  ["Loan registered", Landmark], ["Loan repaid", Landmark],
-  ["Director joined", UserRoundPlus], ["Director left", UserRoundMinus],
-]);
-
 export function FilingIcon({ form, size = 17 }: { form: string; size?: number }) {
-  const Icon = filingIcons.get(form) ?? FileText;
-  return <Icon size={size} aria-hidden="true" />;
+  const props = { size, "aria-hidden": true } as const;
+  switch (form) {
+    case "Incorporation": return <Building2 {...props} />;
+    case "Accounts": return <BookOpen {...props} />;
+    case "Share allotment": return <Coins {...props} />;
+    case "Loan registered":
+    case "Loan repaid": return <Landmark {...props} />;
+    case "Director joined": return <UserRoundPlus {...props} />;
+    case "Director left": return <UserRoundMinus {...props} />;
+    default: return <FileText {...props} />;
+  }
 }
```

`app/globals.css`

```diff
@@ -106,3 +106,5 @@
 td time, .financial-table td, .financial-table th { white-space: nowrap; }
-.explorer td { max-width: 220px; overflow-wrap: anywhere; }
+.explorer table { min-width: 570px; }
+.explorer td, .explorer th { max-width: 220px; overflow-wrap: anywhere; }
+.explorer th:first-child { min-width: 90px; }
 .explorer-toolbar { display: flex; justify-content: space-between; gap: 10px; padding: 12px; }
```

`components/financial-performance.tsx`

```diff
@@ -45,3 +45,3 @@
   const actualY = Math.min(y, y + height);
-  return <rect x={x} y={height === 0 ? actualY - 1 : actualY} width={width} height={Math.max(2, Math.abs(height))} fill={color} rx={2} />;
+  return <rect x={x} y={height === 0 ? actualY - 1 : actualY} width={width} height={height === 0 ? 2 : Math.abs(height)} fill={color} rx={2} />;
 }
```

`components/overview.tsx`

```diff
@@ -80,3 +80,3 @@
         {withheld.length > 0 && <>Figures are withheld for {listYears(withheld)}. </>}
-        {unusual.length > 0 && <>The revenue drop and rebound around {listYears(unusual)} warrants verification. </>}
+        {unusual.length > 0 && <>The revenue swings around {listYears(unusual)} warrant verification. </>}
         {loanReview && <>A potential loan date conflict remains unresolved. </>}
```

`app/icon.svg`

```diff
+<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36">
+  <rect width="36" height="36" rx="10" fill="#814696"/>
+  <g fill="none" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
+    <path d="m18 8 10 5-10 5-10-5 10-5Z"/>
+    <path d="m8 18 10 5 10-5m-20 5 10 5 10-5"/>
+  </g>
+</svg>
```

`components/filing-history.tsx`

```diff
@@ -69,3 +69,3 @@
           ...(record.revenue !== undefined ? { revenue_inr: record.revenue, profit_inr: record.profit } : {}),
-          ...Object.fromEntries(Object.entries(record.raw).filter(([key]) => key.endsWith("_inr"))),
+          reported_inr_fields: Object.fromEntries(Object.entries(record.raw).filter(([key]) => key.endsWith("_inr"))),
         }, null, 2)}</pre>
```

`components/overview.tsx`

```diff
@@ -57,3 +57,3 @@
   const allotments = events.filter(event => event.form === "Share allotment");
-  const directors = events.filter(event => event.form.startsWith("Director "));
+  const directors = events.filter(event => event.form === "Director joined" || event.form === "Director left");
   const loanReview = issues.some(issue => issue.category === "Possible loan chronology conflict");
```

`lib/normalize.ts`

```diff
@@ -78,2 +78,7 @@
   const fields = raw as Record<string, unknown>;
+  for (const [key, value] of Object.entries(fields)) {
+    if (key.endsWith("_inr") && (typeof value !== "number" || !Number.isFinite(value) || Math.abs(value) > Number.MAX_SAFE_INTEGER)) {
+      return `${key} must be a valid amount in INR.`;
+    }
+  }
   const filing: Filing = { index, id, form, date, originalDate: filed, year, raw: fields, status: "Recorded" };
```

`README.md`

````diff
+# FileSure | A Company’s Story
+
+An assessment prototype that turns the fictional filings of Tarangini Packaging Private Limited into a one-minute company story. It includes an overview, financial trends and an accessible table, a filing timeline, a data quality report, and a searchable source explorer. The bundled JSON is a byte-for-byte copy of the supplied file.
+
+## Run locally
+
+Use Node.js 22.12 or later and npm.
+
+```sh
+npm ci
+npm run dev
+```
+
+Open [localhost:3000](http://localhost:3000/). To build the static site and optionally serve it locally with Python 3:
+
+```sh
+npm run build
+python -m http.server 4173 --bind 127.0.0.1 --directory out
+```
+
+## Implementation
+
+- **Next.js App Router and strict TypeScript** provide one statically exported route. Tailwind loads the styling and utilities. The interface uses local system fonts, Lucide icons and Recharts.
+- **`lib/normalize.ts`** uses Zod to validate the dataset and individual filings, checks calendar dates explicitly and converts account values to INR. Raw values and the reported units stay available in the explorer.
+- **`lib/pipeline.ts`** is the input boundary for the bundled sample and local uploads. It quarantines invalid rows, matches filing IDs and compares normalized records, then sorts valid filing events by ISO date and filing ID. The timeline presents those events most recent first.
+- **`lib/financials.ts`** selects effective accounts, fills the financial-year index, calculates consecutive-year revenue growth and flags anomalies. The overview and narrative read from the resulting model.
+- Charts, the explorer, the timeline and the quality report paginate longer series or histories. Uploads are read locally and reset on reload. The limits are 5 MB per file and 20,000 filing rows. A failed root validation keeps the current dashboard available.
+
+## Sample audit and policies
+
+| Finding | Handling |
+| --- | --- |
+| `S1081` appears twice in two date formats | Match after date and unit normalization. Retain both raw rows and exclude the duplicate from totals and events. Conflicting IDs are excluded from the timeline and their identifiable account years are withheld. |
+| Rupees, lakhs and crores appear in accounts | Scale to INR using powers of ten. Fields ending in `_inr` already use rupees. Unsupported units and invalid amounts quarantine their rows. |
+| `S1171` revises `S1166` in FY 2021–22 | A latest statement marked `Revised` must have a strictly later filing date than the other statements. Keep earlier filings as superseded. Withhold figures if the revision is ambiguous or a quarantined or conflicting row could affect the year. |
+| FY 2020–21 has no accounts | Use null for revenue and profit, leave chart gaps and skip growth across the gap. Actual reported zero remains zero. |
+| `S1190` names the same lender and amount as the later `S1102` | Flag a possible chronology conflict. The source lacks a unique loan identifier, so both events remain and the relationship is unresolved. |
+| FY 2023–24 revenue drops 98.60% and then rebounds | Keep ₹8.91 lakh in revenue and ₹0.77 lakh in profit as reported. The default rule flags a decline of at least 90% followed by a recovery to at least 10 times the low, across three consecutive years with positive reported revenue. Both comparisons carry the review label. Configure the thresholds in `DEFAULT_ANOMALY_RULE`. |
+
+The sample contains 19 rows and 18 unique IDs, with eight effective account years. The latest and highest reported revenue is ₹11,24,60,000 in FY 2024–25. Profit is ₹1,02,30,000, yielding a 9.10% margin. Growth needs a positive prior-year revenue and figures in consecutive years. Negative profit is a reported loss. The dashboard uses the incorporation filing date as the incorporation milestone because the sample supplies one date field. Annual return coverage depends on the supplied records.
+
+## Verification
+
+```sh
+npm test
+npm run lint
+npm run typecheck
+npm run build
+```
+
+The Vitest suite covers the exact sample figures, strict date parsing, duplicate and revision conflicts, account gaps, zero and negative values, ambiguous loans, configurable anomaly detection, invalid input, generic events and the 20,000-row limit.
+
+To review the assessment locally, open the overview, expand the financial table and confirm the FY 2020–21 gap. Search for `S1081` in the filing explorer and open both results to compare original dates and normalized values. Search for `S1171` and `S1166` to check the revision statuses. Tab through the controls and use Escape to close a source dialog. Use responsive emulation at 320, 375, 768, 1024 and 1440 px to check the dashboard and contained table scrolling.
+
+## Prepare to publish
+
+After review and approval, commit the source, lockfile and original dataset to the approved GitHub repository. Add genuine conversation exports under `ai-chats/` after reviewing what they contain. Import the repository into a Vercel Hobby project, retain the Next.js framework preset and `npm run build`, and use a supported Node.js 22 or 24 version. Leave environment variables and the output directory at their defaults. Verify the sample and local file input on the resulting URL. [Vercel Git deployment guide](https://vercel.com/docs/git) · [Next.js static export guide](https://nextjs.org/docs/app/guides/static-exports)
````

`README.md`

```diff
@@ -52,2 +52,4 @@
 
+Local verification used Node.js 24.14.1. All 27 Vitest tests, ESLint, TypeScript checking and the production build passed. Microsoft Edge was inspected at 320, 375, 768, 1024 and 1440 px. Browser checks covered the missing-year chart gap, contained mobile filing table, duplicate search, keyboard access to source details, invalid JSON recovery, a valid empty filing dataset and reset to the sample.
+
 To review the assessment locally, open the overview, expand the financial table and confirm the FY 2020–21 gap. Search for `S1081` in the filing explorer and open both results to compare original dates and normalized values. Search for `S1171` and `S1166` to check the revision statuses. Tab through the controls and use Escape to close a source dialog. Use responsive emulation at 320, 375, 768, 1024 and 1440 px to check the dashboard and contained table scrolling.
```

`components/dashboard.tsx`

```diff
@@ -94,3 +94,3 @@
           </button>
-          <input ref={input} type="file" accept=".json,application/json" onChange={upload} hidden aria-label="Choose a local JSON file" />
+          <input ref={input} type="file" id="dataset-file" accept=".json,application/json" onChange={upload} hidden aria-label="Choose a local JSON file" />
         </div>
```

`components/filing-history.tsx`

```diff
@@ -2,3 +2,3 @@
 
-import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
+import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
 import { ArrowUpRight, ChevronDown, FileSearch, Search, X } from "lucide-react";
@@ -121,5 +121,6 @@
 function SelectType({ type, types, label, change }: { type: string; types: string[]; label: string; change: (value: string) => void }) {
+  const id = useId();
   return <label className="select-wrap">
     <span className="sr-only">{label}</span>
-    <select value={type} onChange={event => change(event.target.value)}>
+    <select id={id} value={type} onChange={event => change(event.target.value)}>
       <option value="">All filing types</option>
@@ -158,3 +159,3 @@
         <label className="search-wrap"><Search size={17} aria-hidden="true" /><span className="sr-only">Search filings</span>
-          <input type="search" placeholder="Search ID, date, year or type" value={search} onChange={event => { setSearch(event.target.value); setPage(0); }} />
+          <input type="search" id="filing-search" placeholder="Search ID, date, year or type" value={search} onChange={event => { setSearch(event.target.value); setPage(0); }} />
         </label>
```

## Prompt:
all the work are done

## Response:
Yes. The dashboard, data pipeline, tests, and documentation are complete. All 27 tests, linting, TypeScript checks, and the production build passed.

[Open the local preview](http://127.0.0.1:4173/) · [Read the README](<D:/company project/README.md>)

GitHub and Vercel publishing still require your approval. The `ai-chats` folder is ready for your genuine conversation exports.

## Prompt:
all instrution are followed give by the company

## Response:
Based on the FileSure assessment brief you shared, the local implementation is complete. It includes the dashboard, data audit, filing explorer, local JSON input, and documentation. All 27 tests, linting, TypeScript checks, and the production build passed. I also checked the layout in Edge at all five requested widths.

**The submission is still pending.** The public GitHub repository and Vercel deployment require your approval, and `ai-chats` is ready for your genuine conversation exports.

## Prompt:
the company want the ai chat  ?

## Response:
Yes. The assessment brief asks you to include **genuine exports of the AI conversations you used to build the project** in the `ai-chats/` folder. It lists AI-assisted development as an evaluation criterion.

You can include this conversation. Export it as-is, since the brief explicitly rules out fabricated or rewritten transcripts.

## Prompt:
but we cannot connect any apis

## Response:
The dashboard uses no external APIs. It reads the bundled `filings.json` and processes any replacement JSON locally in the browser.

The AI chat is a submission artifact. Save the genuine conversation in `ai-chats/` as a file. That requires no API connection.

## Prompt:
ok  change the over all website layout look like a proffisonal website use the crt colour comination not a commen ai used colour colour make all the page good to view and esay understand the client .

## Response:
I’ll redesign the dashboard around the client’s first read: company context, key figures, and the findings that need attention. I’ll also check the new layout on desktop and mobile.

The new layout uses pine green, warm ivory, and amber for warnings. Exact rupee amounts now sit beneath the headline figures, and the one-minute summary explains the filing caveats beside the charts.

Redesigned the FileSure dashboard with deep pine green, warm ivory, and amber for warnings. The new layout leads with the company profile and exact financial figures, pairs the charts with a plain-English summary, and makes the timeline, data quality report, and filing explorer easier to scan.

I checked the design in Edge at all five requested widths and verified keyboard access to filing details. All 27 tests, linting, TypeScript checks, and the production build passed. JSON files are still processed locally in the browser.

[Open the redesigned dashboard](http://127.0.0.1:4173/)

`components/dashboard.tsx`

```diff
@@ -2,3 +2,3 @@
 
-import { useRef, useState, type ChangeEvent } from "react";
+import { useRef, useState, useSyncExternalStore, type ChangeEvent } from "react";
 import { Activity, AlertCircle, Building2, FileText, Layers3, ListTree, RotateCcw, ShieldCheck, Upload } from "lucide-react";
@@ -9,3 +9,3 @@
 import { FinancialPerformance } from "./financial-performance";
-import { Overview } from "./overview";
+import { CompanyStory, Overview } from "./overview";
 import { DataQuality } from "./quality";
@@ -18,10 +18,20 @@
   { id: "overview", label: "Overview", icon: Building2 },
-  { id: "financials", label: "Financial performance", icon: Activity },
-  { id: "journey", label: "Company journey", icon: ListTree },
+  { id: "financials", label: "Financials", icon: Activity },
+  { id: "journey", label: "Timeline", icon: ListTree },
   { id: "quality", label: "Data quality", icon: ShieldCheck },
-  { id: "filings", label: "Filing explorer", icon: FileText },
+  { id: "filings", label: "Filings", icon: FileText },
 ];
 
+function subscribeToHash(listener: () => void) {
+  window.addEventListener("hashchange", listener);
+  return () => window.removeEventListener("hashchange", listener);
+}
+
+function currentSection() {
+  const id = window.location.hash.slice(1);
+  return links.some(link => link.id === id) ? id : "overview";
+}
+
 export function Dashboard() {
-  const [active, setActive] = useState("overview");
+  const active = useSyncExternalStore(subscribeToHash, currentSection, () => "overview");
   const [view, setView] = useState({ data: sampleData, sample: true, version: 0 });
@@ -77,14 +87,8 @@
     <a className="skip-link" href="#main">Skip to dashboard</a>
-    <aside className="sidebar">
-      <a className="brand" href="#overview" onClick={() => setActive("overview")}><span><Layers3 size={21} aria-hidden="true" /></span>FileSure</a>
-      <nav aria-label="Dashboard sections" className="navigation">
-        {links.map(({ id, label, icon: Icon }) => <a key={id} href={`#${id}`} onClick={() => setActive(id)} aria-current={active === id ? "location" : undefined}>
-          <Icon size={17} aria-hidden="true" /><span>{label}</span>
-        </a>)}
-      </nav>
-      <p className="sidebar-note">Assessment prototype</p>
-    </aside>
-    <div className="workspace">
-      <header className="topbar">
-        <div className="topbar-label"><span>A Company’s Story</span><span className="dataset-label"><i />{view.sample ? "Sample dataset" : "Local dataset"}</span></div>
+    <header className="site-header">
+      <div className="frame topbar">
+        <div className="topbar-label">
+          <a className="brand" href="#overview"><span><Layers3 size={19} aria-hidden="true" /></span>FileSure</a>
+          <span className="product-label">Company intelligence</span>
+        </div>
         <div className="dataset-actions">
@@ -96,4 +100,15 @@
         </div>
-      </header>
-      <main id="main" className="main" tabIndex={-1}>
+      </div>
+      <div className="section-bar">
+        <div className="frame section-bar-inner">
+          <nav aria-label="Dashboard sections" className="navigation">
+            {links.map(({ id, label, icon: Icon }) => <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}>
+              <Icon size={16} aria-hidden="true" /><span>{label}</span>
+            </a>)}
+          </nav>
+          <span className="dataset-label"><i aria-hidden="true" />{view.sample ? "Sample dataset" : "Local dataset"}</span>
+        </div>
+      </div>
+    </header>
+      <main id="main" className="frame main" tabIndex={-1}>
         {error && <div className="upload-error" role="alert"><AlertCircle size={18} aria-hidden="true" /><p>{error} The previous dataset is still displayed.</p></div>}
@@ -101,3 +116,6 @@
         <Overview data={view.data} sample={view.sample} />
-        <FinancialPerformance key={`financials-${view.version}`} years={view.data.years} />
+        <div className="analysis-grid">
+          <CompanyStory data={view.data} />
+          <FinancialPerformance key={`financials-${view.version}`} years={view.data.years} />
+        </div>
         <FilingHistory key={`filings-${view.version}`} data={view.data}><DataQuality issues={view.data.issues} /></FilingHistory>
@@ -105,3 +123,2 @@
       </main>
-    </div>
   </div>;
```

`components/filing-history.tsx`

```diff
@@ -79,4 +79,6 @@
   return <>
-    <Timeline events={data.events} open={record => setEntry({ record })} />
-    {children}
+    <div className="records-grid">
+      <Timeline events={data.events} open={record => setEntry({ record })} />
+      {children}
+    </div>
     <FilingExplorer data={data} open={setEntry} />
```

`components/overview.tsx`

```diff
-import { ArrowDownRight, ArrowUpRight, Building2, CalendarDays, FileStack, IndianRupee, Percent, Sparkles, Wallet } from "lucide-react";
-import type { Dataset } from "../lib/filings";
-import { formatAmount, formatDate, formatFY, formatGrowth, formatINR, formatNumber, formatPercent } from "../lib/format";
-
-export function Overview({ data, sample }: { data: Dataset; sample: boolean }) {
-  const { latest, margin, incorporated, highest } = data;
-  const range = data.firstDate && data.lastDate ? `${formatDate(data.firstDate)} – ${formatDate(data.lastDate)}` : null;
-  const growth = latest?.growth ?? null;
-  const GrowthIcon = growth !== null && growth < 0 ? ArrowDownRight : ArrowUpRight;
-  const cards = [
-    { label: "Annual revenue", amount: latest?.revenue, icon: IndianRupee, value: latest?.revenue != null ? formatAmount(latest.revenue) : "—" },
-    { label: "Net profit / loss", amount: latest?.profit, icon: Wallet, value: latest?.profit != null ? formatAmount(latest.profit) : "—" },
-    { label: "Profit margin", amount: null, icon: Percent, value: margin !== null ? formatPercent(margin) : "—" },
-    { label: "Unique filing IDs", amount: null, icon: FileStack, value: formatNumber(data.uniqueCount) },
-  ];
-
-  return <section id="overview" aria-labelledby="company-name">
-    <div className="company-heading">
-      <span className="company-icon"><Building2 size={29} aria-hidden="true" /></span>
-      <div className="company-title">
-        <h1 id="company-name">{data.company}</h1>
-        <div className="company-meta">
-          {incorporated && <span><CalendarDays size={15} aria-hidden="true" /> Incorporated {formatDate(incorporated.date)}</span>}
-          {range && <span>Filings {range}</span>}
-        </div>
-      </div>
-      {latest && <div className="period"><span>Latest financial year</span><strong>{formatFY(latest.year)}</strong></div>}
-    </div>
-    <div className="kpi-grid">
-      {cards.map(({ label, amount, value, icon: Icon }, index) => <div className="kpi surface" key={label}>
-        <div className="kpi-label"><Icon size={16} aria-hidden="true" />{label}</div>
-        <strong className={amount != null && amount < 0 ? "loss" : undefined} title={amount != null ? formatINR(amount) : undefined}>{value}</strong>
-        <div className="kpi-caption">
-          {index === 0 && growth !== null && <span className={latest?.flaggedComparison ? "growth-review" : undefined}>
-            <GrowthIcon size={14} aria-hidden="true" /> {formatGrowth(growth)} YoY{latest?.flaggedComparison ? " · Review" : ""}
-          </span>}
-          {index === 0 && growth === null && (latest ? "No comparable prior year" : "No reported figures")}
-          {index === 1 && (latest ? formatFY(latest.year) : "No reported figures")}
-          {index === 2 && "Profit ÷ revenue"}
-          {index === 3 && `${formatNumber(data.rawCount)} source rows`}
-        </div>
-      </div>)}
-    </div>
-    {sample && <p className="dataset-note">The sample company and all financial figures are fictional.</p>}
-    {!sample && data.note && <p className="dataset-note">{data.note}</p>}
-    <CompanyStory data={data} highest={highest} />
-  </section>;
-}
-
-function CompanyStory({ data, highest }: { data: Dataset; highest: Dataset["highest"] }) {
-  const { incorporated, latest, years, events, issues } = data;
-  const losses = years.filter(year => year.profit !== null && year.profit < 0);
-  const gaps = years.filter(year => year.availability === "Missing");
-  const withheld = years.filter(year => year.availability === "Withdrawn");
-  const unusual = years.filter(year => year.suspicious);
-  const first = years.find(year => year.revenue !== null);
-  const allotments = events.filter(event => event.form === "Share allotment");
-  const directors = events.filter(event => event.form === "Director joined" || event.form === "Director left");
-  const loanReview = issues.some(issue => issue.category === "Possible loan chronology conflict");
-  const listYears = (items: typeof years) => items.length <= 3
-    ? items.map(item => formatFY(item.year)).join(", ")
-    : `${items.length} years between ${formatFY(items[0].year)} and ${formatFY(items.at(-1)!.year)}`;
-
-  return <article className="story" aria-labelledby="story-title">
-    <span className="story-icon"><Sparkles size={18} aria-hidden="true" /></span>
-    <div>
-      <h2 id="story-title">The story in 60 seconds</h2>
-      <p>
-        {incorporated && <>Incorporated on {formatDate(incorporated.date)}. </>}
-        {allotments.length === 1 && <>The filings record a share allotment on {formatDate(allotments[0].date)}. </>}
-        {allotments.length > 1 && <>The filings record {allotments.length} share allotments. </>}
-        {directors.length > 0 && <>Director changes appear in the filing history. </>}
-        {latest && latest.revenue !== null && latest.profit !== null
-          ? <>In {formatFY(latest.year)}, the company reported {formatAmount(latest.revenue)} in revenue{highest === latest && first !== latest ? ", its highest reported annual revenue," : ""} and a {latest.profit < 0 ? "loss" : "profit"} of {formatAmount(Math.abs(latest.profit))}. </>
-          : <>The available filings provide no usable annual accounts. </>}
-        {losses.length > 0 && <>The accounts record {losses.length === 1 ? "a loss" : "losses"} in {listYears(losses)}.</>}
-      </p>
-      {(gaps.length > 0 || unusual.length > 0 || loanReview || withheld.length > 0) && <p className="story-context">
-        {gaps.length > 0 && <>Accounts are missing for {listYears(gaps)}. </>}
-        {withheld.length > 0 && <>Figures are withheld for {listYears(withheld)}. </>}
-        {unusual.length > 0 && <>The revenue swings around {listYears(unusual)} warrant verification. </>}
-        {loanReview && <>A potential loan date conflict remains unresolved. </>}
-        <a href="#quality">Review data quality</a>
-      </p>}
-    </div>
-  </article>;
-}
```

`components/overview.tsx`

```diff
+import { ArrowDownRight, ArrowRight, ArrowUpRight, CircleAlert, FileText } from "lucide-react";
+import type { Dataset } from "../lib/filings";
+import { formatAmount, formatDate, formatFY, formatGrowth, formatINR, formatNumber, formatPercent } from "../lib/format";
+
+export function Overview({ data, sample }: { data: Dataset; sample: boolean }) {
+  const { latest, margin, incorporated } = data;
+  const range = data.firstDate && data.lastDate ? `${formatDate(data.firstDate)} – ${formatDate(data.lastDate)}` : null;
+  const growth = latest?.growth ?? null;
+  const GrowthIcon = growth !== null && growth < 0 ? ArrowDownRight : ArrowUpRight;
+
+  return <section id="overview" aria-labelledby="company-name">
+    <div className="company-heading">
+      <div className="company-title">
+        <div className="profile-label"><FileText size={14} aria-hidden="true" /> Company profile</div>
+        <h1 id="company-name">{data.company}</h1>
+        {sample && <p className="dataset-note">Fictional company and financial figures</p>}
+        {!sample && data.note && <p className="dataset-note">{data.note}</p>}
+      </div>
+      {(latest || incorporated || range) && <dl className="company-meta">
+        {latest && <div><dt>Latest financial year</dt><dd>{formatFY(latest.year)}</dd></div>}
+        {incorporated && <div><dt>Incorporated</dt><dd>{formatDate(incorporated.date)}</dd></div>}
+        {range && <div><dt>Filing history</dt><dd>{range}</dd></div>}
+      </dl>}
+    </div>
+    <dl className="kpi-grid" aria-label="Company figures at a glance">
+      <div className="kpi kpi-primary">
+        <dt className="kpi-label">Annual revenue</dt>
+        <dd className="kpi-value">{latest?.revenue != null ? formatAmount(latest.revenue) : "—"}</dd>
+        <dd className="kpi-caption">
+          {latest?.revenue != null ? formatINR(latest.revenue) : "No reported figures"}
+          {growth !== null && (latest?.flaggedComparison
+            ? <a className="growth-review" href="#quality"><CircleAlert size={14} aria-hidden="true" /> Growth comparison flagged</a>
+            : <span><GrowthIcon size={14} aria-hidden="true" /> {formatGrowth(growth)} year over year</span>)}
+        </dd>
+      </div>
+      <div className="kpi">
+        <dt className="kpi-label">{latest?.profit != null && latest.profit < 0 ? "Annual net loss" : "Annual net profit"}</dt>
+        <dd className={`kpi-value${latest?.profit != null && latest.profit < 0 ? " loss" : ""}`}>{latest?.profit != null ? formatAmount(latest.profit) : "—"}</dd>
+        <dd className="kpi-caption">{latest?.profit != null ? formatINR(latest.profit) : "No reported figures"}</dd>
+      </div>
+      <div className="kpi">
+        <dt className="kpi-label">Profit margin</dt>
+        <dd className="kpi-value">{margin !== null ? formatPercent(margin) : "—"}</dd>
+        <dd className="kpi-caption">{margin !== null ? "Profit ÷ revenue" : "Unavailable"}</dd>
+      </div>
+      <div className="kpi">
+        <dt className="kpi-label">Unique filing IDs</dt>
+        <dd className="kpi-value">{formatNumber(data.uniqueCount)}</dd>
+        <dd className="kpi-caption">{formatNumber(data.rawCount)} records in the source</dd>
+      </div>
+    </dl>
+  </section>;
+}
+
+export function CompanyStory({ data }: { data: Dataset }) {
+  const { incorporated, latest, highest, years, events, issues } = data;
+  const losses = years.filter(year => year.profit !== null && year.profit < 0);
+  const gaps = years.filter(year => year.availability === "Missing");
+  const withheld = years.filter(year => year.availability === "Withdrawn");
+  const unusual = years.filter(year => year.suspicious);
+  const first = years.find(year => year.revenue !== null);
+  const allotments = events.filter(event => event.form === "Share allotment");
+  const directors = events.some(event => event.form === "Director joined" || event.form === "Director left");
+  const loanReview = issues.some(issue => issue.category === "Possible loan chronology conflict");
+  const needsReview = issues.some(issue => issue.level !== "Processed");
+
+  function listYears(items: typeof years) {
+    if (items.length > 3) return `${items.length} years between ${formatFY(items[0].year)} and ${formatFY(items.at(-1)!.year)}`;
+    return new Intl.ListFormat("en-IN", { style: "long" }).format(items.map(item => formatFY(item.year)));
+  }
+
+  return <aside className="story surface" aria-labelledby="story-title">
+    <header><h2 id="story-title">The story in 60 seconds</h2><p>From the available filings</p></header>
+    <div className="story-body">
+      <div className="story-entry">
+        <h3>Financial picture</h3>
+        <p>
+          {latest && latest.revenue !== null && latest.profit !== null
+            ? <>In {formatFY(latest.year)}, the company reported {formatAmount(latest.revenue)} in revenue{highest === latest && first !== latest ? ", its highest on record," : ""} and a {latest.profit < 0 ? "loss" : "profit"} of {formatAmount(Math.abs(latest.profit))}. </>
+            : <>The filings provide no usable annual accounts. </>}
+          {losses.length > 0 && <>{losses.length === 1 ? "A loss was" : "Losses were"} also reported in {listYears(losses)}.</>}
+        </p>
+      </div>
+      {(incorporated || allotments.length > 0 || directors) && <div className="story-entry">
+        <h3>Company milestones</h3>
+        <p>
+          {incorporated && <>Incorporated on {formatDate(incorporated.date)}. </>}
+          {allotments.length === 1 && <>A share allotment was filed on {formatDate(allotments[0].date)}. </>}
+          {allotments.length > 1 && <>The filings record {allotments.length} share allotments. </>}
+          {directors && <>Director changes appear in the timeline.</>}
+        </p>
+      </div>}
+      {needsReview && <div className="story-entry story-review">
+        <h3><CircleAlert size={15} aria-hidden="true" /> Read with care</h3>
+        <p>
+          {gaps.length > 0 && <>Accounts are missing for {listYears(gaps)}. </>}
+          {withheld.length > 0 && <>Figures are withheld for {listYears(withheld)}. </>}
+          {unusual.length > 0 && <>The revenue swing around {listYears(unusual)} needs verification. </>}
+          {loanReview && <>A possible loan date conflict remains open.</>}
+          {!gaps.length && !withheld.length && !unusual.length && !loanReview && <>Some filings need verification before use.</>}
+        </p>
+        <a href="#quality">Review data quality <ArrowRight size={15} aria-hidden="true" /></a>
+      </div>}
+    </div>
+  </aside>;
+}
```

`app/globals.css`

```diff
-@import "tailwindcss";
-
-:root {
-  color-scheme: light;
-  --background: #f7f8fb;
-  --surface: #fff;
-  --text: #172033;
-  --secondary: #536078;
-  --muted: #59657c;
-  --border: #e1e4ec;
-  --purple: #78428d;
-  --purple-light: #f2eaf7;
-  --positive: #17624f;
-  --negative: #aa3451;
-  --warning: #85490c;
-}
-
-* { box-sizing: border-box; }
-body { margin: 0; background: var(--background); color: var(--text); font: 14px/1.55 system-ui, -apple-system, "Segoe UI", sans-serif; }
-a { color: inherit; }
-button, select { cursor: pointer; }
-button:disabled { cursor: default; opacity: .48; }
-:focus-visible { outline: 2px solid #814397; outline-offset: 3px; }
-section[id] { scroll-margin-top: 18px; }
-h1, h2, h3, h4, p, figure { margin: 0; }
-.sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0; }
-.skip-link { position: fixed; left: 12px; top: 10px; z-index: 10; padding: 10px 14px; background: white; transform: translateY(-130%); }
-.skip-link:focus { transform: none; }
-.shell { display: grid; grid-template-columns: 224px minmax(0, 1fr); min-height: 100vh; }
-.workspace { min-width: 0; }
-.sidebar { position: sticky; top: 0; align-self: start; height: 100dvh; background: #fff; border-right: 1px solid var(--border); display: flex; flex-direction: column; padding: 23px 15px; }
-.brand { display: flex; align-items: center; gap: 11px; width: fit-content; margin-left: 9px; font-size: 19px; font-weight: 750; letter-spacing: -.035em; text-decoration: none; }
-.brand > span { display: grid; place-items: center; width: 36px; height: 36px; border-radius: 10px; background: #814696; color: white; }
-.navigation { display: grid; gap: 5px; margin-top: 40px; }
-.navigation a { display: flex; align-items: center; gap: 10px; min-height: 42px; padding: 8px 11px; border-radius: 8px; color: var(--secondary); font-size: 13px; font-weight: 600; text-decoration: none; white-space: nowrap; }
-.navigation a svg { flex-shrink: 0; }
-.navigation a:hover, .navigation a[aria-current="location"] { color: #6c347f; background: var(--purple-light); }
-.sidebar-note { margin: auto 10px 0; padding-top: 16px; border-top: 1px solid var(--border); font-size: 12px; color: var(--muted); }
-.topbar { min-height: 69px; border-bottom: 1px solid var(--border); background: var(--surface); padding: 10px clamp(20px, 3vw, 46px); display: flex; align-items: center; justify-content: space-between; gap: 12px; }
-.topbar-label, .dataset-actions { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
-.topbar-label > span:first-child { font-size: 14px; font-weight: 700; white-space: nowrap; }
-.dataset-label { display: inline-flex; align-items: center; gap: 6px; background: #f0edf5; color: #624277; border-radius: 100px; padding: 3px 8px; font-size: 11px; font-weight: 650; white-space: nowrap; }
-.dataset-label i { height: 6px; width: 6px; background: #8651a0; border-radius: 50%; }
-.button, .icon-button { display: inline-flex; align-items: center; justify-content: center; gap: 7px; min-height: 40px; padding: 7px 11px; border: 1px solid #d9cbe2; border-radius: 8px; font-weight: 650; font-size: 13px; background: #fff; color: var(--purple); white-space: nowrap; }
-.button:hover:not(:disabled), .icon-button:hover:not(:disabled) { background: var(--purple-light); }
-.icon-button { width: 40px; padding: 0; }
-.reset-button { border-color: var(--border); color: var(--secondary); }
-.main { max-width: 1480px; margin: 0 auto; padding: 32px clamp(20px, 3vw, 46px) 0; }
-.main:focus { outline: 0; }
-.company-heading { display: flex; align-items: flex-start; gap: 15px; margin-bottom: 22px; }
-.company-icon { width: 58px; height: 58px; display: grid; place-items: center; flex-shrink: 0; background: var(--purple-light); color: var(--purple); border: 1px solid #e9dcee; border-radius: 13px; }
-.company-title { min-width: 0; flex: 1; }
-h1 { font-size: clamp(24px, 2.65vw, 40px); line-height: 1.12; font-weight: 750; letter-spacing: -.045em; overflow-wrap: anywhere; }
-.company-meta { display: flex; flex-wrap: wrap; align-items: center; column-gap: 16px; row-gap: 4px; margin-top: 8px; color: var(--secondary); font-size: 12px; }
-.company-meta span { display: inline-flex; gap: 6px; align-items: center; }
-.period { display: flex; flex-direction: column; gap: 1px; padding: 7px 12px; background: #fff; border: 1px solid var(--border); border-radius: 9px; white-space: nowrap; }
-.period span { color: var(--secondary); font-size: 11px; }
-.period strong { color: var(--purple); font-size: 14px; }
-.surface { border: 1px solid var(--border); background: var(--surface); border-radius: 12px; min-width: 0; }
-.kpi-grid, .chart-grid { display: grid; gap: 14px; grid-template-columns: repeat(4, minmax(0, 1fr)); }
-.kpi { padding: 14px 16px; border-top: 2px solid #dcc7e6; }
-.kpi-label { display: flex; align-items: center; gap: 8px; color: var(--secondary); font-weight: 620; font-size: 12px; }
-.kpi-label svg { color: var(--purple); flex-shrink: 0; }
-.kpi strong { display: block; margin-top: 7px; font-size: clamp(21px, 2.2vw, 33px); letter-spacing: -.045em; line-height: 1.2; font-variant-numeric: tabular-nums; overflow-wrap: anywhere; }
-.kpi-caption { color: var(--muted); font-size: 11px; margin-top: 6px; }
-.kpi-caption > span { display: inline-flex; align-items: center; gap: 4px; }
-.kpi-caption .growth-review { color: var(--warning); }
-.loss { color: var(--negative); }
-.dataset-note { font-size: 12px; color: var(--muted); margin: 8px 0 0; overflow-wrap: anywhere; }
-.story { display: grid; grid-template-columns: 32px minmax(0, 1fr); align-items: start; gap: 12px; padding: 15px 17px; border: 1px solid #e3d5eb; border-left: 3px solid #9a65ab; border-radius: 10px; margin-top: 17px; background: #f6f0f8; }
-.story-icon { display: grid; place-items: center; color: var(--purple); height: 32px; width: 32px; border-radius: 8px; background: #ebe1f2; }
-.story h2 { font-weight: 730; font-size: 16px; margin-bottom: 3px; }
-.story p { color: #443b53; font-size: 13px; }
-.story .story-context { margin-top: 6px; }
-.story a { color: #6c347f; font-weight: 700; text-decoration: underline; text-underline-offset: 2px; white-space: nowrap; }
-.dashboard-section { margin-top: 29px; }
-.section-heading { margin-bottom: 12px; }
-.section-heading h2 { font-size: 22px; line-height: 1.25; letter-spacing: -.032em; font-weight: 740; }
-.section-heading p { margin-top: 4px; color: var(--secondary); font-size: 13px; }
-.section-toolbar { display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; }
-.chart-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
-.chart { padding: 12px 13px 10px; }
-.chart figcaption { display: flex; justify-content: space-between; align-items: center; gap: 5px; padding: 0 5px; }
-.chart h3 { font-weight: 720; font-size: 15px; }
-.chart figcaption > span { font-size: 11px; color: var(--secondary); white-space: nowrap; }
-.chart-plot { width: 100%; height: 211px; }
-.chart-key { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 14px; min-height: 24px; padding: 0 5px; color: var(--secondary); font-size: 11px; }
-.chart-key span { display: inline-flex; align-items: center; gap: 6px; }
-.legend-dot { width: 8px; height: 8px; border-radius: 50%; display: inline-block; }
-.purple-dot { background: #8651a0; }
-.flagged-dot { background: #975515; transform: rotate(45deg); border-radius: 1px; }
-.profit-dot { background: #267a65; border-radius: 2px; }
-.loss-dot { background: #b84a64; border-radius: 2px; }
-.chart-tooltip { padding: 8px 11px; border: 1px solid var(--border); border-radius: 7px; background: white; color: var(--text); font-size: 12px; display: grid; gap: 2px; box-shadow: 0 3px 8px #22223816; max-width: 225px; }
-.financial-note { margin-top: 8px; color: var(--secondary); font-size: 12px; }
-.financial-table { margin-top: 9px; }
-.financial-table summary { display: flex; justify-content: space-between; align-items: center; gap: 8px; min-height: 44px; padding: 8px 14px; color: var(--purple); font-weight: 650; cursor: pointer; list-style: none; }
-.financial-table summary::-webkit-details-marker { display: none; }
-.financial-table[open] summary svg { transform: rotate(180deg); }
-.table-scroll { overflow-x: auto; }
-table { width: 100%; border-collapse: collapse; font-variant-numeric: tabular-nums; font-size: 13px; text-align: left; }
-thead { background: #f7f7fa; color: var(--secondary); }
-th, td { border-block-start: 1px solid var(--border); padding: 10px 14px; }
-th { font-weight: 650; }
-td small { display: block; color: var(--warning); font-size: 11px; }
-td time, .financial-table td, .financial-table th { white-space: nowrap; }
-.explorer table { min-width: 570px; }
-.explorer td, .explorer th { max-width: 220px; overflow-wrap: anywhere; }
-.explorer th:first-child { min-width: 90px; }
-.explorer-toolbar { display: flex; justify-content: space-between; gap: 10px; padding: 12px; }
-.search-wrap, .select-wrap { min-width: 0; position: relative; display: flex; align-items: center; color: var(--secondary); }
-.search-wrap { flex: 0 1 330px; }
-.search-wrap svg, .select-wrap svg { position: absolute; pointer-events: none; }
-.search-wrap svg { left: 10px; }
-.select-wrap svg { right: 10px; }
-.search-wrap input, .select-wrap select { min-height: 42px; width: 100%; background: #fff; border: 1px solid var(--border); border-radius: 7px; font: inherit; font-size: 13px; color: var(--text); }
-.search-wrap input { padding: 7px 9px 7px 34px; }
-.select-wrap { max-width: min(245px, 100%); }
-.select-wrap select { appearance: none; padding: 7px 29px 7px 10px; text-overflow: ellipsis; }
-.pagination { display: flex; justify-content: space-between; align-items: center; padding: 8px 12px; color: var(--secondary); font-size: 12px; border-top: 1px solid var(--border); }
-#financials > .pagination { border-top: 0; padding-inline: 0; }
-.pagination > div { display: flex; gap: 6px; }
-.badge { display: inline-block; border-radius: 5px; padding: 2px 7px; font-size: 11px; font-weight: 700; white-space: nowrap; }
-.neutral { color: #4c586d; background: #eef0f4; }
-.positive { color: var(--positive); background: #e5f3ed; }
-.purple { color: var(--purple); background: var(--purple-light); }
-.warning { color: var(--warning); background: #fff1de; }
-.timeline { padding: 0 14px; }
-.timeline-row { position: relative; }
-.timeline-year { font-size: 14px; font-weight: 750; color: var(--purple); padding: 11px 0 4px; }
-.timeline-event { display: grid; grid-template-columns: 33px minmax(0, 1fr) auto; align-items: start; gap: 10px; border-bottom: 1px solid var(--border); padding: 9px 0; }
-.timeline-row:has(+ .pagination) .timeline-event, .timeline-row:last-child .timeline-event { border-bottom: 0; }
-.event-icon { color: var(--purple); background: var(--purple-light); width: 32px; height: 32px; border-radius: 8px; display: grid; place-items: center; }
-.event-text, .issue-body { min-width: 0; overflow-wrap: anywhere; }
-.event-text h4 { font-size: 14px; font-weight: 700; }
-.event-text p { color: var(--secondary); font-size: 13px; }
-.event-meta { color: var(--muted); font-size: 11px; }
-.record-link { min-height: 37px; display: inline-flex; gap: 5px; justify-content: flex-start; align-items: center; color: var(--purple); font-size: 12px; font-weight: 720; text-align: start; overflow-wrap: anywhere; }
-.record-link:hover { text-decoration: underline; }
-.record-link svg { flex-shrink: 0; }
-.timeline .record-link { max-width: 160px; }
-.quality-controls { display: flex; flex-wrap: wrap; gap: 6px; padding: 9px 12px; border-bottom: 1px solid var(--border); }
-.quality-controls button { display: inline-flex; align-items: center; gap: 6px; padding: 7px 9px; min-height: 40px; border-radius: 7px; font-size: 13px; font-weight: 650; color: var(--secondary); }
-.quality-controls button[aria-pressed="true"] { color: var(--purple); background: var(--purple-light); }
-.quality-controls button span { font-size: 11px; border-radius: 13px; background: #fff; padding: 0 6px; }
-.issue-list { list-style: none; margin: 0; padding: 0 14px; }
-.issue-item { display: grid; grid-template-columns: 34px minmax(0, 1fr); gap: 10px; padding: 12px 0; }
-.issue-item + .issue-item { border-top: 1px solid var(--border); }
-.issue-icon { display: grid; place-items: center; height: 33px; width: 33px; border-radius: 8px; }
-.issue-title { display: flex; flex-wrap: wrap; align-items: center; gap: 5px 9px; }
-.issue-title h3 { font-size: 14px; font-weight: 720; }
-.issue-refs { color: var(--purple); font-size: 11px; font-weight: 650; margin-top: 3px; }
-.issue-refs details { display: inline-block; margin-left: 6px; }
-.issue-refs summary { cursor: pointer; }
-.issue-body > p { margin-top: 3px; color: var(--secondary); font-size: 13px; }
-.issue-body .issue-handling { color: var(--text); }
-.empty { text-align: center; padding: 23px 14px; color: var(--secondary); }
-.empty svg { color: var(--purple); margin: 0 auto 4px; }
-.empty h3 { color: var(--text); font-weight: 710; }
-.empty p { font-size: 13px; }
-.upload-error, .source-error { display: flex; align-items: flex-start; gap: 8px; padding: 10px 13px; border: 1px solid #ebcdb0; border-radius: 7px; background: #fff6e9; color: #79410b; margin-bottom: 14px; }
-.upload-error svg { flex-shrink: 0; margin-top: 2px; }
-.source-dialog { width: min(600px, calc(100% - 28px)); max-height: 88dvh; margin: auto; padding: 0; border: 1px solid var(--border); border-radius: 12px; color: var(--text); }
-.source-dialog::backdrop { background: #17142485; }
-.source-dialog header { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; padding: 15px; border-bottom: 1px solid var(--border); position: sticky; top: 0; background: white; overflow-wrap: anywhere; }
-.source-dialog header h2 { font-size: 20px; font-weight: 750; }
-.source-dialog header button { flex-shrink: 0; }
-.source-kicker { color: var(--purple); font-weight: 700; font-size: 12px; }
-.source-content { padding: 0 15px 15px; }
-.source-content h3 { margin-top: 13px; font-weight: 700; }
-.source-dialog pre { overflow: auto; max-height: 300px; padding: 9px; margin: 4px 0 0; background: #f5f4f8; border-radius: 6px; font-size: 12px; }
-.source-dialog .source-error { margin: 12px 15px 0; overflow-wrap: anywhere; }
-.footer { margin-top: 25px; padding: 15px 0; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 5px 12px; border-top: 1px solid var(--border); color: var(--muted); font-size: 12px; }
-
-@media (max-width: 1050px) {
-  .shell { grid-template-columns: 190px minmax(0, 1fr); }
-  .sidebar { padding-inline: 10px; }
-  .navigation a { gap: 7px; padding-inline: 8px; font-size: 12px; }
-  .kpi { padding-inline: 12px; }
-}
-@media (max-width: 900px) {
-  .shell { display: block; }
-  .sidebar { position: static; height: auto; border: 0; border-bottom: 1px solid var(--border); padding: 11px 18px 6px; }
-  .brand { margin-left: 0; }
-  .brand > span { width: 32px; height: 32px; }
-  .navigation { display: flex; flex-wrap: wrap; gap: 3px; margin-top: 6px; }
-  .navigation a { min-height: 36px; }
-  .sidebar-note { display: none; }
-  .topbar { min-height: 58px; }
-}
-@media (max-width: 630px) {
-  .main { padding: 21px 14px 0; }
-  .sidebar { padding-inline: 14px; }
-  .navigation a { gap: 5px; min-height: 39px; }
-  .navigation a svg { width: 14px; height: 14px; }
-  .topbar { padding: 8px 14px; align-items: flex-start; flex-wrap: wrap; gap: 6px 9px; }
-  .topbar-label { min-height: 40px; gap: 5px 8px; }
-  .dataset-actions { gap: 6px; }
-  .company-heading { flex-wrap: wrap; margin-bottom: 14px; gap: 9px 11px; }
-  .company-icon { width: 45px; height: 45px; border-radius: 9px; }
-  .company-icon svg { width: 23px; }
-  .company-title { flex-basis: calc(100% - 56px); }
-  .period { margin-left: 56px; flex-direction: row; align-items: center; gap: 7px; padding: 4px 8px; }
-  .period strong { font-size: 12px; }
-  .company-meta { gap: 3px; }
-  .company-meta span { flex-basis: 100%; }
-  .kpi-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
-  .kpi { padding: 10px; }
-  .chart-grid { grid-template-columns: minmax(0, 1fr); gap: 10px; }
-  .story { grid-template-columns: 24px minmax(0, 1fr); padding: 11px 10px; gap: 7px; }
-  .story-icon { width: 24px; height: 24px; }
-  .story-icon svg { width: 15px; }
-  .story a { white-space: normal; }
-  .section-toolbar { flex-wrap: wrap; margin-bottom: 8px; }
-  .section-toolbar .section-heading { margin-bottom: 0; }
-  .explorer-toolbar { flex-direction: column; align-items: stretch; }
-  .explorer-toolbar .search-wrap { flex-basis: auto; }
-  .timeline .record-link { max-width: 64px; }
-  .timeline-event { gap: 7px; }
-  .button, .pagination .icon-button { min-height: 44px; }
-  .pagination .icon-button { width: 44px; }
-  .chart-plot { height: 200px; }
-}
-@media (prefers-reduced-motion: reduce) {
-  *, *::before, *::after { scroll-behavior: auto !important; }
-}
```

`app/globals.css`

```diff
+@import "tailwindcss";
+
+:root {
+  color-scheme: light;
+  --page: #f5f4ee;
+  --paper: #fffefa;
+  --white: #fff;
+  --ink: #1d302d;
+  --secondary: #4b5d57;
+  --muted: #53635c;
+  --line: #d7ddd3;
+  --pine: #173b34;
+  --pine-deep: #142e29;
+  --accent: #235f50;
+  --accent-wash: #e9f0e8;
+  --gold: #82501b;
+  --gold-wash: #faf0df;
+  --rust: #a04433;
+  --gutter: clamp(16px, 4vw, 58px);
+}
+
+* { box-sizing: border-box; }
+body { margin: 0; background: var(--page); color: var(--ink); font: 14px/1.55 system-ui, -apple-system, "Segoe UI", sans-serif; }
+:where(h1, h2, h3, h4, p, figure, dl, dd) { margin: 0; }
+a { color: inherit; }
+button, select { cursor: pointer; }
+button:disabled { cursor: default; opacity: .46; }
+:focus-visible { outline: 2px solid #317663; outline-offset: 3px; }
+section[id], #main { scroll-margin-top: 124px; }
+.sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0; }
+.skip-link { position: fixed; left: 12px; top: 10px; z-index: 20; padding: 10px 14px; background: var(--white); transform: translateY(-150%); }
+.skip-link:focus { transform: none; }
+.frame { width: 100%; max-width: 1450px; margin-inline: auto; padding-inline: var(--gutter); }
+.shell { min-height: 100vh; }
+.site-header { position: sticky; top: 0; z-index: 5; background: var(--paper); border-bottom: 1px solid var(--line); }
+.topbar { min-height: 62px; padding-block: 9px; display: flex; align-items: center; justify-content: space-between; gap: 12px; }
+.topbar-label, .dataset-actions { display: flex; align-items: center; gap: 11px; }
+.topbar-label { gap: 17px; }
+.brand { display: flex; align-items: center; gap: 9px; font-size: 20px; line-height: 1; font-weight: 750; letter-spacing: -.055em; text-decoration: none; white-space: nowrap; }
+.brand > span { display: grid; place-items: center; width: 32px; height: 32px; border-radius: 6px; background: var(--pine); color: #f7efda; }
+.product-label { padding-left: 15px; border-left: 1px solid var(--line); font-size: 13px; color: var(--secondary); }
+.section-bar { background: #eef0e9; border-top: 1px solid var(--line); }
+.section-bar-inner { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
+.navigation { display: flex; flex-wrap: wrap; gap: 2px clamp(4px, 1.7vw, 26px); }
+.navigation a { display: flex; align-items: center; gap: 7px; min-height: 45px; padding: 8px 8px 6px; border-bottom: 2px solid transparent; color: var(--secondary); font-size: 13px; font-weight: 620; text-decoration: none; white-space: nowrap; }
+.navigation a:hover, .navigation a[aria-current="location"] { color: var(--pine); border-bottom-color: var(--accent); }
+.navigation a[aria-current="location"] { font-weight: 740; }
+.navigation a svg { flex-shrink: 0; }
+.dataset-label { display: inline-flex; align-items: center; gap: 7px; color: var(--secondary); font-size: 12px; font-weight: 650; white-space: nowrap; }
+.dataset-label i { width: 7px; height: 7px; border: 1px solid #7d5b31; border-radius: 50%; background: #d1a66c; flex-shrink: 0; }
+.button, .icon-button { display: inline-flex; align-items: center; justify-content: center; gap: 7px; min-height: 40px; padding: 7px 12px; border: 1px solid var(--line); border-radius: 6px; font-weight: 700; font-size: 13px; background: var(--paper); color: var(--pine); white-space: nowrap; }
+.button:hover:not(:disabled), .icon-button:hover:not(:disabled) { background: var(--accent-wash); }
+.upload-button { background: var(--pine); border-color: var(--pine); color: #fff; }
+.upload-button:hover:not(:disabled) { background: #245245; }
+.icon-button { width: 40px; padding: 0; }
+.main { padding-top: 26px; }
+.main:focus { outline: 0; }
+
+.company-heading {
+  display: grid;
+  grid-template-columns: minmax(0, 1fr) minmax(222px, 25%);
+  align-items: center;
+  gap: clamp(20px, 3.7vw, 54px);
+  background: var(--pine);
+  color: #fffdf4;
+  padding: clamp(21px, 3vw, 37px) clamp(22px, 3.3vw, 46px);
+  border-radius: 8px 8px 0 0;
+}
+.company-title { min-width: 0; }
+.profile-label { display: flex; align-items: center; gap: 7px; color: #f0d6ac; font-size: 12px; font-weight: 700; }
+h1 { max-width: 840px; margin-top: 9px; font-family: Georgia, "Times New Roman", serif; font-size: clamp(29px, 3.9vw, 56px); line-height: 1.05; letter-spacing: -.042em; font-weight: 400; overflow-wrap: anywhere; }
+.dataset-note { color: #d5dfd5; font-size: 13px; margin-top: 10px; overflow-wrap: anywhere; }
+.company-meta { display: grid; gap: 9px; align-self: stretch; align-content: center; padding-left: clamp(16px, 2vw, 28px); border-left: 1px solid #648076; }
+.company-meta dt { color: #c7d6cf; font-size: 11px; }
+.company-meta dd { color: #fcf9ef; font-size: 13px; font-weight: 650; line-height: 1.35; }
+.company-meta > div:first-child dd { font-size: 15px; }
+
+.kpi-grid { display: grid; grid-template-columns: 1.23fr 1.12fr .84fr .91fr; background: var(--paper); border: 1px solid var(--line); border-top: 0; border-radius: 0 0 8px 8px; font-variant-numeric: tabular-nums; }
+.kpi { min-width: 0; padding: 15px clamp(12px, 1.8vw, 25px) 16px; }
+.kpi + .kpi { border-left: 1px solid var(--line); }
+.kpi-primary { background: #edf2e9; border-bottom-left-radius: 7px; }
+.kpi-label { color: var(--secondary); font-size: 13px; font-weight: 660; }
+.kpi-value { margin-top: 4px; font-size: clamp(22px, 2.65vw, 37px); line-height: 1.1; font-weight: 730; letter-spacing: -.045em; overflow-wrap: anywhere; }
+.kpi-caption { color: var(--muted); font-size: 12px; margin-top: 6px; overflow-wrap: anywhere; }
+.kpi-caption > span, .kpi-caption > a { display: flex; gap: 4px; align-items: flex-start; width: fit-content; margin-top: 3px; }
+.kpi-caption svg { flex: none; margin-top: 2px; }
+.kpi-caption .growth-review { color: var(--gold); text-decoration: underline; text-underline-offset: 2px; }
+.loss { color: var(--rust); }
+
+.analysis-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(252px, 27%); grid-template-areas: "charts story"; gap: 20px; margin-top: 26px; align-items: stretch; }
+.analysis-grid #financials { grid-area: charts; margin: 0; }
+.surface { border: 1px solid var(--line); background: var(--paper); border-radius: 8px; min-width: 0; }
+.story { grid-area: story; overflow: hidden; }
+.story header { padding: 14px 17px 13px; background: #e7eee5; border-bottom: 1px solid var(--line); }
+.story h2 { font-family: Georgia, "Times New Roman", serif; font-size: clamp(21px, 2vw, 29px); letter-spacing: -.035em; font-weight: 400; line-height: 1.15; }
+.story header p { margin-top: 3px; color: var(--secondary); font-size: 12px; }
+.story-body { padding: 0 17px; }
+.story-entry { padding-block: 12px; }
+.story-entry + .story-entry { border-top: 1px solid var(--line); }
+.story-entry h3 { font-weight: 740; font-size: 13px; margin-bottom: 4px; }
+.story-entry p { color: var(--secondary); font-size: 13px; line-height: 1.48; }
+.story-review h3 { color: var(--gold); display: flex; align-items: center; gap: 6px; }
+.story a { display: inline-flex; align-items: center; gap: 5px; margin-top: 6px; min-height: 30px; color: var(--accent); font-size: 13px; font-weight: 720; text-decoration: underline; text-underline-offset: 3px; }
+
+.dashboard-section { min-width: 0; margin-top: 30px; }
+.section-heading { margin-bottom: 12px; min-width: 0; }
+.section-heading h2 { font-size: 23px; line-height: 1.22; letter-spacing: -.035em; font-weight: 735; }
+.section-heading p { margin-top: 4px; color: var(--secondary); font-size: 13px; }
+.section-toolbar { display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; }
+.chart-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
+.chart { padding: 12px 11px 10px; background: var(--white); }
+.chart figcaption { display: flex; justify-content: space-between; align-items: center; gap: 5px; padding: 0 5px; }
+.chart h3 { font-weight: 720; font-size: 15px; }
+.chart figcaption > span { font-size: 11px; color: var(--secondary); white-space: nowrap; }
+.chart-plot { width: 100%; height: 200px; }
+.chart-key { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 11px; min-height: 25px; padding: 0 5px; color: var(--secondary); font-size: 11px; }
+.chart-key span { display: inline-flex; align-items: center; gap: 6px; }
+.legend-dot { width: 8px; height: 8px; border-radius: 50%; display: inline-block; }
+.revenue-dot { background: #245e50; }
+.flagged-dot { background: #98601e; transform: rotate(45deg); border-radius: 1px; }
+.profit-dot { background: #3f796a; border-radius: 2px; }
+.loss-dot { background: #a04433; border-radius: 2px; }
+.chart-tooltip { padding: 8px 11px; border: 1px solid var(--line); border-radius: 6px; background: var(--paper); color: var(--ink); font-size: 12px; display: grid; gap: 2px; box-shadow: 0 2px 8px #1d302d22; max-width: 225px; }
+.financial-note { margin-top: 8px; color: var(--secondary); font-size: 12px; }
+.financial-table { margin-top: 8px; }
+.financial-table summary { display: flex; justify-content: space-between; align-items: center; gap: 8px; min-height: 43px; padding: 8px 13px; color: var(--accent); font-weight: 700; cursor: pointer; list-style: none; }
+.financial-table summary::-webkit-details-marker { display: none; }
+.financial-table[open] summary svg { transform: rotate(180deg); }
+
+.records-grid { display: grid; grid-template-columns: minmax(0, 1.22fr) minmax(0, 1fr); gap: 20px; align-items: start; }
+.timeline { padding: 0 14px; }
+.timeline-year { width: fit-content; padding-top: 10px; font-size: 13px; font-weight: 760; color: var(--accent); }
+.timeline-event { display: grid; grid-template-columns: 32px minmax(0, 1fr) auto; align-items: start; gap: 9px; border-bottom: 1px solid var(--line); padding: 9px 0; }
+.timeline-row:has(+ .pagination) .timeline-event, .timeline-row:last-child .timeline-event { border-bottom: 0; }
+.event-icon { width: 32px; height: 32px; border-radius: 6px; display: grid; place-items: center; color: var(--accent); background: var(--accent-wash); }
+.event-text, .issue-body { min-width: 0; overflow-wrap: anywhere; }
+.event-text h4 { font-size: 14px; font-weight: 710; }
+.event-text p { color: var(--secondary); font-size: 13px; }
+.event-meta { color: var(--muted); font-size: 11px; }
+
+.quality-controls { display: flex; flex-wrap: wrap; gap: 4px 8px; padding: 4px 12px 0; border-bottom: 1px solid var(--line); background: #f1f2eb; border-radius: 8px 8px 0 0; }
+.quality-controls button { display: inline-flex; align-items: center; gap: 6px; padding: 6px 5px; min-height: 40px; border-bottom: 2px solid transparent; font-size: 13px; font-weight: 650; color: var(--secondary); }
+.quality-controls button[aria-pressed="true"] { color: var(--pine); border-bottom-color: var(--accent); }
+.quality-controls button span { font-size: 11px; border-radius: 4px; background: var(--white); padding: 0 6px; }
+.issue-list { list-style: none; margin: 0; padding: 0 14px; }
+.issue-item { display: grid; grid-template-columns: 33px minmax(0, 1fr); gap: 9px; padding: 12px 0; }
+.issue-item + .issue-item { border-top: 1px solid var(--line); }
+.issue-icon { display: grid; place-items: center; height: 32px; width: 32px; border-radius: 6px; }
+.issue-title { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 8px; }
+.issue-title h3 { font-size: 14px; font-weight: 730; }
+.issue-refs { color: var(--accent); font-size: 11px; font-weight: 700; margin-top: 3px; }
+.issue-refs details { display: inline-block; margin-left: 6px; }
+.issue-refs summary { cursor: pointer; }
+.issue-body > p { margin-top: 4px; color: var(--secondary); font-size: 13px; }
+.issue-body .issue-handling { color: var(--ink); }
+.badge { display: inline-block; border-radius: 4px; padding: 2px 7px; font-size: 11px; font-weight: 700; white-space: nowrap; }
+.neutral { color: #4d5c55; background: #ebeee9; }
+.positive { color: #24584a; background: #e4efe6; }
+.accent { color: var(--accent); background: var(--accent-wash); }
+.warning { color: var(--gold); background: var(--gold-wash); }
+
+.explorer-toolbar { display: flex; justify-content: space-between; gap: 10px; padding: 13px; }
+.search-wrap, .select-wrap { min-width: 0; position: relative; display: flex; align-items: center; color: var(--secondary); }
+.search-wrap { flex: 0 1 340px; }
+.search-wrap svg, .select-wrap svg { position: absolute; pointer-events: none; }
+.search-wrap svg { left: 10px; }
+.select-wrap svg { right: 10px; }
+.search-wrap input, .select-wrap select { min-height: 42px; width: 100%; background: var(--white); border: 1px solid var(--line); border-radius: 6px; font: inherit; font-size: 13px; color: var(--ink); }
+.search-wrap input { padding: 7px 10px 7px 34px; }
+.select-wrap { max-width: min(235px, 100%); flex-shrink: 0; }
+.select-wrap select { appearance: none; padding: 7px 29px 7px 10px; text-overflow: ellipsis; }
+.table-scroll { overflow-x: auto; }
+table { width: 100%; border-collapse: collapse; font-variant-numeric: tabular-nums; font-size: 13px; text-align: left; }
+thead { background: #edf0e8; color: var(--secondary); }
+th, td { border-block-start: 1px solid var(--line); padding: 8px 13px; }
+th { font-weight: 690; }
+tbody tr:hover { background: #f4f6f0; }
+td small { display: block; color: var(--gold); font-size: 11px; }
+td time, .financial-table td, .financial-table th { white-space: nowrap; }
+.explorer table { min-width: 560px; }
+.explorer td, .explorer th { max-width: 210px; overflow-wrap: anywhere; }
+.explorer th:first-child { min-width: 89px; }
+.record-link { min-height: 36px; display: inline-flex; gap: 5px; align-items: center; color: var(--accent); font-size: 12px; font-weight: 750; font-variant-numeric: tabular-nums; text-align: start; overflow-wrap: anywhere; }
+.record-link:hover { text-decoration: underline; text-underline-offset: 2px; }
+.record-link svg { flex-shrink: 0; }
+.timeline .record-link { max-width: 144px; }
+.pagination { display: flex; justify-content: space-between; align-items: center; padding: 8px 12px; color: var(--secondary); font-size: 12px; border-top: 1px solid var(--line); }
+#financials > .pagination { border-top: 0; padding-inline: 0; }
+.pagination > div { display: flex; gap: 6px; }
+.empty { text-align: center; padding: 23px 14px; color: var(--secondary); }
+.empty svg { color: var(--accent); margin: 0 auto 4px; }
+.empty h3 { color: var(--ink); font-weight: 720; }
+.empty p { font-size: 13px; }
+.upload-error, .source-error { display: flex; align-items: flex-start; gap: 8px; padding: 10px 13px; border: 1px solid #ddc3a1; border-radius: 6px; background: var(--gold-wash); color: var(--gold); margin-bottom: 12px; }
+.upload-error svg { flex-shrink: 0; margin-top: 2px; }
+.source-dialog { width: min(600px, calc(100% - 28px)); max-height: 88dvh; margin: auto; padding: 0; border: 1px solid var(--line); border-radius: 8px; background: var(--paper); color: var(--ink); }
+.source-dialog::backdrop { background: #142e2985; }
+.source-dialog header { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; padding: 15px; border-bottom: 1px solid var(--line); position: sticky; top: 0; background: var(--paper); overflow-wrap: anywhere; }
+.source-dialog header h2 { font-size: 20px; font-weight: 750; }
+.source-dialog header button { flex-shrink: 0; }
+.source-kicker { color: var(--accent); font-weight: 700; font-size: 12px; }
+.source-content { padding: 0 15px 15px; }
+.source-content h3 { margin-top: 13px; font-weight: 700; }
+.source-dialog pre { overflow: auto; max-height: 300px; padding: 9px; margin: 4px 0 0; background: var(--accent-wash); border-radius: 6px; font-size: 12px; }
+.source-dialog .source-error { margin: 12px 15px 0; overflow-wrap: anywhere; }
+.footer { margin-top: 26px; padding-block: 14px; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 5px 12px; border-top: 1px solid var(--line); color: var(--muted); font-size: 12px; }
+
+@media (max-width: 1040px) {
+  .analysis-grid { grid-template-columns: minmax(0, 1fr); grid-template-areas: "story" "charts"; gap: 19px; }
+  .story-body { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 195px), 1fr)); }
+  .story-entry + .story-entry { border-top: 0; border-left: 1px solid var(--line); margin-left: 12px; padding-left: 12px; }
+}
+@media (max-width: 790px) {
+  .records-grid { grid-template-columns: minmax(0, 1fr); gap: 0; }
+  .company-heading { grid-template-columns: minmax(0, 1fr) minmax(170px, 29%); }
+  .section-toolbar { align-items: center; }
+}
+@media (max-width: 620px) {
+  section[id], #main { scroll-margin-top: 12px; }
+  .site-header { position: static; }
+  .main { padding-top: 14px; }
+  .topbar { min-height: 54px; gap: 6px; }
+  .product-label { display: none; }
+  .dataset-actions { gap: 5px; }
+  .dataset-actions .button { padding-inline: 7px; min-height: 42px; }
+  .section-bar-inner { flex-wrap: wrap; gap: 0; padding-bottom: 5px; }
+  .navigation { gap: 0 4px; }
+  .navigation a { min-height: 41px; padding-inline: 5px; font-size: 12px; gap: 4px; }
+  .navigation a svg { width: 14px; height: 14px; }
+  .dataset-label { padding-inline: 5px; font-size: 11px; }
+  .company-heading { grid-template-columns: minmax(0, 1fr); padding: 18px 16px; gap: 12px; }
+  .company-meta { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px 8px; padding: 10px 0 0; border-left: 0; border-top: 1px solid #648076; }
+  .company-meta > div:last-child { grid-column: 1 / -1; }
+  .company-meta > div:first-child dd, .company-meta dd { font-size: 12px; }
+  .kpi-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
+  .kpi { padding: 11px; }
+  .kpi-label, .kpi-caption { font-size: 11px; }
+  .kpi-primary { border-radius: 0; }
+  .kpi + .kpi:nth-child(3) { border-left: 0; }
+  .kpi:nth-child(n + 3) { border-top: 1px solid var(--line); }
+  .story-body { grid-template-columns: minmax(0, 1fr); }
+  .story-entry + .story-entry { margin: 0; padding-left: 0; border-left: 0; border-top: 1px solid var(--line); }
+  .analysis-grid { margin-top: 17px; }
+  .chart-grid { grid-template-columns: minmax(0, 1fr); gap: 8px; }
+  .chart-plot { height: 190px; }
+  .dashboard-section { margin-top: 22px; }
+  .section-heading h2 { font-size: 20px; }
+  .section-toolbar { flex-wrap: wrap; margin-bottom: 8px; }
+  .section-toolbar .section-heading { margin-bottom: 0; }
+  .explorer-toolbar { flex-direction: column; align-items: stretch; }
+  .explorer-toolbar .search-wrap { flex-basis: auto; }
+  .timeline .record-link { max-width: 68px; }
+  .timeline-event { gap: 6px; }
+  .pagination .icon-button { width: 44px; min-height: 44px; }
+}
+@media (max-width: 365px) {
+  .dataset-actions .button { font-size: 11px; }
+  .dataset-actions .button svg { width: 13px; }
+  .brand { font-size: 17px; gap: 5px; }
+  .brand > span { width: 28px; height: 28px; }
+}
+@media (prefers-reduced-motion: reduce) {
+  *, *::before, *::after { scroll-behavior: auto !important; }
+}
```

`app/icon.svg`

```diff
@@ -1,4 +1,4 @@
 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36">
-  <rect width="36" height="36" rx="10" fill="#814696"/>
-  <g fill="none" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
+  <rect width="36" height="36" rx="6" fill="#173b34"/>
+  <g fill="none" stroke="#f7efda" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
     <path d="m18 8 10 5-10 5-10-5 10-5Z"/>
```

`components/financial-performance.tsx`

```diff
@@ -14,7 +14,7 @@
 const LAKH = 100_000;
-const PURPLE = "#8651a0";
-const POSITIVE = "#267a65";
-const NEGATIVE = "#b84a64";
-const WARNING = "#975515";
-const AXIS = "#5c6679";
+const REVENUE = "#245e50";
+const POSITIVE = "#3f796a";
+const NEGATIVE = "#a04433";
+const WARNING = "#98601e";
+const AXIS = "#52645d";
 
@@ -36,3 +36,3 @@
   if (payload.suspicious) return <rect x={cx - 4} y={cy - 4} width={8} height={8} transform={`rotate(45 ${cx} ${cy})`} fill={WARNING} stroke="white" strokeWidth={1} />;
-  return <circle cx={cx} cy={cy} r={3.5} fill="white" stroke={PURPLE} strokeWidth={2} />;
+  return <circle cx={cx} cy={cy} r={3.5} fill="white" stroke={REVENUE} strokeWidth={2} />;
 }
@@ -48,5 +48,5 @@
 
-const grid = <CartesianGrid vertical={false} stroke="#e8e7ee" strokeDasharray="3 4" />;
+const grid = <CartesianGrid vertical={false} stroke="#e0e6dc" strokeDasharray="3 4" />;
 const xAxis = <XAxis dataKey="year" tickFormatter={value => String(value).slice(2).replace("-", "–")}
-  tick={{ fill: AXIS, fontSize: 11 }} tickLine={false} axisLine={{ stroke: "#dedde6" }}
+  tick={{ fill: AXIS, fontSize: 11 }} tickLine={false} axisLine={{ stroke: "#d7ddd3" }}
   minTickGap={5} interval="preserveStartEnd" tickMargin={9} />;
@@ -55,3 +55,3 @@
 const chartMargin = { top: 12, right: 15, bottom: 3, left: 0 };
-const tooltip = <Tooltip content={ChartTooltip} cursor={{ stroke: "#b3a5c2", fill: "#eee7f560" }} />;
+const tooltip = <Tooltip content={ChartTooltip} cursor={{ stroke: "#779085", fill: "#e9f0e880" }} />;
 
@@ -70,3 +70,3 @@
   return <section id="financials" aria-labelledby="financial-heading" className="dashboard-section">
-    <SectionHeading id="financial-heading" title="Financial performance">Revenue and profit from effective annual accounts.</SectionHeading>
+    <SectionHeading id="financial-heading" title="Financial performance">Annual results from the accounts used for each year.</SectionHeading>
     {visible.length ? <>
@@ -79,3 +79,3 @@
                 {grid}{xAxis}{yAxis}{tooltip}
-                <Line name="Revenue" dataKey="revenueLakh" type="linear" stroke={PURPLE} strokeWidth={2.5} connectNulls={false} dot={<RevenueDot />} isAnimationActive={false} />
+                <Line name="Revenue" dataKey="revenueLakh" type="linear" stroke={REVENUE} strokeWidth={2.5} connectNulls={false} dot={<RevenueDot />} isAnimationActive={false} />
               </LineChart>
@@ -83,3 +83,3 @@
           </div>
-          <div className="chart-key"><span><i className="legend-dot purple-dot" />Revenue</span>
+          <div className="chart-key"><span><i className="legend-dot revenue-dot" />Revenue</span>
             {visible.some(point => point.suspicious) && <span><i className="legend-dot flagged-dot" />Flagged figure</span>}</div>
@@ -92,3 +92,3 @@
                 {grid}{xAxis}{yAxis}{tooltip}
-                <ReferenceLine y={0} stroke="#7b8291" />
+                <ReferenceLine y={0} stroke="#7b8b82" />
                 <Bar name="Profit / loss" dataKey="profitLakh" maxBarSize={32} shape={<ProfitBar />} isAnimationActive={false} />
```

`components/overview.tsx`

```diff
@@ -56,3 +56,3 @@
   const { incorporated, latest, highest, years, events, issues } = data;
-  const losses = years.filter(year => year.profit !== null && year.profit < 0);
+  const losses = years.filter(year => year !== latest && year.profit !== null && year.profit < 0);
   const gaps = years.filter(year => year.availability === "Missing");
```

`components/quality.tsx`

```diff
@@ -31,3 +31,3 @@
           return <li key={index} className="issue-item">
-            <span className={`issue-icon ${issue.level === "Processed" ? "purple" : "warning"}`}><Icon size={18} aria-hidden="true" /></span>
+            <span className={`issue-icon ${issue.level === "Processed" ? "accent" : "warning"}`}><Icon size={18} aria-hidden="true" /></span>
             <div className="issue-body">
```

`components/shared.tsx`

```diff
@@ -5,3 +5,3 @@
 export const statusStyle: Record<FilingStatus, string> = {
-  Recorded: "neutral", Effective: "positive", Revised: "purple", Superseded: "neutral",
+  Recorded: "neutral", Effective: "positive", Revised: "accent", Superseded: "neutral",
   Duplicate: "neutral", Conflict: "warning", Quarantined: "warning",
```

`README.md`

```diff
@@ -27,2 +27,3 @@
 - Charts, the explorer, the timeline and the quality report paginate longer series or histories. Uploads are read locally and reset on reload. The limits are 5 MB per file and 20,000 filing rows. A failed root validation keeps the current dashboard available.
+- The overview leads with the company profile and reported figures, then pairs the financial charts with a short filing summary on wide screens. The pine and ivory palette keeps amber specific to figures and filing events that need attention.
```

## Prompt:
Proceed with the approved data processing implementation.

Keep the original dataset unchanged and separate all transformation logic from the UI.

Pay particular attention to the order of date normalization, duplicate detection, and revision resolution.

Show me how the implementation prevents double-counting S1081 and correctly selects S1171 for FY 2021–22.

Explain how confirmed data issues differ from unresolved anomalies. Do not silently repair the suspicious FY 2023–24 figures or loan chronology.

Implement the pipeline and automated tests before creating dashboard components.

## Response:
The pipeline is already separate from the dashboard. I’ll verify its processing order and add direct tests for `S1081`, `S1171`, and the two unresolved anomalies.

The [data pipeline](<D:/company project/lib/pipeline.ts:31>) is separate from the dashboard. I added four regression tests without creating dashboard components and verified that the bundled dataset is byte-for-byte identical to the original.

The pipeline **normalizes dates first, deduplicates second, and resolves revisions third**.

- **S1081 counts once.** `29/10/2019` and `2019-10-29` normalize to the same date. The remaining fields match, so only one canonical filing reaches the annual account selector. Both source rows remain available for audit, with one marked `Duplicate`.
- **S1171 supplies FY 2021–22.** It was filed after `S1166` and explicitly marked `Revised`. The pipeline selects its ₹4,12,90,000 revenue and ₹29,80,000 profit and keeps `S1166` in the history as `Superseded`. A regression test also verifies that a duplicate copy of the revision cannot block its selection.

The duplicate and revision are **confirmed from the source** and recorded as processing notes. The FY 2023–24 figures and loan chronology **require verification**. The pipeline keeps the reported ₹8.91 lakh revenue and ₹0.77 lakh profit, flags the revenue swing, and preserves both loan filings and their dates. The shared lender and amount are enough to raise a warning, while the loan relationship remains unresolved.

All **31 automated tests**, linting, TypeScript checks, and the production build passed. [View the regression tests](<D:/company project/tests/pipeline.test.ts:158>).

`lib/pipeline.ts`

```diff
@@ -127,2 +127,3 @@
   records.sort(compareFilings);
+  // Resolve annual accounts from canonical events only. Keep duplicate source rows for the audit.
   const years = buildYears(events, withheldYears, issues);
```

`tests/pipeline.test.ts`

```diff
@@ -83,2 +83,12 @@
 
+  it("resolves a revision after removing equivalent duplicate rows of that revision", () => {
+    const original = account(2021);
+    const revised = { ...original, id: "Revision", revenue: 90, filed: "01/11/2022", note: "Revised" };
+    const result = process([revised, original, { ...revised, filed: "2022-11-01" }]);
+    expect(result.latest).toMatchObject({ filingId: "Revision", revenue: 90 });
+    expect(result.records.map(record => [record.id, record.status])).toEqual([
+      [original.id, "Superseded"], ["Revision", "Revised"], ["Revision", "Duplicate"],
+    ]);
+  });
+
   it("sorts normalized dates and uses IDs as a tie-breaker", () => {
@@ -147,2 +157,53 @@
 
+  it("keeps both S1081 source rows and uses one canonical event and account", () => {
+    const result = process(sample.filings);
+    expect(result.records.filter(record => record.id === "S1081")).toMatchObject([
+      { originalDate: "29/10/2019", date: "2019-10-29", status: "Effective" },
+      { originalDate: "2019-10-29", date: "2019-10-29", status: "Duplicate" },
+    ]);
+    expect(result.events.filter(record => record.id === "S1081")).toHaveLength(1);
+    expect(result.years.filter(point => point.year === "2018-19")).toMatchObject([
+      { filingId: "S1081", revenue: 21_470_000, profit: 1_820_000 },
+    ]);
+    expect(result.issues).toContainEqual(expect.objectContaining({
+      level: "Processed", category: "Duplicate filing", references: ["S1081"],
+    }));
+  });
+
+  it("uses S1171 as the effective FY 2021–22 account and keeps S1166 in history", () => {
+    const result = process(sample.filings);
+    expect(result.events.filter(record => record.year === "2021-22" && record.form === "Accounts")).toMatchObject([
+      { id: "S1166", status: "Superseded" },
+      { id: "S1171", status: "Revised", raw: { note: "Revised" } },
+    ]);
+    expect(result.years.filter(point => point.year === "2021-22")).toMatchObject([
+      { filingId: "S1171", revenue: 41_290_000, profit: 2_980_000 },
+    ]);
+    expect(result.issues).toContainEqual(expect.objectContaining({
+      level: "Processed", category: "Revised accounts", references: ["2021-22", "S1166", "S1171"],
+    }));
+  });
+
+  it("flags the sample anomalies while preserving the reported figures and loan events", () => {
+    const snapshot = structuredClone(sample.filings);
+    const result = process(sample.filings);
+    expect(sample.filings).toEqual(snapshot);
+    expect(result.records.find(record => record.id === "S1239")).toMatchObject({
+      status: "Effective", raw: { revenue: 8.91, profit: 0.77, unit: "lakhs" },
+      revenue: 891_000, profit: 77_000,
+    });
+    expect(result.years.find(point => point.year === "2023-24")).toMatchObject({
+      filingId: "S1239", suspicious: true, flaggedComparison: true, revenue: 891_000, profit: 77_000,
+    });
+    expect(result.years.find(point => point.year === "2024-25")?.flaggedComparison).toBe(true);
+    expect(result.events.filter(record => record.id === "S1190" || record.id === "S1102")).toMatchObject([
+      { id: "S1190", form: "Loan repaid", originalDate: "2019-06-30", date: "2019-06-30", status: "Recorded" },
+      { id: "S1102", form: "Loan registered", originalDate: "2020-01-20", date: "2020-01-20", status: "Recorded" },
+    ]);
+    expect(result.issues.filter(issue => issue.level === "Review")).toMatchObject([
+      { category: "Unusual revenue change", references: ["2023-24", "S1239"] },
+      { category: "Possible loan chronology conflict", references: ["S1190", "S1102"] },
+    ]);
+  });
+
   it("handles a large history and enforces the record limit", () => {
```

`README.md`

```diff
@@ -29,2 +29,10 @@
 
+### Processing order
+
+1. Validate source rows and normalize their dates and amounts. Retain each raw row for inspection.
+2. Compare normalized rows that share a filing ID. Send one canonical event per equivalent group to the annual account selector. Keep conflicting rows for the audit and withhold affected years.
+3. Select the effective annual accounts from canonical events. Only then evaluate year-over-year changes and possible loan chronology conflicts. A duplicate revision row therefore cannot turn one revised filing into two competing statements.
+
+Processing notes record changes backed by the source, such as deduplication and an explicit revision. A data gap marks missing coverage. Review warnings identify evidence that needs verification. For those warnings, the reported figures and event dates remain available as supplied.
+
 ## Sample audit and policies
@@ -53,3 +61,3 @@
 
-Local verification used Node.js 24.14.1. All 27 Vitest tests, ESLint, TypeScript checking and the production build passed. Microsoft Edge was inspected at 320, 375, 768, 1024 and 1440 px. Browser checks covered the missing-year chart gap, contained mobile filing table, duplicate search, keyboard access to source details, invalid JSON recovery, a valid empty filing dataset and reset to the sample.
+Local verification used Node.js 24.14.1. All 31 Vitest tests passed, including direct checks for `S1081`, `S1171` and preservation of the reported figures and dates behind the review warnings. ESLint, TypeScript checking and the production build passed. Microsoft Edge was inspected at 320, 375, 768, 1024 and 1440 px. Browser checks covered the missing-year chart gap, contained mobile filing table, duplicate search, keyboard access to source details, invalid JSON recovery, a valid empty filing dataset and reset to the sample.
```

## Prompt:
Before proceeding to the UI, independently verify the financial calculations against the original JSON.

Run the automated tests and show the actual processed financial-year table.

Confirm the following:

- 19 raw filings.
- 18 unique filing IDs.
- Eight effective annual account records.
- FY 2020–21 remains missing rather than zero.
- FY 2021–22 uses the explicitly revised accounts.
- FY 2024–25 revenue is INR 112,460,000.
- FY 2024–25 profit is INR 10,230,000.

Investigate any mismatch instead of modifying the expected values to make tests pass.

Report actual test failures and explain their fixes.

## Response:
I’ll check the original JSON with an independent calculation, then compare it row by row with the pipeline output and rerun the automated tests.

The independent decimal calculation matched the pipeline output for all nine financial years. Both checks read the original `filings.json` and confirmed **19 raw filings, 18 unique filing IDs, and eight effective annual accounts**.

| Financial year | Effective filing | Revenue (INR) | Profit / loss (INR) |
|---|---|---:|---:|
| 2016–17 | S1014 | 1,840,000 | −310,000 |
| 2017–18 | S1042 | 9,640,000 | 410,000 |
| 2018–19 | S1081 | 21,470,000 | 1,820,000 |
| 2019–20 | S1129 | 19,830,000 | −2,260,000 |
| 2020–21 | Missing | `null` | `null` |
| 2021–22 | S1171, explicitly revised | 41,290,000 | 2,980,000 |
| 2022–23 | S1204 | 63,800,000 | 5,400,000 |
| 2023–24 | S1239 | 891,000 | 77,000 |
| 2024–25 | S1266 | **112,460,000** | **10,230,000** |

**Automated tests:** `npm test` passed all 31 tests, with zero failures. The independent check initially hit a local Python launcher error, so I reran it using PowerShell and .NET decimal arithmetic. The completed comparison found no mismatches. No expected values, source data, or UI files were changed during verification.

## Prompt:
Now implement the dashboard using the verified data pipeline.

Prioritize the first-time experience of a business owner who has only 60 seconds to understand the company.

Use a restrained purple-and-white financial SaaS design inspired by FileSure's visual identity.

Place the company overview, latest financial results, and concise company story near the top.

Make unresolved anomalies visible without overwhelming the user.

Use separate revenue and profit charts, preserve missing-year gaps, and distinguish financial years from filing dates.

Avoid hardcoded financial figures and unnecessary decorative elements.

Ensure the interface is readable on both a 375px mobile screen and a 1440px desktop screen.

## Response:
I’ll use a restrained purple-and-white palette and bring the one-minute story alongside the latest results. The charts and filing history will follow, with review flags visible in the overview.

The [FileSure dashboard](http://127.0.0.1:4173/#overview) now uses a restrained purple-and-white design. The company profile, latest results, and 60-second story come first. A compact **Read with care** panel surfaces unresolved anomalies and links to the supporting filings.

Separate revenue and profit charts use the verified data pipeline. FY 2020–21 appears as a gap in both charts, and the filing history distinguishes filing dates from financial years.

I verified the layout in Edge at **375 px and 1440 px**. All **31 tests**, linting, TypeScript checks, and the production build passed.

`app/icon.svg`

```diff
@@ -1,4 +1,4 @@
 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36">
-  <rect width="36" height="36" rx="6" fill="#173b34"/>
-  <g fill="none" stroke="#f7efda" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
+  <rect width="36" height="36" rx="6" fill="#663779"/>
+  <g fill="none" stroke="#ffffff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
     <path d="m18 8 10 5-10 5-10-5 10-5Z"/>
```

`components/dashboard.tsx`

```diff
@@ -112,13 +112,11 @@
     </header>
-      <main id="main" className="frame main" tabIndex={-1}>
-        {error && <div className="upload-error" role="alert"><AlertCircle size={18} aria-hidden="true" /><p>{error} The previous dataset is still displayed.</p></div>}
-        <div className="sr-only" role="status">{message}</div>
-        <Overview data={view.data} sample={view.sample} />
-        <div className="analysis-grid">
-          <CompanyStory data={view.data} />
-          <FinancialPerformance key={`financials-${view.version}`} years={view.data.years} />
-        </div>
-        <FilingHistory key={`filings-${view.version}`} data={view.data}><DataQuality issues={view.data.issues} /></FilingHistory>
-        <footer className="footer"><span>FileSure assessment prototype</span><span>Uploaded files are processed on this device.</span></footer>
-      </main>
+    <main id="main" className="frame main" tabIndex={-1}>
+      {error && <div className="upload-error" role="alert"><AlertCircle size={18} aria-hidden="true" /><p>{error} The previous dataset is still displayed.</p></div>}
+      <div className="sr-only" role="status">{message}</div>
+      <Overview data={view.data} sample={view.sample} />
+      <CompanyStory data={view.data} />
+      <FinancialPerformance key={`financials-${view.version}`} years={view.data.years} />
+      <FilingHistory key={`filings-${view.version}`} data={view.data}><DataQuality issues={view.data.issues} /></FilingHistory>
+      <footer className="footer"><span>FileSure assessment prototype</span><span>Uploaded files are processed on this device.</span></footer>
+    </main>
   </div>;
```

`components/financial-performance.tsx`

```diff
@@ -14,7 +14,7 @@
 const LAKH = 100_000;
-const REVENUE = "#245e50";
-const POSITIVE = "#3f796a";
+const REVENUE = "#77428e";
+const POSITIVE = "#337a65";
 const NEGATIVE = "#a04433";
 const WARNING = "#98601e";
-const AXIS = "#52645d";
+const AXIS = "#5e5669";
 
@@ -48,5 +48,5 @@
 
-const grid = <CartesianGrid vertical={false} stroke="#e0e6dc" strokeDasharray="3 4" />;
+const grid = <CartesianGrid vertical={false} stroke="#e7e2eb" strokeDasharray="3 4" />;
 const xAxis = <XAxis dataKey="year" tickFormatter={value => String(value).slice(2).replace("-", "–")}
-  tick={{ fill: AXIS, fontSize: 11 }} tickLine={false} axisLine={{ stroke: "#d7ddd3" }}
+  tick={{ fill: AXIS, fontSize: 11 }} tickLine={false} axisLine={{ stroke: "#dad2e0" }}
   minTickGap={5} interval="preserveStartEnd" tickMargin={9} />;
@@ -55,3 +55,3 @@
 const chartMargin = { top: 12, right: 15, bottom: 3, left: 0 };
-const tooltip = <Tooltip content={ChartTooltip} cursor={{ stroke: "#779085", fill: "#e9f0e880" }} />;
+const tooltip = <Tooltip content={ChartTooltip} cursor={{ stroke: "#a58ab4", fill: "#f3ebf780" }} />;
 
@@ -70,3 +70,3 @@
   return <section id="financials" aria-labelledby="financial-heading" className="dashboard-section">
-    <SectionHeading id="financial-heading" title="Financial performance">Annual results from the accounts used for each year.</SectionHeading>
+    <SectionHeading id="financial-heading" title="Financial performance">Revenue and profit by financial year.</SectionHeading>
     {visible.length ? <>
@@ -92,3 +92,3 @@
                 {grid}{xAxis}{yAxis}{tooltip}
-                <ReferenceLine y={0} stroke="#7b8b82" />
+                <ReferenceLine y={0} stroke="#7b7086" />
                 <Bar name="Profit / loss" dataKey="profitLakh" maxBarSize={32} shape={<ProfitBar />} isAnimationActive={false} />
```

`components/overview.tsx`

```diff
@@ -13,3 +13,3 @@
       <div className="company-title">
-        <div className="profile-label"><FileText size={14} aria-hidden="true" /> Company profile</div>
+        <div className="profile-label"><FileText size={14} aria-hidden="true" /> {sample ? "Company profile" : "Local company profile"}</div>
         <h1 id="company-name">{data.company}</h1>
@@ -71,4 +71,4 @@
 
-  return <aside className="story surface" aria-labelledby="story-title">
-    <header><h2 id="story-title">The story in 60 seconds</h2><p>From the available filings</p></header>
+  return <section className="story surface" aria-labelledby="story-title">
+    <header><h2 id="story-title">The story in 60 seconds</h2><p>Based on the available filings</p></header>
     <div className="story-body">
@@ -104,3 +104,3 @@
     </div>
-  </aside>;
+  </section>;
 }
```

`app/globals.css`

```diff
@@ -4,13 +4,12 @@
   color-scheme: light;
-  --page: #f5f4ee;
-  --paper: #fffefa;
+  --page: #f7f6fa;
+  --paper: #ffffff;
   --white: #fff;
-  --ink: #1d302d;
-  --secondary: #4b5d57;
-  --muted: #53635c;
-  --line: #d7ddd3;
-  --pine: #173b34;
-  --pine-deep: #142e29;
-  --accent: #235f50;
-  --accent-wash: #e9f0e8;
+  --ink: #272137;
+  --secondary: #534a60;
+  --muted: #5e556a;
+  --line: #ded8e7;
+  --plum: #352143;
+  --accent: #663779;
+  --accent-wash: #f1eaf6;
   --gold: #82501b;
@@ -27,3 +26,3 @@
 button:disabled { cursor: default; opacity: .46; }
-:focus-visible { outline: 2px solid #317663; outline-offset: 3px; }
+:focus-visible { outline: 2px solid #854c9b; outline-offset: 3px; }
 section[id], #main { scroll-margin-top: 124px; }
@@ -39,5 +38,5 @@
 .brand { display: flex; align-items: center; gap: 9px; font-size: 20px; line-height: 1; font-weight: 750; letter-spacing: -.055em; text-decoration: none; white-space: nowrap; }
-.brand > span { display: grid; place-items: center; width: 32px; height: 32px; border-radius: 6px; background: var(--pine); color: #f7efda; }
+.brand > span { display: grid; place-items: center; width: 32px; height: 32px; border-radius: 6px; background: var(--accent); color: var(--white); }
 .product-label { padding-left: 15px; border-left: 1px solid var(--line); font-size: 13px; color: var(--secondary); }
-.section-bar { background: #eef0e9; border-top: 1px solid var(--line); }
+.section-bar { background: #f5f1f8; border-top: 1px solid var(--line); }
 .section-bar-inner { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
@@ -45,3 +44,3 @@
 .navigation a { display: flex; align-items: center; gap: 7px; min-height: 45px; padding: 8px 8px 6px; border-bottom: 2px solid transparent; color: var(--secondary); font-size: 13px; font-weight: 620; text-decoration: none; white-space: nowrap; }
-.navigation a:hover, .navigation a[aria-current="location"] { color: var(--pine); border-bottom-color: var(--accent); }
+.navigation a:hover, .navigation a[aria-current="location"] { color: var(--plum); border-bottom-color: var(--accent); }
 .navigation a[aria-current="location"] { font-weight: 740; }
@@ -49,7 +48,7 @@
 .dataset-label { display: inline-flex; align-items: center; gap: 7px; color: var(--secondary); font-size: 12px; font-weight: 650; white-space: nowrap; }
-.dataset-label i { width: 7px; height: 7px; border: 1px solid #7d5b31; border-radius: 50%; background: #d1a66c; flex-shrink: 0; }
-.button, .icon-button { display: inline-flex; align-items: center; justify-content: center; gap: 7px; min-height: 40px; padding: 7px 12px; border: 1px solid var(--line); border-radius: 6px; font-weight: 700; font-size: 13px; background: var(--paper); color: var(--pine); white-space: nowrap; }
+.dataset-label i { width: 7px; height: 7px; border-radius: 50%; background: var(--accent); flex-shrink: 0; }
+.button, .icon-button { display: inline-flex; align-items: center; justify-content: center; gap: 7px; min-height: 40px; padding: 7px 12px; border: 1px solid var(--line); border-radius: 6px; font-weight: 700; font-size: 13px; background: var(--paper); color: var(--plum); white-space: nowrap; }
 .button:hover:not(:disabled), .icon-button:hover:not(:disabled) { background: var(--accent-wash); }
-.upload-button { background: var(--pine); border-color: var(--pine); color: #fff; }
-.upload-button:hover:not(:disabled) { background: #245245; }
+.upload-button { background: var(--accent); border-color: var(--accent); color: #fff; }
+.upload-button:hover:not(:disabled) { background: var(--plum); }
 .icon-button { width: 40px; padding: 0; }
@@ -63,5 +62,5 @@
   gap: clamp(20px, 3.7vw, 54px);
-  background: var(--pine);
-  color: #fffdf4;
-  padding: clamp(21px, 3vw, 37px) clamp(22px, 3.3vw, 46px);
+  background: var(--plum);
+  color: #fff;
+  padding: clamp(19px, 2.1vw, 30px) clamp(22px, 3.3vw, 46px);
   border-radius: 8px 8px 0 0;
@@ -69,8 +68,8 @@
 .company-title { min-width: 0; }
-.profile-label { display: flex; align-items: center; gap: 7px; color: #f0d6ac; font-size: 12px; font-weight: 700; }
-h1 { max-width: 840px; margin-top: 9px; font-family: Georgia, "Times New Roman", serif; font-size: clamp(29px, 3.9vw, 56px); line-height: 1.05; letter-spacing: -.042em; font-weight: 400; overflow-wrap: anywhere; }
-.dataset-note { color: #d5dfd5; font-size: 13px; margin-top: 10px; overflow-wrap: anywhere; }
-.company-meta { display: grid; gap: 9px; align-self: stretch; align-content: center; padding-left: clamp(16px, 2vw, 28px); border-left: 1px solid #648076; }
-.company-meta dt { color: #c7d6cf; font-size: 11px; }
-.company-meta dd { color: #fcf9ef; font-size: 13px; font-weight: 650; line-height: 1.35; }
+.profile-label { display: flex; align-items: center; gap: 7px; color: #ebd9f5; font-size: 12px; font-weight: 700; }
+h1 { max-width: 840px; margin-top: 8px; font-family: Georgia, "Times New Roman", serif; font-size: clamp(29px, 3.6vw, 51px); line-height: 1.06; letter-spacing: -.038em; font-weight: 400; overflow-wrap: anywhere; }
+.dataset-note { color: #e2d6e9; font-size: 13px; margin-top: 8px; overflow-wrap: anywhere; }
+.company-meta { display: grid; gap: 7px; align-self: stretch; align-content: center; padding-left: clamp(16px, 2vw, 28px); border-left: 1px solid #796786; }
+.company-meta dt { color: #e2d6e9; font-size: 11px; }
+.company-meta dd { color: #fff; font-size: 13px; font-weight: 650; line-height: 1.35; }
 .company-meta > div:first-child dd { font-size: 15px; }
@@ -80,3 +79,3 @@
 .kpi + .kpi { border-left: 1px solid var(--line); }
-.kpi-primary { background: #edf2e9; border-bottom-left-radius: 7px; }
+.kpi-primary { background: #f5eff8; border-bottom-left-radius: 7px; }
 .kpi-label { color: var(--secondary); font-size: 13px; font-weight: 660; }
@@ -89,12 +88,11 @@
 
-.analysis-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(252px, 27%); grid-template-areas: "charts story"; gap: 20px; margin-top: 26px; align-items: stretch; }
-.analysis-grid #financials { grid-area: charts; margin: 0; }
 .surface { border: 1px solid var(--line); background: var(--paper); border-radius: 8px; min-width: 0; }
-.story { grid-area: story; overflow: hidden; }
-.story header { padding: 14px 17px 13px; background: #e7eee5; border-bottom: 1px solid var(--line); }
+.story { margin-top: 17px; overflow: hidden; }
+.story header { display: flex; flex-wrap: wrap; align-items: baseline; gap: 3px 13px; padding: 11px 17px; background: var(--accent-wash); border-bottom: 1px solid var(--line); }
 .story h2 { font-family: Georgia, "Times New Roman", serif; font-size: clamp(21px, 2vw, 29px); letter-spacing: -.035em; font-weight: 400; line-height: 1.15; }
-.story header p { margin-top: 3px; color: var(--secondary); font-size: 12px; }
-.story-body { padding: 0 17px; }
-.story-entry { padding-block: 12px; }
-.story-entry + .story-entry { border-top: 1px solid var(--line); }
+.story header p { color: var(--secondary); font-size: 12px; }
+.story-body { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); }
+.story-entry { padding: 12px 17px; }
+.story-entry + .story-entry { border-left: 1px solid var(--line); }
+.story-review { background: #fffcf7; }
 .story-entry h3 { font-weight: 740; font-size: 13px; margin-bottom: 4px; }
@@ -104,3 +102,3 @@
 
-.dashboard-section { min-width: 0; margin-top: 30px; }
+.dashboard-section { min-width: 0; margin-top: 25px; }
 .section-heading { margin-bottom: 12px; min-width: 0; }
@@ -118,7 +116,7 @@
 .legend-dot { width: 8px; height: 8px; border-radius: 50%; display: inline-block; }
-.revenue-dot { background: #245e50; }
+.revenue-dot { background: #77428e; }
 .flagged-dot { background: #98601e; transform: rotate(45deg); border-radius: 1px; }
-.profit-dot { background: #3f796a; border-radius: 2px; }
+.profit-dot { background: #337a65; border-radius: 2px; }
 .loss-dot { background: #a04433; border-radius: 2px; }
-.chart-tooltip { padding: 8px 11px; border: 1px solid var(--line); border-radius: 6px; background: var(--paper); color: var(--ink); font-size: 12px; display: grid; gap: 2px; box-shadow: 0 2px 8px #1d302d22; max-width: 225px; }
+.chart-tooltip { padding: 8px 11px; border: 1px solid var(--line); border-radius: 6px; background: var(--paper); color: var(--ink); font-size: 12px; display: grid; gap: 2px; box-shadow: 0 2px 8px #35214322; max-width: 225px; }
 .financial-note { margin-top: 8px; color: var(--secondary); font-size: 12px; }
@@ -140,5 +138,5 @@
 
-.quality-controls { display: flex; flex-wrap: wrap; gap: 4px 8px; padding: 4px 12px 0; border-bottom: 1px solid var(--line); background: #f1f2eb; border-radius: 8px 8px 0 0; }
+.quality-controls { display: flex; flex-wrap: wrap; gap: 4px 8px; padding: 4px 12px 0; border-bottom: 1px solid var(--line); background: #f5f1f8; border-radius: 8px 8px 0 0; }
 .quality-controls button { display: inline-flex; align-items: center; gap: 6px; padding: 6px 5px; min-height: 40px; border-bottom: 2px solid transparent; font-size: 13px; font-weight: 650; color: var(--secondary); }
-.quality-controls button[aria-pressed="true"] { color: var(--pine); border-bottom-color: var(--accent); }
+.quality-controls button[aria-pressed="true"] { color: var(--plum); border-bottom-color: var(--accent); }
 .quality-controls button span { font-size: 11px; border-radius: 4px; background: var(--white); padding: 0 6px; }
@@ -156,3 +154,3 @@
 .badge { display: inline-block; border-radius: 4px; padding: 2px 7px; font-size: 11px; font-weight: 700; white-space: nowrap; }
-.neutral { color: #4d5c55; background: #ebeee9; }
+.neutral { color: #544f5e; background: #eeebf1; }
 .positive { color: #24584a; background: #e4efe6; }
@@ -173,6 +171,6 @@
 table { width: 100%; border-collapse: collapse; font-variant-numeric: tabular-nums; font-size: 13px; text-align: left; }
-thead { background: #edf0e8; color: var(--secondary); }
+thead { background: #f2edf6; color: var(--secondary); }
 th, td { border-block-start: 1px solid var(--line); padding: 8px 13px; }
 th { font-weight: 690; }
-tbody tr:hover { background: #f4f6f0; }
+tbody tr:hover { background: #f8f5fa; }
 td small { display: block; color: var(--gold); font-size: 11px; }
@@ -196,3 +194,3 @@
 .source-dialog { width: min(600px, calc(100% - 28px)); max-height: 88dvh; margin: auto; padding: 0; border: 1px solid var(--line); border-radius: 8px; background: var(--paper); color: var(--ink); }
-.source-dialog::backdrop { background: #142e2985; }
+.source-dialog::backdrop { background: #2d1a3885; }
 .source-dialog header { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; padding: 15px; border-bottom: 1px solid var(--line); position: sticky; top: 0; background: var(--paper); overflow-wrap: anywhere; }
@@ -207,7 +205,2 @@
 
-@media (max-width: 1040px) {
-  .analysis-grid { grid-template-columns: minmax(0, 1fr); grid-template-areas: "story" "charts"; gap: 19px; }
-  .story-body { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 195px), 1fr)); }
-  .story-entry + .story-entry { border-top: 0; border-left: 1px solid var(--line); margin-left: 12px; padding-left: 12px; }
-}
 @media (max-width: 790px) {
@@ -216,2 +209,4 @@
   .section-toolbar { align-items: center; }
+  .story-body { grid-template-columns: minmax(0, 1fr); }
+  .story-entry + .story-entry { border-left: 0; border-top: 1px solid var(--line); }
 }
@@ -225,9 +220,8 @@
   .dataset-actions .button { padding-inline: 7px; min-height: 42px; }
-  .section-bar-inner { flex-wrap: wrap; gap: 0; padding-bottom: 5px; }
-  .navigation { gap: 0 4px; }
-  .navigation a { min-height: 41px; padding-inline: 5px; font-size: 12px; gap: 4px; }
-  .navigation a svg { width: 14px; height: 14px; }
-  .dataset-label { padding-inline: 5px; font-size: 11px; }
+  .section-bar-inner { display: block; }
+  .navigation { justify-content: space-between; gap: 0 2px; }
+  .navigation a { min-height: 44px; padding-inline: 3px; font-size: 12px; }
+  .navigation a svg, .dataset-label { display: none; }
   .company-heading { grid-template-columns: minmax(0, 1fr); padding: 18px 16px; gap: 12px; }
-  .company-meta { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px 8px; padding: 10px 0 0; border-left: 0; border-top: 1px solid #648076; }
+  .company-meta { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px 8px; padding: 10px 0 0; border-left: 0; border-top: 1px solid #796786; }
   .company-meta > div:last-child { grid-column: 1 / -1; }
@@ -240,5 +234,4 @@
   .kpi:nth-child(n + 3) { border-top: 1px solid var(--line); }
-  .story-body { grid-template-columns: minmax(0, 1fr); }
-  .story-entry + .story-entry { margin: 0; padding-left: 0; border-left: 0; border-top: 1px solid var(--line); }
-  .analysis-grid { margin-top: 17px; }
+  .story { margin-top: 12px; }
+  .story header, .story-entry { padding-inline: 13px; }
   .chart-grid { grid-template-columns: minmax(0, 1fr); gap: 8px; }
```

`README.md`

```diff
@@ -27,3 +27,3 @@
 - Charts, the explorer, the timeline and the quality report paginate longer series or histories. Uploads are read locally and reset on reload. The limits are 5 MB per file and 20,000 filing rows. A failed root validation keeps the current dashboard available.
-- The overview leads with the company profile and reported figures, then pairs the financial charts with a short filing summary on wide screens. The pine and ivory palette keeps amber specific to figures and filing events that need attention.
+- The purple-and-white overview puts reported figures and a one-minute filing summary before the financial charts. Amber labels identify figures and filing events that need review.
```

## Prompt:
Review the implementation as a strict external FileSure evaluator rather than its original developer.

Look for genuine functional, financial, accessibility, and usability problems.

Specifically inspect:

- Duplicate handling.
- Revised account selection.
- Financial unit conversion.
- Missing-year chart gaps.
- Negative profit representation.
- Misleading growth calculations.
- Loan chronology warnings.
- Suspicious financial values.
- Mobile overflow.
- Empty and invalid JSON.
- Long company names and large filing histories.

For each actual issue found, provide the reproduction steps, expected behaviour, actual behaviour, root cause, and proposed fix.

Prioritize issues by impact.

Do not invent bugs or claim that checks were performed when they were not.

Fix verified issues and rerun the relevant tests.

## Response:
I’ll review the pipeline and dashboard against the assessment criteria, reproduce any issues I find, and fix them before rerunning the checks.

I reproduced two data issues: equivalent revision notes could withhold a valid year, and two correctly ordered loans could trigger a false warning. I also confirmed that keyboard navigation reached the missing year in the chart without showing why it was blank.

The new tests pass for both data defects, and Edge now shows “unavailable” when keyboard navigation reaches FY 2020–21. The 20,000-row browser check also exposed a clipped upload control at 320 px after loading a file. I’ve adjusted the header to wrap and will verify it at that width.

I reproduced and fixed **five issues**. The most serious could withhold valid revised accounts from a replacement dataset. The original `filings.json` remains byte-for-byte unchanged, and all sample financial totals still match the verified baseline.

| Priority | How to reproduce | Expected behavior | Actual behavior and root cause | Fix applied |
|---|---|---|---|---|
| **High — Valid revision withheld** | Import two copies of the same revised filing, with notes `Revised` and ` revised `. | Count the revision once and use it for the year. | The year was withheld. Duplicate detection compared the raw note, while revision selection treated both spellings as equivalent. | Both stages now use the same revision-marker rule. The original notes remain available for audit. |
| **Medium — False loan warning** | Import two loans with the same lender and amount, each registered before its own repayment. | The sequence alone should produce no warning. | The earliest repayment was compared with the latest registration, so two correctly ordered sequences triggered a warning. | The check now considers registrations available by each repayment date. The sample `S1190`/`S1102` warning still requires verification. |
| **Medium — Missing-year keyboard feedback** | Tab into a chart and use the arrow keys to reach FY 2020–21. | Explain that the figures are unavailable while keeping the chart gap. | The cursor moved to the year, but the tooltip disappeared because null values were filtered out. | Both charts now show “unavailable” at the gap. Verified with the keyboard in Edge. |
| **Medium — Mobile upload controls clipped** | At 320 px, upload valid JSON so **Reset sample** appears beside **Upload JSON**. | Both controls fit within the viewport. | The header forced the brand and controls onto one line, clipping the right edge. | The action group wraps when space runs out. Verified at 320 px with the 20,000-row fixture. |
| **Low — Repeated work during large-history search** | Load 20,000 filings and type a filing ID character by character. | Search should reuse the prepared filing data. | Each keystroke reformatted dates and rebuilt search terms for every row. | Search terms are indexed once per dataset. In a Node benchmark, ten successive searches dropped from **888 ms to 38 ms** after a **119 ms** index build, with identical result counts. |

**Verification:** Two regression tests failed before the fixes. All **32 tests** passed afterward, along with linting, TypeScript checks, and the production build.

I also verified that `S1081` counts once, `S1171` supplies FY 2021–22, unit conversions match the baseline, and losses appear below zero. FY 2020–21 remains missing, growth is omitted across missing years and from a zero denominator, and the reported FY 2023–24 values remain visible with review flags. In Edge, empty and malformed files preserved the current dashboard, a valid empty dataset showed its empty state, a 254-character company name wrapped, and the 20,000-filing history paged and found its oldest record by ID.

[Open the reviewed dashboard](http://127.0.0.1:4173/#overview)

`tests/pipeline.test.ts`

```diff
@@ -86,3 +86,3 @@
     const revised = { ...original, id: "Revision", revenue: 90, filed: "01/11/2022", note: "Revised" };
-    const result = process([revised, original, { ...revised, filed: "2022-11-01" }]);
+    const result = process([revised, original, { ...revised, filed: "2022-11-01", note: " revised " }]);
     expect(result.latest).toMatchObject({ filingId: "Revision", revenue: 90 });
@@ -109,2 +109,14 @@
   });
+
+  it("does not flag two correctly ordered loans with the same lender and amount", () => {
+    const loan = { lender: "Sample Bank", amount_inr: 12000000 };
+    const result = process([
+      { ...loan, id: "R1", form: "Loan registered", filed: "2019-01-10" },
+      { ...loan, id: "P1", form: "Loan repaid", filed: "2019-06-30" },
+      { ...loan, id: "R2", form: "Loan registered", filed: "2020-01-20" },
+      { ...loan, id: "P2", form: "Loan repaid", filed: "2020-06-30" },
+    ]);
+    expect(result.events).toHaveLength(4);
+    expect(result.issues.some(issue => issue.category === "Possible loan chronology conflict")).toBe(false);
+  });
 });
```

`components/filing-history.tsx`

```diff
@@ -143,13 +143,18 @@
   const types = useMemo(() => [...new Set(entries.map(typeLabel))].sort(), [entries]);
+  const searchable = useMemo(() => entries.map(entry => {
+    const { record, rejected } = entry;
+    const form = typeLabel(entry);
+    const terms = [form, record?.id ?? rejected?.id, record?.date, record && formatDate(record.date), record?.year,
+      record?.year && formatFY(record.year), record?.originalDate, record?.status ?? "Quarantined"]
+      .filter((term): term is string => Boolean(term))
+      .map(term => term.toLowerCase());
+    return { entry, form, terms };
+  }), [entries]);
   const filtered = useMemo(() => {
     const query = search.trim().toLowerCase();
-    return entries.filter(entry => {
-      const { record, rejected } = entry;
-      const form = typeLabel(entry);
-      if (type && form !== type) return false;
-      return !query || [form, record?.id ?? rejected?.id, record?.date, record && formatDate(record.date), record?.year,
-        record?.year && formatFY(record.year), record?.originalDate, record?.status ?? "Quarantined"]
-        .some(value => value && value.toLowerCase().includes(query));
-    });
-  }, [entries, search, type]);
+    if (!query && !type) return entries;
+    return searchable
+      .filter(item => (!type || item.form === type) && (!query || item.terms.some(term => term.includes(query))))
+      .map(item => item.entry);
+  }, [entries, searchable, search, type]);
   const visible = filtered.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);
```

`components/financial-performance.tsx`

```diff
@@ -55,3 +55,3 @@
 const chartMargin = { top: 12, right: 15, bottom: 3, left: 0 };
-const tooltip = <Tooltip content={ChartTooltip} cursor={{ stroke: "#a58ab4", fill: "#f3ebf780" }} />;
+const tooltip = <Tooltip content={ChartTooltip} filterNull={false} cursor={{ stroke: "#a58ab4", fill: "#f3ebf780" }} />;
```

`lib/financials.ts`

```diff
@@ -1,3 +1,3 @@
 import { type AnnualPoint, type Filing, type Issue } from "./filings";
-import { compareFilings, financialYear } from "./normalize";
+import { compareFilings, financialYear, isRevisionNote } from "./normalize";
 
@@ -29,3 +29,3 @@
       else if (latest && ordered.slice(0, -1).every(record => record.date < latest.date)
-        && typeof latest.raw.note === "string" && /^revised$/i.test(latest.raw.note.trim())) {
+        && isRevisionNote(latest.raw.note)) {
         effective = latest;
@@ -50,4 +50,3 @@
     if (effective) {
-      effective.status = typeof effective.raw.note === "string" && /^revised$/i.test(effective.raw.note.trim())
-        ? "Revised" : "Effective";
+      effective.status = isRevisionNote(effective.raw.note) ? "Revised" : "Effective";
     }
@@ -86,3 +85,3 @@
       references: [current.year, ...(current.filingId ? [current.filingId] : [])],
-      finding: `Revenue fell ${((1 - low / prior) * 100).toFixed(2)}% from FY ${before.year} and rebounded by ${(next / low).toFixed(2)}× in FY ${after.year}. The reported figure or unit may warrant verification.`,
+      finding: `Revenue fell ${((1 - low / prior) * 100).toFixed(2)}% from FY ${before.year}. In FY ${after.year} it reached ${(next / low).toFixed(2)}× the low. The reported figure or unit may warrant verification.`,
       handling: "Kept the original figures and unit, and flagged both year-over-year comparisons.",
@@ -105,6 +104,20 @@
   for (const { registered, repaid } of groups.values()) {
-    const firstRepayment = repaid[0];
     const lastRegistration = registered.at(-1);
-    if (!firstRepayment || !lastRegistration || firstRepayment.date >= lastRegistration.date) continue;
-    const amount = new Intl.NumberFormat("en-IN").format(lastRegistration.raw.amount_inr as number);
+    if (!lastRegistration) continue;
+    const unmatched: Filing[] = [];
+    let seenRegistrations = 0;
+    let priorMatches = 0;
+    for (const repayment of repaid) {
+      while (seenRegistrations < registered.length && registered[seenRegistrations].date <= repayment.date) {
+        seenRegistrations++;
+      }
+      // Counts test whether an in-order grouping is possible without assigning loan identities.
+      if (priorMatches < seenRegistrations) priorMatches++;
+      else if (repayment.date < lastRegistration.date) unmatched.push(repayment);
+    }
+    const firstRepayment = unmatched[0];
+    if (!firstRepayment) continue;
+    const laterRegistrations = registered.filter(record => record.date > firstRepayment.date);
+    const nextRegistration = laterRegistrations[0];
+    const amount = new Intl.NumberFormat("en-IN").format(nextRegistration.raw.amount_inr as number);
     issues.push({
@@ -112,6 +125,6 @@
       references: [
-        ...repaid.filter(r => r.date < lastRegistration.date).map(r => r.id),
-        ...registered.filter(r => r.date > firstRepayment.date).map(r => r.id),
+        ...unmatched.map(r => r.id),
+        ...laterRegistrations.map(r => r.id),
       ],
-      finding: `${firstRepayment.id} was filed on ${firstRepayment.date}, before registration ${lastRegistration.id} on ${lastRegistration.date}. The records share a lender (${lastRegistration.raw.lender}) and amount (₹${amount}).`,
+      finding: `${firstRepayment.id} was filed on ${firstRepayment.date}, before an available registration for the same lender and amount. A later registration, ${nextRegistration.id}, was filed on ${nextRegistration.date} (${nextRegistration.raw.lender}, ₹${amount}).`,
       handling: "Kept the filings. The available fields do not establish a unique loan relationship or its status.",
```

`lib/normalize.ts`

```diff
@@ -57,2 +57,6 @@
 
+export function isRevisionNote(note: unknown): boolean {
+  return typeof note === "string" && note.trim().toLowerCase() === "revised";
+}
+
 function scaleToInr(amount: number, factor: number): number {
```

`lib/pipeline.ts`

```diff
@@ -2,3 +2,3 @@
 import { addToGroup, buildYears, DEFAULT_ANOMALY_RULE, flagLoans, flagRevenueSwings } from "./financials";
-import { compareFilings, financialYear, getRawId, normalizeFiling, rootSchema } from "./normalize";
+import { compareFilings, financialYear, getRawId, isRevisionNote, normalizeFiling, rootSchema } from "./normalize";
 
@@ -18,2 +18,3 @@
     ...record.raw, id: record.id, form: record.form, filed: record.date, financial_year: record.year,
+    ...(record.form === "Accounts" && isRevisionNote(record.raw.note) ? { note: "Revised" } : {}),
     ...(record.unit ? { unit: "INR", revenue: record.revenue, profit: record.profit } : {}),
```

`README.md`

```diff
@@ -45,3 +45,3 @@
 | FY 2020–21 has no accounts | Use null for revenue and profit, leave chart gaps and skip growth across the gap. Actual reported zero remains zero. |
-| `S1190` names the same lender and amount as the later `S1102` | Flag a possible chronology conflict. The source lacks a unique loan identifier, so both events remain and the relationship is unresolved. |
+| `S1190` names the same lender and amount as the later `S1102` | Flag a possible chronology conflict when earlier or same-day registrations cannot account for the repayment count in that lender-and-amount group and a later registration exists. The source lacks a unique loan identifier, so both events remain and the relationship is unresolved. |
 | FY 2023–24 revenue drops 98.60% and then rebounds | Keep ₹8.91 lakh in revenue and ₹0.77 lakh in profit as reported. The default rule flags a decline of at least 90% followed by a recovery to at least 10 times the low, across three consecutive years with positive reported revenue. Both comparisons carry the review label. Configure the thresholds in `DEFAULT_ANOMALY_RULE`. |
@@ -61,3 +61,3 @@
 
-Local verification used Node.js 24.14.1. All 31 Vitest tests passed, including direct checks for `S1081`, `S1171` and preservation of the reported figures and dates behind the review warnings. ESLint, TypeScript checking and the production build passed. Microsoft Edge was inspected at 320, 375, 768, 1024 and 1440 px. Browser checks covered the missing-year chart gap, contained mobile filing table, duplicate search, keyboard access to source details, invalid JSON recovery, a valid empty filing dataset and reset to the sample.
+Local verification used Node.js 24.14.1. All 32 Vitest tests passed, including direct checks for `S1081`, `S1171`, preservation of source anomalies, and separate same-value loans. ESLint, TypeScript checking and the production build passed. Microsoft Edge was inspected at 320, 375, 768, 1024 and 1440 px during development. The evaluator pass checked keyboard feedback on missing chart data, empty and malformed file recovery, a valid empty filing dataset, a long unbroken company name, and paging and search with 20,000 filings.
```

`app/globals.css`

```diff
@@ -216,5 +216,5 @@
   .main { padding-top: 14px; }
-  .topbar { min-height: 54px; gap: 6px; }
+  .topbar { min-height: 54px; gap: 6px; flex-wrap: wrap; }
   .product-label { display: none; }
-  .dataset-actions { gap: 5px; }
+  .dataset-actions { gap: 5px; margin-left: auto; min-width: 0; flex-wrap: wrap; }
   .dataset-actions .button { padding-inline: 7px; min-height: 42px; }
```

## Prompt:
The functional review is complete, and the reported regression tests, financial calculations, and production build are passing.

Now conduct a final product design and usability review from the perspective of a FileSure customer and hiring evaluator.

Do not unnecessarily redesign working components or introduce new features.

Focus on the following:

1. Open the actual rendered dashboard in the browser and inspect it visually at 320px, 375px, 768px, 1024px, and 1440px.
2. Capture desktop and mobile screenshots for my personal review.
3. Evaluate whether a first-time business owner can understand the company's story within 60 seconds.
4. Review typography, spacing, alignment, colour contrast, information hierarchy, chart readability, and consistency.
5. Ensure the company story reads naturally rather than like a technical data-processing report.
6. Make the distinction between resolved processing issues and unresolved financial anomalies immediately understandable.
7. Verify that the suspicious FY 2023–24 figures are visible and clearly explained without implying an unverified correction.
8. Check whether the missing financial year and revised accounts are understandable to a non-technical user.
9. Remove unnecessary visual clutter, redundant labels, placeholder content, and excessive technical terminology.
10. Verify keyboard accessibility, focus indicators, mobile touch targets, and responsive behaviour.
11. Confirm that the interface does not imply official FileSure affiliation or verified MCA records.
12. Preserve the original dataset, verified financial results, and all existing regression tests.

Before making significant design changes, explain the actual usability problem, show the evidence, and propose a focused improvement.

After applying any verified improvements, rerun the automated tests, linting, TypeScript checks, and production build.

Report actual results, remaining limitations, and screenshots.

Do not invent issues or claim visual checks that were not performed. Do not publish the project yet.

## Response:
I’ll inspect the rendered dashboard at all five widths before changing anything. I’ll capture desktop and mobile screenshots and use what I see to guide any small, focused edits.

The five-width preview shows the main issue is clarity, not layout. The overview says “revenue swing” without showing the FY 2023–24 figures, “Resolved” can sound like the source filing was corrected, and the prototype disclosure is below the fold. I’ll make those points explicit in the existing panels and tighten the 320 px navigation, where Filings wrapped onto its own row.

The final review is complete. I inspected the rendered dashboard in Edge at **320, 375, 768, 1024, and 1440 px** and kept the improvements focused on copy, navigation, and accessibility.

The company profile and latest results are easy to find, and the story is short enough for a one-minute read in my walkthrough. On mobile, the figures appear first and the story follows with a short scroll. That assessment is based on an evaluator walkthrough, not a timed customer study.

- The story now shows **₹8.91 lakh revenue and ₹0.77 lakh profit for FY 2023–24** as filed, with a clear explanation that the revenue change needs checking.
- It explains why FY 2020–21 is blank in the charts and why the report uses revised accounts for FY 2021–22.
- **Needs review** and **Handled in report** distinguish unresolved questions from adjustments made for display. The overview identifies the site as an independent assessment demo, and the footer states that the supplied data has no MCA verification.
- At 320 px, the navigation fits on one row. Mobile tables explain how to reach the remaining columns. I verified visible keyboard focus, arrow-key access to the missing chart year, and keyboard operation of the data-quality controls. Touch checks used browser emulation.

**Verification:** All 32 automated tests, linting, TypeScript checks, and the production build passed. The original dataset and verified financial results were preserved. The project remains unpublished.

**Full-page screenshots:** [Desktop, 1440 px](C:/Users/Asus/.codex/visualizations/2026/12/26/01a2b2a7-e7d8-71a2-a9fd-9d0451dcb980/filesure-desktop-1440.png) · [Mobile, 375 px](C:/Users/Asus/.codex/visualizations/2026/12/26/01a2b2a7-e7d8-71a2-a9fd-9d0451dcb980/filesure-mobile-375.png)

`app/globals.css`

```diff
@@ -100,3 +100,3 @@
 .story-review h3 { color: var(--gold); display: flex; align-items: center; gap: 6px; }
-.story a { display: inline-flex; align-items: center; gap: 5px; margin-top: 6px; min-height: 30px; color: var(--accent); font-size: 13px; font-weight: 720; text-decoration: underline; text-underline-offset: 3px; }
+.story a { display: inline-flex; align-items: center; gap: 5px; margin-top: 3px; min-height: 40px; color: var(--accent); font-size: 13px; font-weight: 720; text-decoration: underline; text-underline-offset: 3px; }
 
@@ -170,2 +170,3 @@
 .table-scroll { overflow-x: auto; }
+.table-scroll-hint { display: none; }
 table { width: 100%; border-collapse: collapse; font-variant-numeric: tabular-nums; font-size: 13px; text-align: left; }
@@ -244,2 +245,3 @@
   .explorer-toolbar .search-wrap { flex-basis: auto; }
+  .table-scroll-hint { display: block; padding: 0 13px 8px; color: var(--secondary); font-size: 12px; }
   .timeline .record-link { max-width: 68px; }
@@ -249,2 +251,4 @@
 @media (max-width: 365px) {
+  .navigation { column-gap: 0; }
+  .navigation a { padding-inline: 1px; font-size: 11px; }
   .dataset-actions .button { font-size: 11px; }
```

`components/dashboard.tsx`

```diff
@@ -119,3 +119,3 @@
       <FilingHistory key={`filings-${view.version}`} data={view.data}><DataQuality issues={view.data.issues} /></FilingHistory>
-      <footer className="footer"><span>FileSure assessment prototype</span><span>Uploaded files are processed on this device.</span></footer>
+      <footer className="footer"><span>Independent assessment demo. Supplied data without MCA verification.</span><span>Uploaded files are processed on this device.</span></footer>
     </main>
```

`components/filing-history.tsx`

```diff
@@ -170,3 +170,5 @@
       </div>
-      {visible.length ? <div tabIndex={0} role="region" aria-label="Filing records" className="table-scroll">
+      {visible.length ? <>
+      <p className="table-scroll-hint">Scroll across to see every column.</p>
+      <div tabIndex={0} role="region" aria-label="Filing records" className="table-scroll">
         <table>
@@ -187,3 +189,3 @@
         </table>
-      </div> : <div className="empty" role="status"><FileSearch size={22} /><h3>{entries.length ? "No matching filings" : "No filings in this dataset"}</h3>
+      </div></> : <div className="empty" role="status"><FileSearch size={22} /><h3>{entries.length ? "No matching filings" : "No filings in this dataset"}</h3>
         <p>{entries.length ? "Try a different search or filing type." : "Load a dataset with filing records to browse them here."}</p>
```

`components/financial-performance.tsx`

```diff
@@ -110,2 +110,3 @@
         <summary><span>View financial table</span><ChevronDown size={17} aria-hidden="true" /></summary>
+        <p className="table-scroll-hint">Scroll across to see every column.</p>
         <div className="table-scroll" tabIndex={0} role="region" aria-label="Financial figures in INR">
```

`components/overview.tsx`

```diff
@@ -2,3 +2,3 @@
 import type { Dataset } from "../lib/filings";
-import { formatAmount, formatDate, formatFY, formatGrowth, formatINR, formatNumber, formatPercent } from "../lib/format";
+import { formatAmount, formatDate, formatFY, formatGrowth, formatINR, formatNumber, formatPercent, formatReportedAmount } from "../lib/format";
 
@@ -15,3 +15,3 @@
         <h1 id="company-name">{data.company}</h1>
-        {sample && <p className="dataset-note">Fictional company and financial figures</p>}
+        <p className="dataset-note">Independent assessment demo · {sample ? "Fictional company and figures" : "Supplied local data"}</p>
         {!sample && data.note && <p className="dataset-note">{data.note}</p>}
@@ -62,3 +62,12 @@
   const allotments = events.filter(event => event.form === "Share allotment");
-  const directors = events.some(event => event.form === "Director joined" || event.form === "Director left");
+  const revised = events.findLast(event => event.status === "Revised")?.year;
+  const flaggedYear = unusual.at(-1);
+  const flaggedRecord = flaggedYear ? events.find(event => event.id === flaggedYear.filingId) : undefined;
+  const reported = flaggedRecord?.unit && typeof flaggedRecord.raw.revenue === "number" && typeof flaggedRecord.raw.profit === "number"
+    ? {
+      revenue: formatReportedAmount(flaggedRecord.raw.revenue, flaggedRecord.unit),
+      result: formatReportedAmount(Math.abs(flaggedRecord.raw.profit), flaggedRecord.unit),
+      resultLabel: flaggedRecord.raw.profit < 0 ? "loss" : "profit",
+    }
+    : null;
   const loanReview = issues.some(issue => issue.category === "Possible loan chronology conflict");
@@ -77,10 +86,10 @@
         <p>
-          {latest && latest.revenue !== null && latest.profit !== null
-            ? <>In {formatFY(latest.year)}, the company reported {formatAmount(latest.revenue)} in revenue{highest === latest && first !== latest ? ", its highest on record," : ""} and a {latest.profit < 0 ? "loss" : "profit"} of {formatAmount(Math.abs(latest.profit))}. </>
-            : <>The filings provide no usable annual accounts. </>}
-          {losses.length > 0 && <>{losses.length === 1 ? "A loss was" : "Losses were"} also reported in {listYears(losses)}.</>}
+          {latest?.profit != null
+            ? <>The company {latest.profit > 0 ? "reported a profit" : latest.profit < 0 ? "reported a loss" : "broke even"} in {formatFY(latest.year)}{highest === latest && first !== latest ? ", the strongest revenue year in these filings" : ""}. </>
+            : <>No annual figures are available from these filings. </>}
+          {losses.length > 0 && <>It recorded {losses.length === 1 ? "a loss" : "losses"} in {listYears(losses)}.</>}
         </p>
       </div>
-      {(incorporated || allotments.length > 0 || directors) && <div className="story-entry">
-        <h3>Company milestones</h3>
+      {(incorporated || allotments.length > 0 || revised) && <div className="story-entry">
+        <h3>Filing milestones</h3>
         <p>
@@ -89,3 +98,3 @@
           {allotments.length > 1 && <>The filings record {allotments.length} share allotments. </>}
-          {directors && <>Director changes appear in the timeline.</>}
+          {revised && <>The {formatFY(revised)} figures come from the revised accounts.</>}
         </p>
@@ -95,6 +104,8 @@
         <p>
-          {gaps.length > 0 && <>Accounts are missing for {listYears(gaps)}. </>}
-          {withheld.length > 0 && <>Figures are withheld for {listYears(withheld)}. </>}
-          {unusual.length > 0 && <>The revenue swing around {listYears(unusual)} needs verification. </>}
-          {loanReview && <>A possible loan date conflict remains open.</>}
+          {flaggedYear && (reported
+            ? <>The {formatFY(flaggedYear.year)} filing shows <strong>{reported.revenue}</strong> in revenue and <strong>{reported.result}</strong> in {reported.resultLabel}, as reported. The drop and rebound in revenue need checking. </>
+            : <>The revenue change around {formatFY(flaggedYear.year)} needs checking. </>)}
+          {gaps.length > 0 && <>No accounts for {listYears(gaps)} are included, leaving a gap in the charts. </>}
+          {withheld.length > 0 && <>Figures for {listYears(withheld)} are pending review. </>}
+          {loanReview && <>The loan dates may also conflict.</>}
           {!gaps.length && !withheld.length && !unusual.length && !loanReview && <>Some filings need verification before use.</>}
```

`components/quality.tsx`

```diff
@@ -20,7 +20,7 @@
   return <section id="quality" className="dashboard-section" aria-labelledby="quality-heading">
-    <SectionHeading id="quality-heading" title="Data quality">See what needs verification and what was resolved during processing.</SectionHeading>
+    <SectionHeading id="quality-heading" title="Data quality">See what needs checking and how the report handled the supplied records.</SectionHeading>
     <div className="surface quality">
       <div className="quality-controls" role="group" aria-label="Data quality view">
-        <button type="button" aria-pressed={!notes} onClick={() => { setNotes(false); setPage(0); }}>Gaps and warnings <span>{reviews.length}</span></button>
-        <button type="button" aria-pressed={notes} onClick={() => { setNotes(true); setPage(0); }}>Processing notes <span>{processed.length}</span></button>
+        <button type="button" aria-pressed={!notes} onClick={() => { setNotes(false); setPage(0); }}>Needs review <span>{reviews.length}</span></button>
+        <button type="button" aria-pressed={notes} onClick={() => { setNotes(true); setPage(0); }}>Handled in report <span>{processed.length}</span></button>
       </div>
@@ -29,3 +29,3 @@
           const Icon = issue.level === "Review" ? AlertTriangle : issue.level === "Data gap" ? CalendarX2 : Info;
-          const label = issue.level === "Processed" ? "Resolved" : issue.level === "Review" ? "Needs verification" : "Missing data";
+          const label = issue.level === "Processed" ? "Handled here" : issue.level === "Review" ? "Needs verification" : "Missing data";
           return <li key={index} className="issue-item">
@@ -41,3 +41,3 @@
         })}
-      </ul> : <div className="empty"><CheckCircle2 size={22} /><h3>{notes ? "No processing notes" : "No gaps or warnings detected"}</h3></div>}
+      </ul> : <div className="empty"><CheckCircle2 size={22} /><h3>{notes ? "No report adjustments" : "No gaps or warnings detected"}</h3></div>}
       <Pagination page={page} total={selected.length} size={PAGE_SIZE} setPage={setPage} label="data quality" />
```

`lib/format.ts`

```diff
@@ -1 +1,3 @@
+import type { Unit } from "./filings";
+
 const number = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 });
@@ -7,2 +9,4 @@
 export const formatINR = (amount: number) => `${amount < 0 ? "−" : ""}₹${full.format(Math.abs(amount))}`;
+export const formatReportedAmount = (amount: number, unit: Unit) =>
+  `${formatINR(amount)}${unit === "lakhs" ? " lakh" : unit === "crores" ? " crore" : ""}`;
 export const formatAmount = (amount: number) => {
```

`components/overview.tsx`

```diff
@@ -105,3 +105,3 @@
           {flaggedYear && (reported
-            ? <>The {formatFY(flaggedYear.year)} filing shows <strong>{reported.revenue}</strong> in revenue and <strong>{reported.result}</strong> in {reported.resultLabel}, as reported. The drop and rebound in revenue need checking. </>
+            ? <>The {formatFY(flaggedYear.year)} filing shows <strong>{reported.revenue}</strong> in revenue and a <strong>{reported.result}</strong> {reported.resultLabel}, as reported. The drop and rebound in revenue need checking. </>
             : <>The revenue change around {formatFY(flaggedYear.year)} needs checking. </>)}
```

`components/filing-history.tsx`

```diff
@@ -19,3 +19,3 @@
     parts.push(`Revenue ${formatINR(record.revenue)} · ${record.profit < 0 ? "Loss" : "Profit"} ${formatINR(Math.abs(record.profit))}.`);
-    if (status === "Superseded") parts.push("Superseded by revised accounts.");
+    if (status === "Superseded") parts.push("Replaced by the later revised filing.");
   }
```

`components/overview.tsx`

```diff
@@ -105,3 +105,3 @@
           {flaggedYear && (reported
-            ? <>The {formatFY(flaggedYear.year)} filing shows <strong>{reported.revenue}</strong> in revenue and a <strong>{reported.result}</strong> {reported.resultLabel}, as reported. The drop and rebound in revenue need checking. </>
+            ? <>The {formatFY(flaggedYear.year)} filing shows <strong>{reported.revenue} in revenue</strong> and a <strong>{reported.result} {reported.resultLabel}</strong>. The drop and rebound in revenue need checking. </>
             : <>The revenue change around {formatFY(flaggedYear.year)} needs checking. </>)}
```

`components/quality.tsx`

```diff
@@ -8,2 +8,7 @@
 const PAGE_SIZE = 6;
+const categoryLabels = new Map([
+  ["Date normalization", "Filing date formats"],
+  ["Unit normalization", "Currency units"],
+  ["Possible loan chronology conflict", "Loan dates may conflict"],
+]);
 
@@ -33,3 +38,3 @@
             <div className="issue-body">
-              <div className="issue-title"><h3>{issue.category}</h3><span className={`badge ${issue.level === "Processed" ? "positive" : "warning"}`}>{label}</span></div>
+              <div className="issue-title"><h3>{categoryLabels.get(issue.category) ?? issue.category}</h3><span className={`badge ${issue.level === "Processed" ? "positive" : "warning"}`}>{label}</span></div>
               {issue.references.length > 0 && <div className="issue-refs">{issue.references.slice(0, 6).join(" · ")}
```

`lib/pipeline.ts`

```diff
@@ -85,3 +85,3 @@
         level: "Processed", category: "Duplicate filing", references: [id],
-        finding: `${group.length} rows describe the same filing after normalization.`,
+        finding: `${group.length} source rows describe the same filing once dates and amounts are compared in a common format.`,
         handling: "Counted the filing once and kept the original rows for inspection.",
@@ -104,4 +104,4 @@
     level: "Processed", category: "Date normalization", references: [...new Set(reformatted.map(r => r.id))],
-    finding: `Converted ${reformatted.length} DD/MM/YYYY filing ${reformatted.length === 1 ? "date" : "dates"} to ISO format.`,
-    handling: "Used calendar dates for matching and sorting. Original dates remain available in record details.",
+    finding: `Converted ${reformatted.length} filing ${reformatted.length === 1 ? "date" : "dates"} to match the other dates in the report.`,
+    handling: "Used a single date format to compare and sort filings. See the original dates in the filing details.",
   });
@@ -111,3 +111,3 @@
     finding: "Accounts include monetary amounts reported in lakhs or crores.",
-    handling: "Converted account amounts to INR while preserving reported units and leaving _inr fields as supplied.",
+    handling: "The report compares amounts in rupees. The amounts and units as filed remain in each record.",
   });
```

## Prompt:
Prepare the reviewed FileSure assessment project for public GitHub and Vercel deployment.

Before publishing:

- Inspect the complete repository structure.
- Remove temporary files, debugging logs, unnecessary assets, and unused dependencies.
- Verify that no credentials, API keys, personal information, or local machine paths are committed.
- Confirm that the original filings.json remains unchanged.
- Ensure the README accurately describes the actual architecture, data handling policies, tests, performance measurements, and known limitations.
- Ensure installation and build commands work from a clean checkout.
- Verify that the ai-chats directory exists for my genuine, unedited Markdown conversation exports.
- Confirm that the production application does not depend on localhost or unavailable external services.
- Run the complete test suite and production build one final time.

Provide exact, beginner-friendly commands for creating the public GitHub repository, pushing the project, and deploying it to Vercel.

After deployment, verify that the public URL opens without authentication and that the main features work correctly.

Do not fabricate deployment URLs, AI conversations, benchmark results, or test results. Ask for my approval before publishing.

## Response:
I’ll audit the files intended for GitHub, verify the original dataset, and test a clean install and build. I’ll prepare the deployment commands and stop for your approval before anything goes public.

The source scan found no credential patterns, personal email addresses, or absolute machine paths in the publication candidates. The filings file still matches the original byte for byte, and `ai-chats` contains only its placeholder. The clean install is running now.

`.gitignore`

```diff
@@ -8 +8,7 @@
 .vercel/
+*.log
+*.pem
+*.key
+.npmrc
+.DS_Store
+Thumbs.db
```

`README.md`

````diff
@@ -2,3 +2,3 @@
 
-An assessment prototype that turns the fictional filings of Tarangini Packaging Private Limited into a one-minute company story. It includes an overview, financial trends and an accessible table, a filing timeline, a data quality report, and a searchable source explorer. The bundled JSON is a byte-for-byte copy of the supplied file.
+An independent assessment prototype that turns the fictional filings of Tarangini Packaging Private Limited into a one-minute company story. It includes an overview, financial trends and an accessible table, a filing timeline, a data quality report, and a searchable source explorer. The bundled JSON is a byte-for-byte copy of the supplied file.
 
@@ -6,3 +6,3 @@
 
-Use Node.js 22.12 or later and npm.
+Use Node.js 22.12 or later with npm. Run these commands from the project folder.
 
@@ -13,3 +13,3 @@
 
-Open [localhost:3000](http://localhost:3000/). To build the static site and optionally serve it locally with Python 3:
+Open [localhost:3000](http://localhost:3000/) for development. Build the production site with:
 
@@ -17,5 +17,6 @@
 npm run build
-python -m http.server 4173 --bind 127.0.0.1 --directory out
 ```
 
+Next.js exports the site to `out/`. The production app serves static HTML, CSS, JavaScript and the bundled fictional dataset. It needs no server process, runtime APIs, external fonts, authentication or environment variables. The npm registry is used during installation. A local upload is read and processed in the browser and is lost on page reload.
+
 ## Implementation
@@ -26,3 +27,3 @@
 - **`lib/financials.ts`** selects effective accounts, fills the financial-year index, calculates consecutive-year revenue growth and flags anomalies. The overview and narrative read from the resulting model.
-- Charts, the explorer, the timeline and the quality report paginate longer series or histories. Uploads are read locally and reset on reload. The limits are 5 MB per file and 20,000 filing rows. A failed root validation keeps the current dashboard available.
+- Charts, the explorer, the timeline and the quality report paginate longer series or histories. The upload limits are 5 MiB per file and 20,000 filing rows. A failed upload leaves the current dataset in view.
 - The purple-and-white overview puts reported figures and a one-minute filing summary before the financial charts. Amber labels identify figures and filing events that need review.
@@ -50,2 +51,8 @@
 
+## Performance and limitations
+
+- The filing explorer preformats search terms once per dataset and renders eight filings per page. In one local Node.js 24.14.1 microbenchmark using 20,000 synthetic filings and ten successive ID queries, repeated search formatting took 888 ms. The same queries took 38 ms after a 119 ms one-time index build, with matching result counts. These are isolated search timings. Browser upload, rendering and device performance were outside that measurement.
+- The revenue rule flags a specific drop-and-rebound pattern and can miss other anomalies. The loan check uses filing dates and matching lender and amount fields as evidence. It cannot identify a particular loan or establish repayment status.
+- Coverage is limited to the supplied records. The project does not verify filings against MCA or infer missing compliance events. The assessment used Edge desktop and responsive emulation. A physical-device or screen-reader audit was outside that review.
+
 ## Verification
@@ -53,2 +60,3 @@
 ```sh
+npm ci
 npm test
@@ -61,3 +69,3 @@
 
-Local verification used Node.js 24.14.1. All 32 Vitest tests passed, including direct checks for `S1081`, `S1171`, preservation of source anomalies, and separate same-value loans. ESLint, TypeScript checking and the production build passed. Microsoft Edge was inspected at 320, 375, 768, 1024 and 1440 px during development. The evaluator pass checked keyboard feedback on missing chart data, empty and malformed file recovery, a valid empty filing dataset, a long unbroken company name, and paging and search with 20,000 filings.
+Microsoft Edge was inspected at 320, 375, 768, 1024 and 1440 px. The evaluator pass checked keyboard feedback on missing chart data, empty and malformed file recovery, a valid empty filing dataset, a long unbroken company name, and paging and search with 20,000 filings.
 
@@ -65,4 +73,43 @@
 
-## Prepare to publish
+## Publish after approval
+
+### 1. Review the files and push to GitHub
+
+Install Git and the [GitHub CLI](https://cli.github.com/) if needed. Use the GitHub username and the private commit email shown in [GitHub email settings](https://github.com/settings/emails) in place of the two placeholders below. The GitHub-provided noreply address keeps your personal email out of the public commit.
+
+Run this from the project folder for a first publication:
 
-After review and approval, commit the source, lockfile and original dataset to the approved GitHub repository. Add genuine conversation exports under `ai-chats/` after reviewing what they contain. Import the repository into a Vercel Hobby project, retain the Next.js framework preset and `npm run build`, and use a supported Node.js 22 or 24 version. Leave environment variables and the output directory at their defaults. Verify the sample and local file input on the resulting URL. [Vercel Git deployment guide](https://vercel.com/docs/git) · [Next.js static export guide](https://nextjs.org/docs/app/guides/static-exports)
+```powershell
+git init -b main
+git config user.name "YOUR_GITHUB_USERNAME"
+git config user.email "YOUR_GITHUB_NOREPLY_EMAIL"
+git add -- .gitignore AGENTS.md README.md app components data lib tests ai-chats/.gitkeep eslint.config.mjs next.config.ts package.json package-lock.json postcss.config.mjs tsconfig.json
+git diff --cached --stat
+git diff --cached
+```
+
+The `ai-chats/` folder is reserved for genuine, unedited Markdown conversation exports. Review each export before staging it. If an export contains private information, secrets or local file paths, keep that export out of the public repository and ask the evaluator how to share it privately. To include a reviewed export, run `git add -- ai-chats/reviewed-export.md` with its actual filename and inspect the staged diff again.
+
+Once the staged files are approved for public release, commit them, sign in through the browser, create the public repository and push `main`. Choose an unused repository name if the one below is taken. [GitHub CLI repository creation](https://cli.github.com/manual/gh_repo_create)
+
+```powershell
+git commit -m "Prepare FileSure assessment dashboard"
+gh auth login --hostname github.com --git-protocol https --web
+gh repo create filesure-company-story --public --source=. --remote=origin --push
+gh repo view --web
+```
+
+### 2. Deploy to Vercel
+
+The [Vercel import page](https://vercel.com/new) can connect the public GitHub repository and automatically deploy later pushes to `main`. Select **Next.js**, keep the repository root and default output settings, use Node.js 24, and deploy without environment variables. [Vercel Git deployment guide](https://vercel.com/docs/git)
+
+For a terminal deployment instead, run the following from the same project folder. Choose your personal scope and the current directory. Create a new project on first use or link the approved existing project. Keep the detected Next.js settings. [Vercel CLI deployment guide](https://vercel.com/docs/cli/deploy)
+
+```powershell
+npx vercel@latest login
+npx vercel@latest deploy --prod
+```
+
+### 3. Verify the public deployment
+
+Copy the project's **production domain** from Vercel's Domains settings. In Edge InPrivate or another signed-out browser, open that domain and confirm the company overview appears without a sign-in screen. Check the FY 2020–21 chart gap, search for `S1081`, open its source details, and confirm a local sample upload and reset work. Standard Protection can protect preview URLs while leaving the production domain public. [Vercel deployment protection](https://vercel.com/docs/deployment-protection)
````

`README.md`

```diff
@@ -77,3 +77,5 @@
 
-Install Git and the [GitHub CLI](https://cli.github.com/) if needed. Use the GitHub username and the private commit email shown in [GitHub email settings](https://github.com/settings/emails) in place of the two placeholders below. The GitHub-provided noreply address keeps your personal email out of the public commit.
+Install Git and the GitHub CLI if needed. On Windows, run `winget install --id GitHub.cli --source winget`, then reopen PowerShell and run `gh --version`. [GitHub CLI installation for Windows](https://github.com/cli/cli/blob/trunk/docs/install_windows.md)
+
+Use the GitHub username and the private commit email shown in [GitHub email settings](https://github.com/settings/emails) in place of the two placeholders below. The GitHub-provided noreply address keeps your personal email out of the public commit.
```

`README.md`

```diff
@@ -69,2 +69,4 @@
 
+Release verification used a clean source copy on Windows with Node.js 24.14.1 and npm 11.11.0. Installation, all 32 Vitest tests, ESLint, TypeScript and the production export passed. The exported home page contained the sample company and referenced 11 bundled assets, all present in `out/`. The pinned ESLint 9 release emitted a package-support warning at installation. A Vercel build and public access check are pending deployment.
+
 Microsoft Edge was inspected at 320, 375, 768, 1024 and 1440 px. The evaluator pass checked keyboard feedback on missing chart data, empty and malformed file recovery, a valid empty filing dataset, a long unbroken company name, and paging and search with 20,000 filings.
```

## Prompt:
continue the work

## Prompt:
continue the work

## Response:
I’ll finish checking the release preparation and confirm what remains before publication. I’ll keep the repository private until you approve publishing.

## FileSure release preparation complete

The project is ready for publication.

| Check | Actual result |
|---|---|
| Original `filings.json` | Unchanged, SHA-256 matched |
| Automated tests | 32/32 passed |
| ESLint | Passed |
| TypeScript | Passed |
| Production build | Passed |
| Clean installation | Passed |
| Production assets | All 11 checked assets present |
| External runtime services | None required |
| `ai-chats/` | Exists, ready for genuine exports |
| GitHub publication | Awaiting approval |
| Vercel deployment | Awaiting approval |

The [README](D:/company%20project/README.md) now documents the architecture, data policies, verification results, limitations and deployment instructions.

### Publish commands

Run in PowerShell after reviewing the files.

```powershell
Set-Location 'D:\company project'

git init -b main
git config user.name "YOUR_GITHUB_USERNAME"
git config user.email "YOUR_GITHUB_NOREPLY_EMAIL"

git add -- .gitignore AGENTS.md README.md app components data lib tests ai-chats/.gitkeep eslint.config.mjs next.config.ts package.json package-lock.json postcss.config.mjs tsconfig.json

git diff --cached --stat
git diff --cached
```

If GitHub CLI is missing:

```powershell
winget install --id GitHub.cli --source winget
```

After reviewing the staged files:

```powershell
git commit -m "Prepare FileSure assessment dashboard"

gh auth login --hostname github.com --git-protocol https --web

gh repo create filesure-company-story --public --source=. --remote=origin --push
```

[GitHub CLI documentation](https://cli.github.com/manual/gh_repo_create)

### Deploy to Vercel

```powershell
npx vercel@latest login
npx vercel@latest deploy --prod
```

Alternatively, import the GitHub repository through [Vercel](https://vercel.com/new).

[ Vercel deployment documentation](https://vercel.com/docs/cli/deploy)

### Remaining limitations

- No genuine AI conversation exports have been added yet.
- The pinned ESLint version produces a package-support warning during installation.
- Public deployment and signed-out browser verification remain unperformed.

**Nothing has been published.**

**Do you approve creating the public GitHub repository `filesure-company-story` and deploying it to Vercel?** Once approved, I can proceed and verify the actual public URL.

## Prompt:
give me some more idea extra add to our project to hightlight the projecct i want selected by the ccompany so give me a some ideans first

## Response:
For FileSure, I’d focus on additions that make the hiring evaluator notice your **financial reasoning, product thinking, and frontend skills**.

### My top 8 ideas

| Idea | What it adds | Impact | Effort |
|---|---|---|---|
| **1. Executive Brief** | A polished 60-second company summary with key takeaways | Very high | Low |
| **2. Financial Health Snapshot** | Explain profitability, revenue trends and consistency using transparent rules | Very high | Medium |
| **3. Year Comparison** | Select two financial years and compare revenue, profit and margins | Very high | Medium |
| **4. Evidence-linked Insights** | Click an insight to see its supporting filing and original figures | Very high | Medium |
| **5. Filing Timeline** | Interactive timeline showing revisions, duplicate filings and important events | High | Medium |
| **6. Data Confidence Panel** | Clearly explain which findings are resolved and which need verification | High | Low |
| **7. Export Company Brief** | Download or print a professional company summary | High | Medium |
| **8. Guided Demo Mode** | A short guided walkthrough for hiring evaluators | High | Low |

### My recommendation

Add these three features first.

**1. Executive Brief**

A small, natural-language summary generated locally from verified calculations.

Example

> Tarangini Packaging reported ₹11.25 crore in revenue in FY 2024–25, with a profit margin of 9.10%. The previous year's unusually low reported revenue requires verification before interpreting the rebound.

No AI API required.

**2. Year Comparison**

Allow the user to select two financial years.

- Revenue and profit side by side
- Margin differences
- Clear warnings when figures are missing or suspicious
- No misleading growth percentages

**3. Evidence-linked Insights**

Every important insight opens its supporting filing details.

For example, selecting the revised FY 2021–22 result reveals why S1171 was selected and how S1166 was superseded.

### Extra presentation improvements

- A clean, printable company brief.
- A short **About this assessment** section explaining the independent prototype.
- A polished GitHub README with real desktop and mobile screenshots.
- A 60-second demo video showing the strongest interactions.

**Avoid adding** an AI chatbot, fabricated company scores, unnecessary animations, or features requiring external APIs.

My strongest recommendation is **Executive Brief + Year Comparison + Evidence-linked Insights**. Together, they would highlight your ability to build a useful financial product with trustworthy data handling.

I haven't changed anything yet. I recommend reviewing these ideas before implementation.

## Prompt:
and i also  i need to add a hover effecct to my website

## Response:
I’ll inspect the existing styles and interactions, then add subtle hover feedback that fits the purple-and-white dashboard and also works with keyboard focus.

Added subtle **professional hover effects** to the dashboard.

- **Buttons** — slight lift and shadow.
- **Navigation** — soft purple highlight.
- **Chart cards** — refined border and shadow.
- **Filing rows** — gentle background highlight.
- **Links and filters** — clearer interactive feedback.
- **Accessibility** — reduced-motion support and touch-friendly behaviour.

**Verification passed**

- 32/32 tests
- ESLint
- TypeScript
- Production build

The existing layout and financial calculations remain unchanged. Hover effects have not been visually checked in the browser yet.

`app/globals.css`

```diff
@@ -118,3 +118,3 @@
 .chart { padding: 15px 14px 12px; background: var(--white); transition: transform .22s ease, box-shadow .22s ease, border-color .22s ease; }
-.chart:hover { transform: translateY(-3px); border-color: #cdb8d8; box-shadow: var(--shadow-md); }
+.chart:hover { border-color: #cdb8d8; box-shadow: var(--shadow-md); }
 .chart figcaption { display: flex; justify-content: space-between; align-items: center; gap: 5px; padding: 0 5px; }
@@ -271 +271,29 @@
 }
+
+/* Feedback for controls and links, with hover reserved for precise pointers. */
+.record-link, .story a, .quality-controls button, .financial-table summary,
+.search-wrap input, .select-wrap select, .brand {
+  transition: color .18s ease, background-color .18s ease, border-color .18s ease,
+    box-shadow .18s ease;
+}
+.record-link { border-radius: 6px; padding-inline: 5px; }
+.quality-controls button { border-radius: 6px 6px 0 0; }
+.financial-table summary { border-radius: 12px; }
+.search-wrap input:focus-visible, .select-wrap select:focus-visible {
+  border-color: var(--accent);
+}
+@media (hover: hover) and (pointer: fine) {
+  .record-link:hover, .quality-controls button:hover, .financial-table summary:hover {
+    background-color: var(--accent-wash);
+    color: var(--plum);
+  }
+  .story a:hover, .brand:hover { color: var(--accent); }
+  .story a:hover { text-decoration-thickness: 2px; }
+  .search-wrap input:hover, .select-wrap select:hover { border-color: #bda3cc; }
+}
+@media (prefers-reduced-motion: reduce) {
+  .button, .icon-button, .navigation a, .chart, .record-link, .story a,
+  .quality-controls button, .financial-table summary, .search-wrap input,
+  .select-wrap select, .brand { transition: none; }
+  .button:hover:not(:disabled), .icon-button:hover:not(:disabled) { transform: none; }
+}
```

`app/globals.css`

```diff
@@ -47,3 +47,3 @@
 .navigation a { transition: color .2s ease, border-color .2s ease, background .2s ease; border-radius: 7px 7px 0 0; }
-.navigation a:hover, .navigation a[aria-current="location"] { color: var(--plum); border-bottom-color: var(--accent); background: rgb(117 66 141 / 6%); }
+.navigation a[aria-current="location"] { color: var(--plum); border-bottom-color: var(--accent); background: rgb(117 66 141 / 6%); }
 .navigation a[aria-current="location"] { font-weight: 740; }
@@ -53,6 +53,4 @@
 .button, .icon-button { display: inline-flex; align-items: center; justify-content: center; gap: 7px; min-height: 40px; padding: 7px 12px; border: 1px solid var(--line); border-radius: 9px; font-weight: 700; font-size: 13px; background: var(--paper); color: var(--plum); white-space: nowrap; transition: transform .2s ease, box-shadow .2s ease, background .2s ease, border-color .2s ease; }
-.button:hover:not(:disabled), .icon-button:hover:not(:disabled) { background: var(--accent-wash); border-color: #cdb8d8; box-shadow: 0 5px 14px rgb(45 23 61 / 9%); transform: translateY(-1px); }
 .button:active:not(:disabled), .icon-button:active:not(:disabled) { transform: translateY(0); box-shadow: none; }
 .upload-button { background: linear-gradient(135deg, #815096, var(--accent)); border-color: var(--accent); color: #fff; box-shadow: 0 7px 18px rgb(117 66 141 / 24%); }
-.upload-button:hover:not(:disabled) { background: linear-gradient(135deg, #6d3a84, var(--plum)); border-color: var(--plum); }
 .icon-button { width: 40px; padding: 0; }
@@ -117,4 +115,3 @@
 .chart-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
-.chart { padding: 15px 14px 12px; background: var(--white); transition: transform .22s ease, box-shadow .22s ease, border-color .22s ease; }
-.chart:hover { border-color: #cdb8d8; box-shadow: var(--shadow-md); }
+.chart { padding: 15px 14px 12px; background: var(--white); transition: box-shadow .22s ease, border-color .22s ease; }
 .chart figcaption { display: flex; justify-content: space-between; align-items: center; gap: 5px; padding: 0 5px; }
@@ -185,3 +182,2 @@
 th { font-weight: 690; }
-tbody tr:hover { background: #f8f5fa; }
 td small { display: block; color: var(--gold); font-size: 11px; }
@@ -192,3 +188,2 @@
 .record-link { min-height: 36px; display: inline-flex; gap: 5px; align-items: center; color: var(--accent); font-size: 12px; font-weight: 750; font-variant-numeric: tabular-nums; text-align: start; overflow-wrap: anywhere; }
-.record-link:hover { text-decoration: underline; text-underline-offset: 2px; }
 .record-link svg { flex-shrink: 0; }
@@ -285,2 +280,8 @@
 @media (hover: hover) and (pointer: fine) {
+  .navigation a:hover { color: var(--plum); border-bottom-color: var(--accent); background: rgb(117 66 141 / 6%); }
+  .button:hover:not(:disabled), .icon-button:hover:not(:disabled) { background: var(--accent-wash); border-color: #cdb8d8; box-shadow: 0 5px 14px rgb(45 23 61 / 9%); transform: translateY(-1px); }
+  .upload-button:hover:not(:disabled) { background: linear-gradient(135deg, #6d3a84, var(--plum)); border-color: var(--plum); }
+  .chart:hover { border-color: #cdb8d8; box-shadow: var(--shadow-md); }
+  tbody tr:hover { background: #f8f5fa; }
+  .record-link:hover { text-decoration: underline; text-underline-offset: 2px; }
   .record-link:hover, .quality-controls button:hover, .financial-table summary:hover {
```

## Prompt:
also change the font and change the letters  sizes high light the letters and also change over all .

## Response:
I’ll improve the dashboard’s typography and visual hierarchy across the site, keeping the financial information readable on small screens.

## Prompt:
\`stop

## Response:
Stopped. I inspected the current typography and project guidance, but made no changes.



---
Powered by [ChatGPT Exporter](https://www.chatgptexporter.com)