export const FILING_TYPES = [
  "Incorporation", "Accounts", "Annual return", "Share allotment",
  "Loan registered", "Loan repaid", "Director joined", "Director left",
] as const;

export const UNIT_FACTORS = { rupees: 1, lakhs: 100_000, crores: 10_000_000 };
export type Unit = keyof typeof UNIT_FACTORS;
export type FilingStatus = "Recorded" | "Effective" | "Revised" | "Superseded" | "Duplicate" | "Conflict" | "Quarantined";

export interface Filing {
  index: number;
  id: string;
  form: string;
  date: string;
  originalDate: string;
  year: string | null;
  raw: Record<string, unknown>;
  status: FilingStatus;
  unit?: Unit;
  revenue?: number;
  profit?: number;
}

export interface RejectedRecord {
  index: number;
  raw: unknown;
  id: string;
  reason: string;
}

export interface Issue {
  level: "Processed" | "Data gap" | "Review";
  category: string;
  references: string[];
  finding: string;
  handling: string;
}

export interface AnnualPoint {
  year: string;
  start: number;
  filingId: string | null;
  revenue: number | null;
  profit: number | null;
  growth: number | null;
  suspicious: boolean;
  flaggedComparison: boolean;
  availability: "Reported" | "Missing" | "Withdrawn";
}

export interface Dataset {
  company: string;
  note: string | null;
  rawCount: number;
  uniqueCount: number;
  records: Filing[];
  events: Filing[];
  rejected: RejectedRecord[];
  issues: Issue[];
  years: AnnualPoint[];
  latest: AnnualPoint | null;
  highest: AnnualPoint | null;
  margin: number | null;
  incorporated: Filing | null;
  firstDate: string | null;
  lastDate: string | null;
}

export const MAX_RECORDS = 20_000;
export const MAX_FILE_BYTES = 5 * 1024 * 1024;
