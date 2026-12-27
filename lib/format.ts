import type { Unit } from "./filings";

const number = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 });
const full = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 12 });
const percentage = new Intl.NumberFormat("en-IN", { style: "percent", maximumFractionDigits: 2 });
const date = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

export const formatNumber = (amount: number) => number.format(amount);
export const formatINR = (amount: number) => `${amount < 0 ? "−" : ""}₹${full.format(Math.abs(amount))}`;
export const formatReportedAmount = (amount: number, unit: Unit) =>
  `${formatINR(amount)}${unit === "lakhs" ? " lakh" : unit === "crores" ? " crore" : ""}`;
export const formatAmount = (amount: number) => {
  const abs = Math.abs(amount);
  const prefix = amount < 0 ? "−₹" : "₹";
  if (abs >= 10_000_000) return `${prefix}${number.format(abs / 10_000_000)} cr`;
  if (abs >= 100_000) return `${prefix}${number.format(abs / 100_000)} lakh`;
  return `${prefix}${number.format(abs)}`;
};
export const formatPercent = (value: number) => percentage.format(value).replace(/^-/, "−");
export const formatGrowth = (value: number) => `${value > 0 ? "+" : ""}${formatPercent(value)}`;
export const formatDate = (value: string) => date.format(new Date(`${value}T00:00:00Z`));
export const formatFY = (value: string) => `FY ${value.replace("-", "–")}`;
