"use client";

import { AlertTriangle, ArrowRight, Calculator, CalendarX2, CheckCircle2, Coins, Copy, FileDiff, GitCompareArrows, TrendingDown } from "lucide-react";
import { formatFyLabel, type DataIssueItem } from "../lib/company-story";

function issueIcon(type: DataIssueItem["type"]) {
  switch (type) {
    case "duplicate":
      return <Copy className="w-4 h-4 text-[#D97706]" />;
    case "unit":
      return <Coins className="w-4 h-4 text-[#D97706]" />;
    case "missing_profit":
      return <Calculator className="w-4 h-4 text-[#D97706]" />;
    case "invalid_date":
      return <CalendarX2 className="w-4 h-4 text-[#D97706]" />;
    case "revised":
      return <FileDiff className="w-4 h-4 text-[#059669]" />;
    case "loan_conflict":
      return <GitCompareArrows className="w-4 h-4 text-[#DC2626]" />;
    case "data_gap":
      return <CalendarX2 className="w-4 h-4 text-[#D97706]" />;
    case "unusual_revenue":
      return <TrendingDown className="w-4 h-4 text-[#DC2626]" />;
  }
}

export function DataIssuesSection({ issues }: { issues: DataIssueItem[] }) {
  return (
    <div className="fs-issues-shell p-5 sm:p-7">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div className="flex items-start gap-3">
          <div className="p-2.5 rounded-xl bg-amber-100/80 border border-amber-200 shrink-0">
            <AlertTriangle className="w-5 h-5 text-[#D97706]" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] tracking-tight">
              Hidden Data Problems &amp; How We Handled Them
            </h2>
            <p className="text-sm text-[#78350F] mt-0.5">
              Raw MCA JSON exports often contain duplicates, mixed units, revisions, missing years,
              or conflicting dates. Every detected item is normalized or flagged below.
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 self-start sm:self-center rounded-full bg-white border border-amber-300 px-3 py-1 text-xs font-semibold text-[#B45309] shrink-0 tabular-nums">
          <CheckCircle2 className="w-3.5 h-3.5 text-[#059669]" />
          {issues.length} {issues.length === 1 ? "item" : "items"} detected
        </span>
      </div>

      {issues.length === 0 ? (
        <div className="rounded-xl bg-white border border-amber-200/70 p-6 flex items-center gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#059669] shrink-0" />
          <div>
            <h3 className="text-sm font-semibold text-[#0F172A]">All clear — no anomalies detected</h3>
            <p className="text-xs text-[#64748B] mt-0.5">
              Every filing in this dataset passed duplicate, unit, chronology, and completeness checks.
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {issues.map(issue => (
            <div
              key={issue.id}
              className="fs-card-hover p-5 border-amber-200/80 flex flex-col gap-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="p-2 rounded-lg bg-[#FFFBEB] border border-amber-200 shrink-0">
                    {issueIcon(issue.type)}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-sm sm:text-base font-semibold text-[#0F172A] leading-snug">
                      {issue.title}
                    </h3>
                    <p className="text-xs text-[#64748B] font-mono break-all">
                      {formatFyLabel(issue.fy)} · {issue.srn}
                    </p>
                  </div>
                </div>
                <span
                  className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
                    issue.severity === "warning"
                      ? "bg-[#FEF2F2] text-[#DC2626] border border-red-200"
                      : "bg-[#ECFDF5] text-[#047857] border border-emerald-200"
                  }`}
                >
                  {issue.severity === "warning" ? "Review" : "Cleaned"}
                </span>
              </div>

              <div className="inline-flex flex-wrap items-center gap-2 rounded-lg bg-[#FFFBEB] border border-amber-200/80 px-3 py-2 text-xs font-medium tabular-nums">
                <span className="text-[#DC2626] line-through decoration-red-400 break-all">
                  {issue.rawValue}
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-[#D97706] shrink-0" />
                <span className="text-[#047857] font-semibold break-all">
                  {issue.cleanedValue}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                {issue.explanation}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
