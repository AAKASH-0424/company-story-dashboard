import { ArrowDownRight, ArrowRight, ArrowUpRight, CircleAlert, FileText } from "lucide-react";
import type { PointerEvent } from "react";
import type { Dataset } from "../lib/filings";
import { formatAmount, formatDate, formatFY, formatGrowth, formatINR, formatNumber, formatPercent, formatReportedAmount } from "../lib/format";

export function Overview({ data, sample }: { data: Dataset; sample: boolean }) {
  const { latest, margin, incorporated } = data;
  const range = data.firstDate && data.lastDate ? `${formatDate(data.firstDate)} – ${formatDate(data.lastDate)}` : null;
  const growth = latest?.growth ?? null;
  const GrowthIcon = growth !== null && growth < 0 ? ArrowDownRight : ArrowUpRight;

  function highlightHeading(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || !window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--pointer-x", `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty("--pointer-y", `${event.clientY - bounds.top}px`);
  }

  return <section id="overview" aria-labelledby="company-name">
    <div className="company-heading" onPointerMove={highlightHeading}>
      <div className="company-title">
        <div className="profile-label"><FileText size={14} aria-hidden="true" /> {sample ? "Company profile" : "Local company profile"}</div>
        <h1 id="company-name">{data.company}</h1>
        <p className="dataset-note">Independent assessment demo · {sample ? "Fictional company and figures" : "Supplied local data"}</p>
        {!sample && data.note && <p className="dataset-note">{data.note}</p>}
      </div>
      {(latest || incorporated || range) && <dl className="company-meta">
        {latest && <div><dt>Latest financial year</dt><dd>{formatFY(latest.year)}</dd></div>}
        {incorporated && <div><dt>Incorporated</dt><dd>{formatDate(incorporated.date)}</dd></div>}
        {range && <div><dt>Filing history</dt><dd>{range}</dd></div>}
      </dl>}
    </div>
    <dl className="kpi-grid" aria-label="Company figures at a glance">
      <div className="kpi kpi-primary">
        <dt className="kpi-label">Annual revenue</dt>
        <dd className="kpi-value">{latest?.revenue != null ? formatAmount(latest.revenue) : "—"}</dd>
        <dd className="kpi-caption">
          {latest?.revenue != null ? formatINR(latest.revenue) : "No reported figures"}
          {growth !== null && (latest?.flaggedComparison
            ? <a className="growth-review" href="#quality"><CircleAlert size={14} aria-hidden="true" /> Growth comparison flagged</a>
            : <span><GrowthIcon size={14} aria-hidden="true" /> {formatGrowth(growth)} year over year</span>)}
        </dd>
      </div>
      <div className="kpi">
        <dt className="kpi-label">{latest?.profit != null && latest.profit < 0 ? "Annual net loss" : "Annual net profit"}</dt>
        <dd className={`kpi-value${latest?.profit != null && latest.profit < 0 ? " loss" : ""}`}>{latest?.profit != null ? formatAmount(latest.profit) : "—"}</dd>
        <dd className="kpi-caption">{latest?.profit != null ? formatINR(latest.profit) : "No reported figures"}</dd>
      </div>
      <div className="kpi">
        <dt className="kpi-label">Profit margin</dt>
        <dd className="kpi-value">{margin !== null ? formatPercent(margin) : "—"}</dd>
        <dd className="kpi-caption">{margin !== null ? "Profit ÷ revenue" : "Unavailable"}</dd>
      </div>
      <div className="kpi">
        <dt className="kpi-label">Unique filing IDs</dt>
        <dd className="kpi-value">{formatNumber(data.uniqueCount)}</dd>
        <dd className="kpi-caption">{formatNumber(data.rawCount)} records in the source</dd>
      </div>
    </dl>
  </section>;
}

