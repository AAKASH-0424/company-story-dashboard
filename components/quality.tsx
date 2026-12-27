"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, CalendarX2, CheckCircle2, Info } from "lucide-react";
import type { Issue } from "../lib/filings";
import { Pagination, SectionHeading } from "./shared";

const PAGE_SIZE = 6;
const categoryLabels = new Map([
  ["Date normalization", "Filing date formats"],
  ["Unit normalization", "Currency units"],
  ["Possible loan chronology conflict", "Loan dates may conflict"],
]);

export function DataQuality({ issues }: { issues: Issue[] }) {
  const [notes, setNotes] = useState(false);
  const [page, setPage] = useState(0);
  const { reviews, processed } = useMemo(() => ({
    reviews: issues.filter(issue => issue.level !== "Processed"),
    processed: issues.filter(issue => issue.level === "Processed"),
  }), [issues]);
  const selected = notes ? processed : reviews;
  const visible = selected.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  return <section id="quality" className="dashboard-section" aria-labelledby="quality-heading">
    <SectionHeading id="quality-heading" title="Data quality">See what needs checking and how the report handled the supplied records.</SectionHeading>
    <div className="surface quality">
      <div className="quality-controls" role="group" aria-label="Data quality view">
        <button type="button" aria-pressed={!notes} onClick={() => { setNotes(false); setPage(0); }}>Needs review <span>{reviews.length}</span></button>
        <button type="button" aria-pressed={notes} onClick={() => { setNotes(true); setPage(0); }}>Handled in report <span>{processed.length}</span></button>
      </div>
      {visible.length ? <ul className="issue-list">
        {visible.map((issue, index) => {
          const Icon = issue.level === "Review" ? AlertTriangle : issue.level === "Data gap" ? CalendarX2 : Info;
          const label = issue.level === "Processed" ? "Handled here" : issue.level === "Review" ? "Needs verification" : "Missing data";
          return <li key={index} className="issue-item">
            <span className={`issue-icon ${issue.level === "Processed" ? "accent" : "warning"}`}><Icon size={18} aria-hidden="true" /></span>
            <div className="issue-body">
              <div className="issue-title"><h3>{categoryLabels.get(issue.category) ?? issue.category}</h3><span className={`badge ${issue.level === "Processed" ? "positive" : "warning"}`}>{label}</span></div>
              {issue.references.length > 0 && <div className="issue-refs">{issue.references.slice(0, 6).join(" · ")}
                {issue.references.length > 6 && <details><summary>All {issue.references.length} references</summary><p>{issue.references.join(", ")}</p></details>}
              </div>}
              <p>{issue.finding}</p><p className="issue-handling">{issue.handling}</p>
            </div>
          </li>;
        })}
      </ul> : <div className="empty"><CheckCircle2 size={22} /><h3>{notes ? "No report adjustments" : "No gaps or warnings detected"}</h3></div>}
      <Pagination page={page} total={selected.length} size={PAGE_SIZE} setPage={setPage} label="data quality" />
    </div>
  </section>;
}
