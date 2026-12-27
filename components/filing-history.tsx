"use client";

import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight, ChevronDown, FileSearch, Search, X } from "lucide-react";
import { type Dataset, type Filing, type FilingStatus, type RejectedRecord } from "../lib/filings";
import { formatDate, formatFY, formatINR, formatNumber } from "../lib/format";
import { FilingIcon, Pagination, SectionHeading, statusStyle } from "./shared";

type SourceEntry = { record: Filing; rejected?: never } | { record?: never; rejected: RejectedRecord };
const PAGE_SIZE = 8;

function filingDescription(record: Filing) {
  const { form, raw, year, status } = record;
  const parts: string[] = [];
  if (form === "Incorporation" && Array.isArray(raw.directors) && raw.directors.length) {
    parts.push(`Directors recorded at incorporation: ${raw.directors.join(", ")}.`);
  }
  if (form === "Accounts" && record.revenue !== undefined && record.profit !== undefined) {
    parts.push(`Revenue ${formatINR(record.revenue)} · ${record.profit < 0 ? "Loss" : "Profit"} ${formatINR(Math.abs(record.profit))}.`);
    if (status === "Superseded") parts.push("Replaced by the later revised filing.");
  }
  if (form === "Share allotment") {
    if (typeof raw.shares === "number") parts.push(`${formatNumber(raw.shares)} shares allotted.`);
    if (typeof raw.raised_inr === "number") parts.push(`${formatINR(raw.raised_inr)} raised.`);
  }
  if (form === "Director joined" || form === "Director left") {
    if (typeof raw.name === "string") parts.push(`${raw.name} ${form === "Director joined" ? "joined" : "left"} as a director.`);
  }
  if (form === "Loan registered" || form === "Loan repaid") {
    const source = [typeof raw.lender === "string" ? raw.lender : null, typeof raw.amount_inr === "number" ? formatINR(raw.amount_inr) : null].filter(Boolean);
    if (source.length) parts.push(source.join(" · ") + ".");
    parts.push(form === "Loan repaid" ? "Repayment reported in the filing." : "Registration reported in the filing.");
  }
  if (form === "Annual return" && typeof raw.shareholders === "number") {
    parts.push(`${formatNumber(raw.shareholders)} ${raw.shareholders === 1 ? "shareholder" : "shareholders"} reported.`);
  }
  return parts.join(" ") || (year ? `Filing for ${formatFY(year)}.` : "See the source record for details.");
}

function typeLabel(entry: SourceEntry): string {
  if (entry.record) return entry.record.form;
  const raw = entry.rejected.raw;
  return raw && typeof raw === "object" && "form" in raw && typeof raw.form === "string" && raw.form.trim()
    ? raw.form.trim() : "Unclassified";
}

function FilingDetails({ entry, close }: { entry: SourceEntry; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    dialog.current?.showModal();
  }, []);
  const { record, rejected } = entry;
  return <dialog ref={dialog} className="source-dialog" aria-labelledby="source-title" onClose={close}>
    <header>
      <div>
        <p className="source-kicker">{record?.id ?? rejected?.id}</p>
        <h2 id="source-title">{typeLabel(entry)}</h2>
      </div>
      <button className="icon-button" type="button" aria-label="Close record details" onClick={() => dialog.current?.close()}><X size={20} /></button>
    </header>
    {rejected && <p className="source-error">{rejected.reason}</p>}
    <div className="source-content">
      <h3>Original record</h3>
      <pre tabIndex={0}>{JSON.stringify(record?.raw ?? rejected?.raw, null, 2)}</pre>
      {record && <>
        <h3>Normalized fields</h3>
        <pre tabIndex={0}>{JSON.stringify({
          id: record.id, form: record.form, filed: record.date, financial_year: record.year, status: record.status,
          ...(record.revenue !== undefined ? { revenue_inr: record.revenue, profit_inr: record.profit } : {}),
          reported_inr_fields: Object.fromEntries(Object.entries(record.raw).filter(([key]) => key.endsWith("_inr"))),
        }, null, 2)}</pre>
      </>}
    </div>
  </dialog>;
}

export function FilingHistory({ data, children }: { data: Dataset; children: ReactNode }) {
  const [entry, setEntry] = useState<SourceEntry | null>(null);
  return <>
    <div className="records-grid">
      <Timeline events={data.events} open={record => setEntry({ record })} />
      {children}
    </div>
    <FilingExplorer data={data} open={setEntry} />
    {entry && <FilingDetails entry={entry} close={() => setEntry(null)} />}
  </>;
}

