import { z } from "zod";
import { UNIT_FACTORS, type Filing, type Unit } from "./filings";

const text = z.string().trim().min(1);
const count = z.number().int().nonnegative().max(Number.MAX_SAFE_INTEGER);
const inr = z.number().nonnegative().max(Number.MAX_SAFE_INTEGER);

export const rootSchema = z.object({
  company: text,
  note: z.string().optional(),
  filings: z.array(z.unknown()),
});

const commonSchema = z.object({
  id: text,
  form: text,
  filed: z.string(),
  financial_year: z.string().nullish(),
  note: z.string().optional(),
});

const details: Record<string, z.ZodType> = {
  Accounts: z.object({ unit: text, revenue: z.number().nonnegative(), profit: z.number() }),
  Incorporation: z.object({ directors: z.array(text).optional(), capital_inr: inr.optional() }),
  "Annual return": z.object({ shareholders: count.optional() }),
  "Share allotment": z.object({ shares: count.optional(), raised_inr: inr.optional() }),
  "Loan registered": z.object({ lender: text.optional(), amount_inr: inr.optional() }),
  "Loan repaid": z.object({ lender: text.optional(), amount_inr: inr.optional() }),
  "Director joined": z.object({ name: text.optional() }),
  "Director left": z.object({ name: text.optional() }),
};

export function normalizeDate(value: string): string | null {
  const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  const local = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value);
  if (!iso && !local) return null;
  const [year, month, day] = iso ? iso.slice(1) : local!.slice(1).reverse();
  const y = Number(year);
  const m = Number(month);
  const d = Number(day);
  const leap = y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0);
  const days = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  if (!y || m < 1 || m > 12 || d < 1 || d > days[m - 1]) return null;
  return `${year}-${month}-${day}`;
}

export function financialYear(start: number): string {
  return `${String(start).padStart(4, "0")}-${String((start + 1) % 100).padStart(2, "0")}`;
}

export function getRawId(raw: unknown): string | null {
  if (raw && typeof raw === "object" && "id" in raw && typeof raw.id === "string") {
    return raw.id.trim() || null;
  }
  return null;
}

export function isRevisionNote(note: unknown): boolean {
  return typeof note === "string" && note.trim().toLowerCase() === "revised";
}

function scaleToInr(amount: number, factor: number): number {
  const [coefficient, exponent = "0"] = String(amount).split("e");
  return Number(`${coefficient}e${Number(exponent) + Math.log10(factor)}`);
}

export function normalizeFiling(raw: unknown, index: number): Filing | string {
  const common = commonSchema.safeParse(raw);
  if (!common.success) return common.error.issues.map(i => `${i.path.join(".") || "Filing"}: ${i.message}`).join("; ");
  const { id, form, filed, financial_year } = common.data;
  const date = normalizeDate(filed);
  if (!date) return "filed must be a valid YYYY-MM-DD or DD/MM/YYYY calendar date.";
  const year = financial_year ?? null;
  if (year !== null && (!/^\d{4}-\d{2}$/.test(year) || Number(year.slice(0, 4)) < 1 || financialYear(Number(year.slice(0, 4))) !== year)) {
    return "financial_year must be a consecutive year in YYYY-YY format.";
  }
  if (form === "Accounts" && !year) return "Accounts require a financial year.";
  const detail = Object.hasOwn(details, form) ? details[form].safeParse(raw) : null;
  if (detail && !detail.success) {
    return detail.error.issues.map(i => `${i.path.join(".")}: ${i.message}`).join("; ");
  }
  const fields = raw as Record<string, unknown>;
  for (const [key, value] of Object.entries(fields)) {
    if (key.endsWith("_inr") && (typeof value !== "number" || !Number.isFinite(value) || Math.abs(value) > Number.MAX_SAFE_INTEGER)) {
      return `${key} must be a valid amount in INR.`;
    }
  }
  const filing: Filing = { index, id, form, date, originalDate: filed, year, raw: fields, status: "Recorded" };
  if (form !== "Accounts") return filing;

  const unit = (fields.unit as string).trim().toLowerCase();
  if (!Object.hasOwn(UNIT_FACTORS, unit)) return `Unsupported monetary unit: ${String(fields.unit)}.`;
  const factor = UNIT_FACTORS[unit as Unit];
  const revenue = scaleToInr(fields.revenue as number, factor);
  const profit = scaleToInr(fields.profit as number, factor);
  if (Math.abs(revenue) > Number.MAX_SAFE_INTEGER || Math.abs(profit) > Number.MAX_SAFE_INTEGER) {
    return "Normalized monetary value exceeds the supported INR range.";
  }
  return { ...filing, unit: unit as Unit, revenue, profit };
}

export function compareFilings(a: Filing, b: Filing): number {
  if (a.date !== b.date) return a.date < b.date ? -1 : 1;
  if (a.id !== b.id) return a.id < b.id ? -1 : 1;
  return a.index - b.index;
}
