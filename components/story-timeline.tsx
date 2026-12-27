"use client";

import { useState } from "react";
import {
  AlertTriangle,
  CalendarCheck2,
  ChevronDown,
  Clock,
  FileText,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import {
  formatCr,
  formatDisplayDate,
  formatFyLabel,
  formatYoY,
  type FinancialYearStory,
} from "../lib/company-story";

function tagBadgeClass(form: string): string {
  const upper = form.toUpperCase();
  if (upper.includes("AOC-4")) return "bg-[#0F172A] text-white";
  if (upper.includes("MGT-7")) return "bg-[#F1F5F9] text-[#0F172A] border border-slate-200";
  if (upper.includes("DIR-12")) return "bg-[#ECFDF5] text-[#047857] border border-emerald-200";
  if (upper.includes("PAS-3")) return "bg-sky-50 text-sky-800 border border-sky-200";
  if (upper.includes("CHG-1")) return "bg-[#FFFBEB] text-[#B45309] border border-amber-200";
  return "bg-slate-100 text-slate-700 border border-slate-200";
}

export function StoryTimeline({ years }: { years: FinancialYearStory[] }) {
  const newestFy = years.at(-1)?.fy ?? "";
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set(newestFy ? [newestFy] : []));

  function toggle(fy: string) {
    setExpanded(prev => {
      const next = new Set(prev);
      if (next.has(fy)) next.delete(fy);
      else next.add(fy);
      return next;
    });
  }

  function expandAll() {
    setExpanded(new Set(years.map(y => y.fy)));
  }

  function collapseAll() {
    setExpanded(new Set());
  }

  if (years.length === 0) {
    return (
      <div className="fs-card p-8 text-center">
        <FileText className="w-8 h-8 mx-auto text-[#64748B] mb-2" />
        <h3 className="text-base font-semibold text-[#0F172A]">No yearly timeline available</h3>
        <p className="text-sm text-[#64748B] mt-1">
          Once filings are loaded, each financial year will appear here as an expandable story.
        </p>
      </div>
    );
  }

  const ordered = [...years].reverse();

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="text-sm text-[#64748B]">
          Showing <span className="font-semibold text-[#0F172A]">{ordered.length}</span> financial
          years (most recent first)
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={expandAll} className="fs-btn-secondary !min-h-[34px] !px-3 !py-1.5 !text-xs">
            Expand all
          </button>
          <button type="button" onClick={collapseAll} className="fs-btn-secondary !min-h-[34px] !px-3 !py-1.5 !text-xs">
            Collapse all
          </button>
        </div>
      </div>

      <div className="relative pl-6 sm:pl-8 space-y-4">
        {/* Vertical timeline rail */}
        <div
          aria-hidden="true"
          className="absolute left-[9px] sm:left-[11px] top-3 bottom-3 w-[2px] bg-slate-200"
        />

        {ordered.map(year => {
          const isOpen = expanded.has(year.fy);
          const hasIssues = year.issues.length > 0;
          const dotColor = year.isLoss
            ? "bg-[#DC2626] ring-red-100"
            : hasIssues
              ? "bg-[#D97706] ring-amber-100"
              : "bg-[#059669] ring-emerald-100";

          return (
            <article key={year.fy} className="relative">
              <span
                aria-hidden="true"
                className={`absolute -left-[22px] sm:-left-[28px] top-6 w-3.5 h-3.5 rounded-full ring-4 ${dotColor}`}
              />

              <div className="fs-card-hover overflow-hidden">
                <button
                  type="button"
                  onClick={() => toggle(year.fy)}
                  aria-expanded={isOpen}
                  className="fs-row-control w-full text-left p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-transparent border-0 cursor-pointer"
                >
                  <div className="min-w-0 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-[var(--font-display)] text-lg font-bold text-[#0F172A] tabular-nums">
                        {formatFyLabel(year.fy)}
                      </span>
                      {year.timeliness === "On time" && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] text-[#047857] px-2.5 py-0.5 text-xs font-medium">
                          <CalendarCheck2 className="w-3.5 h-3.5" />
                          On time
                        </span>
                      )}
                      {year.timeliness === "Late" && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF2F2] text-[#DC2626] px-2.5 py-0.5 text-xs font-medium">
                          <Clock className="w-3.5 h-3.5" />
                          Late filing
                        </span>
                      )}
                      {year.isGap && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#FFFBEB] text-[#B45309] border border-amber-200 px-2.5 py-0.5 text-xs font-medium">
                          Missing accounts
                        </span>
                      )}
                      {year.isSuspicious && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF2F2] text-[#DC2626] border border-red-200 px-2.5 py-0.5 text-xs font-medium">
                          Anomaly flagged
                        </span>
                      )}
                      {hasIssues && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#FFFBEB] text-[#B45309] border border-amber-200 px-2.5 py-0.5 text-xs font-medium">
                          <AlertTriangle className="w-3 h-3" />
                          {year.issues.length} {year.issues.length === 1 ? "fix" : "fixes"}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      {year.tags.map(tag => (
                        <span
                          key={tag}
                          className={`inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-semibold tracking-wide ${tagBadgeClass(tag)}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-5 shrink-0">
                    <div className="grid grid-cols-2 gap-4 text-left sm:text-right tabular-nums">
                      <div>
                        <p className="text-[11px] uppercase tracking-wider font-medium text-[#64748B]">
                          Revenue
                        </p>
                        <p className="text-sm sm:text-base font-bold text-[#0F172A]">
                          {formatCr(year.revenueCr)}
                        </p>
                        {year.revenueYoY !== null && (
                          <p
                            className={`text-[11px] font-semibold inline-flex items-center gap-0.5 ${
                              year.revenueYoY >= 0 ? "text-[#059669]" : "text-[#DC2626]"
                            }`}
                          >
                            {year.revenueYoY >= 0 ? (
                              <TrendingUp className="w-3 h-3" />
                            ) : (
                              <TrendingDown className="w-3 h-3" />
                            )}
                            {formatYoY(year.revenueYoY)}
                          </p>
                        )}
                      </div>
                      <div>
                        <p className="text-[11px] uppercase tracking-wider font-medium text-[#64748B]">
                          Profit{year.isDerivedProfit ? "*" : ""}
                        </p>
                        <p
                          className={`text-sm sm:text-base font-bold ${
                            year.isLoss ? "text-[#DC2626]" : "text-[#059669]"
                          }`}
                        >
                          {formatCr(year.profitCr)}
                        </p>
                        {year.marginPct !== null && (
                          <p className="text-[11px] font-medium text-[#64748B]">
                            {year.marginPct.toFixed(1)}% margin
                          </p>
                        )}
                      </div>
                    </div>
                    <ChevronDown
                      className={`fs-disclosure-icon w-5 h-5 text-[#64748B] ${
                        isOpen ? "rotate-180 text-[#059669]" : ""
                      }`}
                    />
                  </div>
                </button>

                {isOpen && (
                  <div className="fs-reveal border-t border-[rgba(15,23,42,0.06)] bg-[#F8FAFC]/60 p-5 space-y-4">
                    {/* Milestones */}
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-[#64748B] mb-2">
                        Key Year Milestones
                      </h4>
                      <ul className="space-y-1.5 text-sm text-[#334155]">
                        {year.milestones.map((m, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#059669] shrink-0" />
                            <span className="break-words">{m}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Raw Filings List */}
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-[#64748B] mb-2">
                        Underlying MCA Filings ({year.filings.length})
                      </h4>
                      <div className="divide-y divide-[rgba(15,23,42,0.06)] rounded-xl border border-[rgba(15,23,42,0.08)] bg-white overflow-hidden">
                        {year.filings.map(f => (
                          <div
                            key={f.key}
                            className="fs-filing-row px-4 py-3 flex flex-col sm:flex-row sm:items-start justify-between gap-2"
                          >
                            <div className="min-w-0 space-y-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <span
                                  className={`inline-flex items-center rounded px-1.5 py-0.5 text-[11px] font-semibold ${tagBadgeClass(f.form)}`}
                                >
                                  {f.form}
                                </span>
                                <span className="text-sm font-semibold text-[#0F172A]">
                                  {f.title}
                                </span>
                                <span className="text-xs font-mono text-[#64748B]">
                                  SRN: {f.srn}
                                </span>
                                {f.statusTag === "Revised" && (
                                  <span className="rounded bg-[#ECFDF5] text-[#047857] border border-emerald-200 px-1.5 py-0.5 text-[10px] font-semibold">
                                    Revised
                                  </span>
                                )}
                                {f.statusTag === "Superseded" && (
                                  <span className="rounded bg-slate-100 text-slate-600 px-1.5 py-0.5 text-[10px] font-semibold line-through">
                                    Superseded
                                  </span>
                                )}
                                {f.isSuspicious && (
                                  <span className="rounded bg-[#FEF2F2] text-[#DC2626] px-1.5 py-0.5 text-[10px] font-semibold">
                                    Verify unit
                                  </span>
                                )}
                                {f.wasUnitConverted && (
                                  <span className="rounded bg-[#FFFBEB] text-[#B45309] px-1.5 py-0.5 text-[10px] font-semibold">
                                    Converted to ₹ Cr
                                  </span>
                                )}
                                {f.wasDateCorrected && (
                                  <span className="rounded bg-[#FFFBEB] text-[#B45309] px-1.5 py-0.5 text-[10px] font-semibold">
                                    Date fixed
                                  </span>
                                )}
                                {f.isDerivedProfit && (
                                  <span className="rounded bg-[#FFFBEB] text-[#B45309] px-1.5 py-0.5 text-[10px] font-semibold">
                                    Profit derived
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-[#475569] leading-relaxed break-words">
                                {f.summary}
                              </p>
                            </div>
                            <div className="shrink-0 text-left sm:text-right text-xs tabular-nums">
                              <p className="font-medium text-[#0F172A]">
                                {formatDisplayDate(f.filedDate)}
                              </p>
                              {f.timeliness === "Late" && f.daysDiff !== null ? (
                                <p className="text-[#DC2626] font-medium">
                                  {f.daysDiff}d late
                                </p>
                              ) : f.timeliness === "On time" ? (
                                <p className="text-[#059669] font-medium">On time</p>
                              ) : null}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