export function Timeline({ events, open }: { events: Filing[]; open: (record: Filing) => void }) {
  const [type, setType] = useState("");
  const [page, setPage] = useState(0);
  const types = useMemo(() => [...new Set(events.map(event => event.form))].sort(), [events]);
  const filtered = useMemo(() => [...events].reverse().filter(event => !type || event.form === type), [events, type]);
  const visible = filtered.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  return <section id="journey" className="dashboard-section" aria-labelledby="journey-heading">
    <div className="section-toolbar">
      <SectionHeading id="journey-heading" title="Company journey">Key events and filing milestones, most recent first.</SectionHeading>
      {events.length > 0 && <SelectType types={types} type={type} label="Filter journey by filing type" change={value => { setType(value); setPage(0); }} />}
    </div>
    {visible.length ? <div className="surface timeline">
      {visible.map((record, index) => {
        const year = record.date.slice(0, 4);
        const newYear = index === 0 || year !== visible[index - 1].date.slice(0, 4);
        return <div key={record.index} className="timeline-row">
          {newYear && <h3 className="timeline-year">{year}</h3>}
          <div className="timeline-event">
            <div className="event-icon"><FilingIcon form={record.form} /></div>
            <div className="event-text">
              <h4>{record.status === "Revised" ? "Revised accounts" : record.form}</h4>
              <p>{filingDescription(record)}</p>
              <span className="event-meta"><time dateTime={record.date}>Filed {formatDate(record.date)}</time>{record.year && <> · {formatFY(record.year)}</>}</span>
            </div>
            <button className="record-link" type="button" aria-label={`View filing ${record.id}`} onClick={() => open(record)}>{record.id}<ArrowUpRight size={13} aria-hidden="true" /></button>
          </div>
        </div>;
      })}
      <Pagination page={page} total={filtered.length} size={PAGE_SIZE} setPage={setPage} label="journey" />
    </div> : <div className="surface empty"><h3>No filing events</h3><p>Recorded events will appear here when available.</p></div>}
  </section>;
}

function SelectType({ type, types, label, change }: { type: string; types: string[]; label: string; change: (value: string) => void }) {
  const id = useId();
  return <label className="select-wrap">
    <span className="sr-only">{label}</span>
    <select id={id} value={type} onChange={event => change(event.target.value)}>
      <option value="">All filing types</option>
      {types.map(value => <option key={value} value={value}>{value}</option>)}
    </select>
    <ChevronDown size={16} aria-hidden="true" />
  </label>;
}

function FilingExplorer({ data, open }: { data: Dataset; open: (entry: SourceEntry) => void }) {
  const [search, setSearch] = useState("");
  const [type, setType] = useState("");
  const [page, setPage] = useState(0);
  const entries = useMemo<SourceEntry[]>(() => [
    ...[...data.records].reverse().map(record => ({ record })),
    ...data.rejected.map(rejected => ({ rejected })),
  ], [data]);
  const types = useMemo(() => [...new Set(entries.map(typeLabel))].sort(), [entries]);
  const searchable = useMemo(() => entries.map(entry => {
    const { record, rejected } = entry;
    const form = typeLabel(entry);
    const terms = [form, record?.id ?? rejected?.id, record?.date, record && formatDate(record.date), record?.year,
      record?.year && formatFY(record.year), record?.originalDate, record?.status ?? "Quarantined"]
      .filter((term): term is string => Boolean(term))
      .map(term => term.toLowerCase());
    return { entry, form, terms };
  }), [entries]);
  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query && !type) return entries;
    return searchable
      .filter(item => (!type || item.form === type) && (!query || item.terms.some(term => term.includes(query))))
      .map(item => item.entry);
  }, [entries, searchable, search, type]);
  const visible = filtered.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  return <section id="filings" className="dashboard-section" aria-labelledby="filings-heading">
    <SectionHeading id="filings-heading" title="Filing explorer">Search the source records and inspect how each filing was handled.</SectionHeading>
    <div className="surface explorer">
      <div className="explorer-toolbar">
        <label className="search-wrap"><Search size={17} aria-hidden="true" /><span className="sr-only">Search filings</span>
          <input type="search" id="filing-search" placeholder="Search ID, date, year or type" value={search} onChange={event => { setSearch(event.target.value); setPage(0); }} />
        </label>
        <SelectType types={types} type={type} label="Filter explorer by filing type" change={value => { setType(value); setPage(0); }} />
      </div>
      {visible.length ? <>
      <p className="table-scroll-hint">Scroll across to see every column.</p>
      <div tabIndex={0} role="region" aria-label="Filing records" className="table-scroll">
        <table>
          <caption className="sr-only">Filing source records</caption>
          <thead><tr><th scope="col">Filing ID</th><th scope="col">Filing type</th><th scope="col">Filed on</th><th scope="col">Financial year</th><th scope="col">Record status</th></tr></thead>
          <tbody>{visible.map(entry => {
            const { record, rejected } = entry;
            const id = record?.id ?? rejected?.id;
            const status: FilingStatus = record?.status ?? "Quarantined";
            return <tr key={record?.index ?? rejected?.index}>
              <th scope="row"><button className="record-link" type="button" onClick={() => open(entry)} aria-label={`View ${id}, ${status}`}>{id}<ArrowUpRight size={13} aria-hidden="true" /></button></th>
              <td>{typeLabel(entry)}</td>
              <td>{record ? <time dateTime={record.date}>{formatDate(record.date)}</time> : "—"}</td>
              <td>{record?.year ? formatFY(record.year) : "—"}</td>
              <td><span className={`badge ${statusStyle[status]}`}>{status}</span></td>
            </tr>;
          })}</tbody>
        </table>
      </div></> : <div className="empty" role="status"><FileSearch size={22} /><h3>{entries.length ? "No matching filings" : "No filings in this dataset"}</h3>
        <p>{entries.length ? "Try a different search or filing type." : "Load a dataset with filing records to browse them here."}</p>
      </div>}
      <Pagination page={page} total={filtered.length} size={PAGE_SIZE} setPage={setPage} label="filings" />
    </div>
  </section>;
}
