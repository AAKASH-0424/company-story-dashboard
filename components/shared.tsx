import { ChevronLeft, ChevronRight, FileText, Landmark, Building2, BookOpen, Coins, UserRoundMinus, UserRoundPlus } from "lucide-react";
import type { ReactNode } from "react";
import type { FilingStatus } from "../lib/filings";

export const statusStyle: Record<FilingStatus, string> = {
  Recorded: "neutral", Effective: "positive", Revised: "accent", Superseded: "neutral",
  Duplicate: "neutral", Conflict: "warning", Quarantined: "warning",
};

export function FilingIcon({ form, size = 17 }: { form: string; size?: number }) {
  const props = { size, "aria-hidden": true } as const;
  switch (form) {
    case "Incorporation": return <Building2 {...props} />;
    case "Accounts": return <BookOpen {...props} />;
    case "Share allotment": return <Coins {...props} />;
    case "Loan registered":
    case "Loan repaid": return <Landmark {...props} />;
    case "Director joined": return <UserRoundPlus {...props} />;
    case "Director left": return <UserRoundMinus {...props} />;
    default: return <FileText {...props} />;
  }
}

export function SectionHeading({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return <header className="section-heading"><h2 id={id}>{title}</h2><p>{children}</p></header>;
}

export function Pagination({ page, total, size, setPage, label }: {
  page: number; total: number; size: number; setPage: (page: number) => void; label: string;
}) {
  const last = Math.max(0, Math.ceil(total / size) - 1);
  if (last < 1) return null;
  return <nav className="pagination" aria-label={`${label} pagination`}>
    <span aria-live="polite">{page * size + 1}–{Math.min((page + 1) * size, total)} of {total}</span>
    <div>
      <button className="icon-button" type="button" aria-label={`Previous ${label} page`} disabled={page === 0} onClick={() => setPage(page - 1)}><ChevronLeft size={18} /></button>
      <button className="icon-button" type="button" aria-label={`Next ${label} page`} disabled={page === last} onClick={() => setPage(page + 1)}><ChevronRight size={18} /></button>
    </div>
  </nav>;
}
