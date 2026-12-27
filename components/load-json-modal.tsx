"use client";

import { useCallback, useEffect, useRef, useState, type ChangeEvent } from "react";
import {
  AlertCircle,
  CheckCircle2,
  FileJson,
  FileWarning,
  Maximize2,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import {
  parseCompanyFilings,
  TEST_PRESETS,
  type CompanyStoryData,
} from "../lib/company-story";

interface LoadJsonModalProps {
  open: boolean;
  onClose: () => void;
  onLoad: (data: CompanyStoryData, rawJson: string, sourceLabel: string) => void;
}

export function LoadJsonModal({ open, onClose, onLoad }: LoadJsonModalProps) {
  const [text, setText] = useState<string>(TEST_PRESETS.valid.json);
  const [error, setError] = useState<string>("");
  const [successNote, setSuccessNote] = useState<string>("");
  const [reading, setReading] = useState(false);
  const readVersion = useRef(0);
  const fileRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeDialog = useCallback(() => {
    readVersion.current += 1;
    setReading(false);
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") closeDialog();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, closeDialog]);

  if (!open) return null;

  function tryParseAndLoad(rawString: string, label: string) {
    setError("");
    setSuccessNote("");
    const trimmed = rawString.trim();

    if (!trimmed) {
      // Friendly empty state dataset
      onLoad(
        {
          company: "No Company Loaded",
          cin: "—",
          incorporated: "—",
          status: "Empty Input",
          industry: "—",
          headquarters: "—",
          note: "Empty JSON input was provided. Use the Load / Test JSON modal to load a valid company or run another edge-case preset.",
          rawFilingCount: 0,
          uniqueFilingCount: 0,
          duplicateCount: 0,
          filings: [],
          years: [],
          issues: [],
          latestYear: null,
          peakYear: null,
          storyBullets: [],
          isEmpty: true,
        },
        "",
        "Empty Input Test",
      );
      closeDialog();
      return;
    }

    let parsed: unknown;
    try {
      parsed = JSON.parse(trimmed);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Invalid JSON syntax.";
      setError(`JSON Parse Error: ${msg} — The current dashboard remains safely intact.`);
      return;
    }

    const result = parseCompanyFilings(parsed);
    if (!result.ok) {
      setError(`Validation Error: ${result.error}`);
      return;
    }

    setSuccessNote(`Parsed ${result.data.uniqueFilingCount} filings cleanly.`);
    onLoad(result.data, trimmed, label);
    closeDialog();
  }

  function applyPreset(key: keyof typeof TEST_PRESETS) {
    if (reading) return;
    const preset = TEST_PRESETS[key];
    setText(preset.json);
    setError("");
    setSuccessNote("");
    if (key === "invalid") {
      // Show the error right inside the modal without crashing!
      try {
        JSON.parse(preset.json);
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Syntax error.";
        setError(`Invalid / Broken JSON loaded for preview: ${msg}. Try clicking "Parse & Load" to verify safe handling.`);
      }
      return;
    }
    tryParseAndLoad(preset.json, preset.label);
  }

  async function handleFile(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const version = ++readVersion.current;
    setReading(true);
    setError("");
    setSuccessNote("");
    try {
      const content = (await file.text()).replace(/^\uFEFF/, "");
      if (version !== readVersion.current) return;
      setText(content);
      tryParseAndLoad(content, file.name);
    } catch {
      if (version === readVersion.current) setError("The file could not be read. Choose the file again to retry.");
    } finally {
      if (version === readVersion.current) setReading(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F172A]/50 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="load-json-title"
      onClick={e => {
        if (e.target === e.currentTarget) closeDialog();
      }}
    >
      <div
        ref={dialogRef}
        className="fs-reveal w-full max-w-2xl max-h-[90vh] flex flex-col bg-white rounded-2xl border border-[rgba(15,23,42,0.1)] shadow-2xl overflow-hidden"
      >
        <div className="px-6 py-4 border-b border-[rgba(15,23,42,0.08)] flex items-start justify-between gap-4">
          <div>
            <h2 id="load-json-title" className="text-lg font-bold text-[#0F172A] flex items-center gap-2">
              <FileJson className="w-5 h-5 text-[#059669]" />
              Load / Test MCA Filings JSON
            </h2>
            <p className="text-xs text-[#64748B] mt-0.5">
              Paste raw JSON, upload a local `.json` file, or run one of the 4 reviewer edge-case presets.
            </p>
          </div>
          <button
            type="button"
            onClick={closeDialog}
            aria-label="Close modal"
            className="p-2 rounded-lg text-[#64748B] hover:text-[#0F172A] hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-5">
          {/* 4 Quick-Test Buttons */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B] mb-2.5">
              Quick Edge-Case Tests
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => applyPreset("valid")}
                disabled={reading}
                className="fs-btn-secondary justify-start !px-3.5 !py-2.5 !text-left"
              >
                <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0" />
                <span className="truncate">1. Valid Sample Company</span>
              </button>
              <button
                type="button"
                onClick={() => applyPreset("empty")}
                disabled={reading}
                className="fs-btn-secondary justify-start !px-3.5 !py-2.5 !text-left"
              >
                <Trash2 className="w-4 h-4 text-[#64748B] shrink-0" />
                <span className="truncate">2. Empty Input</span>
              </button>
              <button
                type="button"
                onClick={() => applyPreset("invalid")}
                disabled={reading}
                className="fs-btn-secondary justify-start !px-3.5 !py-2.5 !text-left"
              >
                <FileWarning className="w-4 h-4 text-[#DC2626] shrink-0" />
                <span className="truncate">3. Invalid / Broken JSON</span>
              </button>
              <button
                type="button"
                onClick={() => applyPreset("long")}
                disabled={reading}
                className="fs-btn-secondary justify-start !px-3.5 !py-2.5 !text-left"
              >
                <Maximize2 className="w-4 h-4 text-[#D97706] shrink-0" />
                <span className="truncate">4. Very Long Input (33 filings)</span>
              </button>
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-xl bg-[#FEF2F2] border border-red-200 p-3.5 flex items-start gap-2.5 text-xs text-[#991B1B]"
            >
              <AlertCircle className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
              <p className="leading-relaxed break-words">{error}</p>
            </div>
          )}

          {successNote && (
            <div className="rounded-xl bg-[#ECFDF5] border border-emerald-200 p-3.5 flex items-center gap-2 text-xs text-[#047857]">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{successNote}</span>
            </div>
          )}

          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <label htmlFor="raw-json-textarea" className="text-xs font-semibold text-[#0F172A]">
                Raw MCA Filings JSON
              </label>
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                disabled={reading}
                className="inline-flex items-center gap-1.5 rounded-sm text-xs font-semibold text-[#059669] hover:text-[#047857] cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" />
                Upload .json file
              </button>
              <input
                ref={fileRef}
                type="file"
                accept=".json,application/json"
                onChange={handleFile}
                className="hidden"
              />
            </div>
            <div className="relative" aria-busy={reading}>
            <textarea
              id="raw-json-textarea"
              value={text}
              readOnly={reading}
              onChange={e => setText(e.target.value)}
              spellCheck={false}
              rows={9}
              placeholder="Paste raw MCA filings JSON here..."
              className="w-full rounded-xl border border-[rgba(15,23,42,0.12)] bg-[#F8FAFC] p-3.5 font-mono text-xs text-[#0F172A] leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#059669]/40"
            />
            {reading && <div className="fs-skeleton absolute inset-0 rounded-xl p-4 text-sm text-slate-600" role="status">Reading JSON file…</div>}
            </div>
          </div>
        </div>

        <div className="px-6 py-4 bg-[#F8FAFC] border-t border-[rgba(15,23,42,0.08)] flex flex-wrap items-center justify-end gap-2.5">
          <button type="button" onClick={closeDialog} className="fs-btn-secondary">
            Cancel
          </button>
          <button
            type="button"
            onClick={() => tryParseAndLoad(text, "Custom JSON")}
            disabled={reading}
            className="fs-btn-primary"
          >
            Parse &amp; Load Company Story
          </button>
        </div>
      </div>
    </div>
  );
}