export function CompanyStory({ data }: { data: Dataset }) {
  const { incorporated, latest, highest, years, events, issues } = data;
  const losses = years.filter(year => year !== latest && year.profit !== null && year.profit < 0);
  const gaps = years.filter(year => year.availability === "Missing");
  const withheld = years.filter(year => year.availability === "Withdrawn");
  const unusual = years.filter(year => year.suspicious);
  const first = years.find(year => year.revenue !== null);
  const allotments = events.filter(event => event.form === "Share allotment");
  const revised = events.findLast(event => event.status === "Revised")?.year;
  const flaggedYear = unusual.at(-1);
  const flaggedRecord = flaggedYear ? events.find(event => event.id === flaggedYear.filingId) : undefined;
  const reported = flaggedRecord?.unit && typeof flaggedRecord.raw.revenue === "number" && typeof flaggedRecord.raw.profit === "number"
    ? {
      revenue: formatReportedAmount(flaggedRecord.raw.revenue, flaggedRecord.unit),
      result: formatReportedAmount(Math.abs(flaggedRecord.raw.profit), flaggedRecord.unit),
      resultLabel: flaggedRecord.raw.profit < 0 ? "loss" : "profit",
    }
    : null;
  const loanReview = issues.some(issue => issue.category === "Possible loan chronology conflict");
  const needsReview = issues.some(issue => issue.level !== "Processed");

  function listYears(items: typeof years) {
    if (items.length > 3) return `${items.length} years between ${formatFY(items[0].year)} and ${formatFY(items.at(-1)!.year)}`;
    return new Intl.ListFormat("en-IN", { style: "long" }).format(items.map(item => formatFY(item.year)));
  }

  return <section className="story surface" aria-labelledby="story-title">
    <header><h2 id="story-title">The story in 60 seconds</h2><p>Based on the available filings</p></header>
    <div className="story-body">
      <div className="story-entry">
        <h3>Financial picture</h3>
        <p>
          {latest?.profit != null
            ? <>The company {latest.profit > 0 ? "reported a profit" : latest.profit < 0 ? "reported a loss" : "broke even"} in {formatFY(latest.year)}{highest === latest && first !== latest ? ", the strongest revenue year in these filings" : ""}. </>
            : <>No annual figures are available from these filings. </>}
          {losses.length > 0 && <>It recorded {losses.length === 1 ? "a loss" : "losses"} in {listYears(losses)}.</>}
        </p>
      </div>
      {(incorporated || allotments.length > 0 || revised) && <div className="story-entry">
        <h3>Filing milestones</h3>
        <p>
          {incorporated && <>Incorporated on {formatDate(incorporated.date)}. </>}
          {allotments.length === 1 && <>A share allotment was filed on {formatDate(allotments[0].date)}. </>}
          {allotments.length > 1 && <>The filings record {allotments.length} share allotments. </>}
          {revised && <>The {formatFY(revised)} figures come from the revised accounts.</>}
        </p>
      </div>}
      {needsReview && <div className="story-entry story-review">
        <h3><CircleAlert size={15} aria-hidden="true" /> Read with care</h3>
        <p>
          {flaggedYear && (reported
            ? <>The {formatFY(flaggedYear.year)} filing shows <strong>{reported.revenue} in revenue</strong> and a <strong>{reported.result} {reported.resultLabel}</strong>. The drop and rebound in revenue need checking. </>
            : <>The revenue change around {formatFY(flaggedYear.year)} needs checking. </>)}
          {gaps.length > 0 && <>No accounts for {listYears(gaps)} are included, leaving a gap in the charts. </>}
          {withheld.length > 0 && <>Figures for {listYears(withheld)} are pending review. </>}
          {loanReview && <>The loan dates may also conflict.</>}
          {!gaps.length && !withheld.length && !unusual.length && !loanReview && <>Some filings need verification before use.</>}
        </p>
        <a href="#quality">Review data quality <ArrowRight size={15} aria-hidden="true" /></a>
      </div>}
    </div>
  </section>;
}
