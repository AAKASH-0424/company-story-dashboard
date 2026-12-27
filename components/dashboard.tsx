"use client";

import { useRef, useState, useSyncExternalStore, type ChangeEvent } from "react";
import { Activity, AlertCircle, Building2, FileText, Layers3, ListTree, RotateCcw, ShieldCheck, Upload } from "lucide-react";
import source from "../data/filings.json";
import { MAX_FILE_BYTES } from "../lib/filings";
import { processDataset } from "../lib/pipeline";
import { FilingHistory } from "./filing-history";
import { FinancialPerformance } from "./financial-performance";
import { CompanyStory, Overview } from "./overview";
import { DataQuality } from "./quality";

const sample = processDataset(source);
if (!sample.ok) throw new Error(sample.error);
const sampleData = sample.data;

const links = [
  { id: "overview", label: "Overview", icon: Building2 },
  { id: "financials", label: "Financials", icon: Activity },
  { id: "journey", label: "Timeline", icon: ListTree },
  { id: "quality", label: "Data quality", icon: ShieldCheck },
  { id: "filings", label: "Filings", icon: FileText },
];

function subscribeToHash(listener: () => void) {
  window.addEventListener("hashchange", listener);
  return () => window.removeEventListener("hashchange", listener);
}

function currentSection() {
  const id = window.location.hash.slice(1);
  return links.some(link => link.id === id) ? id : "overview";
}

export function Dashboard() {
  const active = useSyncExternalStore(subscribeToHash, currentSection, () => "overview");
  const [view, setView] = useState({ data: sampleData, sample: true, version: 0 });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const input = useRef<HTMLInputElement>(null);

  async function upload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setError("");
    setMessage("");
    if (file.size > MAX_FILE_BYTES) {
      setError("This file exceeds 5 MB. Choose a smaller JSON file.");
      return;
    }
    setLoading(true);
    try {
      const contents = (await file.text()).replace(/^\uFEFF/, "");
      if (!contents.trim()) {
        setError("The file is empty. Choose a JSON file containing company and filing data.");
        return;
      }
      let raw: unknown;
      try { raw = JSON.parse(contents); }
      catch {
        setError("This file contains invalid JSON. Check its syntax and try again.");
        return;
      }
      const result = processDataset(raw);
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setView(previous => ({ data: result.data, sample: false, version: previous.version + 1 }));
      setMessage(`Loaded ${result.data.rawCount} filing rows from ${file.name}.`);
    } catch {
      setError("This file could not be processed. Check its format and try again.");
    } finally {
      setLoading(false);
    }
  }

  function reset() {
    setView(previous => ({ data: sampleData, sample: true, version: previous.version + 1 }));
    setError("");
    setMessage("Sample dataset restored.");
  }

  return <div className="shell">
    <a className="skip-link" href="#main">Skip to dashboard</a>
    <header className="site-header">
      <div className="frame topbar">
        <div className="topbar-label">
          <a className="brand" href="#overview"><span><Layers3 size={19} aria-hidden="true" /></span>FileSure</a>
          <span className="product-label">Company intelligence</span>
        </div>
        <div className="dataset-actions">
          {!view.sample && <button type="button" className="button reset-button" onClick={reset} disabled={loading}><RotateCcw size={16} aria-hidden="true" /> <span>Reset sample</span></button>}
          <button type="button" className="button upload-button" onClick={() => input.current?.click()} disabled={loading} title="Choose a local JSON file, up to 5 MB.">
            <Upload size={16} aria-hidden="true" /> <span>{loading ? "Reading…" : "Upload JSON"}</span>
          </button>
          <input ref={input} type="file" id="dataset-file" accept=".json,application/json" onChange={upload} hidden aria-label="Choose a local JSON file" />
        </div>
      </div>
      <div className="section-bar">
        <div className="frame section-bar-inner">
          <nav aria-label="Dashboard sections" className="navigation">
            {links.map(({ id, label, icon: Icon }) => <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}>
              <Icon size={16} aria-hidden="true" /><span>{label}</span>
            </a>)}
          </nav>
          <span className="dataset-label"><i aria-hidden="true" />{view.sample ? "Sample dataset" : "Local dataset"}</span>
        </div>
      </div>
    </header>
    <main id="main" className="frame main" tabIndex={-1}>
      {error && <div className="upload-error" role="alert"><AlertCircle size={18} aria-hidden="true" /><p>{error} The previous dataset is still displayed.</p></div>}
      <div className="sr-only" role="status">{message}</div>
      <Overview data={view.data} sample={view.sample} />
      <CompanyStory data={view.data} />
      <FinancialPerformance key={`financials-${view.version}`} years={view.data.years} />
      <FilingHistory key={`filings-${view.version}`} data={view.data}><DataQuality issues={view.data.issues} /></FilingHistory>
      <footer className="footer"><span>Independent assessment demo. Supplied data without MCA verification.</span><span>Uploaded files are processed on this device.</span></footer>
    </main>
  </div>;
}
