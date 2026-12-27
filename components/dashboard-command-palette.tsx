"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Search, X } from "lucide-react";

type Section = { id: string; label: string; compactLabel?: string };

export function DashboardCommandPalette({ sections, blocked, onNavigate }: {
  sections: readonly Section[];
  blocked: boolean;
  onNavigate: (id: string) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const terms = query.toLowerCase().trim().split(/\s+/);
  const results = sections.filter(section =>
    terms.every(term => `${section.label} ${section.compactLabel ?? ""}`.toLowerCase().includes(term)),
  );

  useEffect(() => {
    function openWithShortcut(event: KeyboardEvent) {
      if (blocked || event.defaultPrevented || event.repeat || event.altKey ||
        !(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== "k") return;
      event.preventDefault();
      if (!dialog.current?.open) dialog.current?.showModal();
      input.current?.focus();
    }
    window.addEventListener("keydown", openWithShortcut);
    return () => window.removeEventListener("keydown", openWithShortcut);
  }, [blocked]);

  function goToSection(id: string) {
    dialog.current?.close();
    onNavigate(id);
  }

  return <>
    <button type="button" className="fs-btn-secondary" onClick={() => {
      dialog.current?.showModal();
      input.current?.focus();
    }} aria-keyshortcuts="Control+k Meta+k">
      <Search size={15} aria-hidden="true" /> Find a section
    </button>
    <dialog ref={dialog} className="fs-palette p-4" aria-labelledby="fs-palette-title" onClose={() => setQuery("")}>
      <div className="flex items-center justify-between gap-3 mb-3">
        <h2 id="fs-palette-title" className="font-semibold">Find a section</h2>
        <button type="button" className="p-2 rounded-lg" aria-label="Close section search" onClick={() => dialog.current?.close()}><X size={18} /></button>
      </div>
      <form onSubmit={event => {
        event.preventDefault();
        if (results[0]) goToSection(results[0].id);
      }}>
        <input ref={input} type="search" aria-label="Search dashboard sections" placeholder="Search sections" className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" value={query} onChange={event => setQuery(event.target.value)} />
      </form>
      <nav aria-label="Matching dashboard sections" className="grid gap-1 mt-3">
        {results.map(section => <a key={section.id} href={`#${section.id}`} className="flex justify-between items-center rounded-lg px-3 py-2 text-sm" onClick={event => {
          event.preventDefault();
          goToSection(section.id);
        }}>
          {section.label}<ArrowRight size={15} className="fs-arrow" aria-hidden="true" />
        </a>)}
        {results.length === 0 && <p className="px-3 py-2 text-sm text-slate-600" role="status">No matching sections.</p>}
      </nav>
    </dialog>
  </>;
}
