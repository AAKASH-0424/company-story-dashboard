"use client";

import { useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  Calendar,
  CheckCircle2,
  Download,
  FileJson,
  FileText,
  IndianRupee,
  Layers3,
  MapPin,
  Sparkles,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import {
  DEFAULT_COMPANY_DATA,
  formatFyLabel,
  formatYoY,
  TEST_PRESETS,
  type CompanyStoryData,
} from "../lib/company-story";
import { DataIssuesSection } from "./data-issues-section";
import { AnimatedAmount } from "./animated-amount";
import { DashboardCommandPalette } from "./dashboard-command-palette";
import { LoadJsonModal } from "./load-json-modal";
import { RevenueProfitChart } from "./revenue-profit-chart";
import { StoryTimeline } from "./story-timeline";
import { TopographicBackground } from "./topographic-background";
import { useDashboardSpotlight } from "./use-dashboard-spotlight";

const NAV_ITEMS = [
  { id: "overview", label: "Overview" },
  { id: "financials", label: "Financials" },
  { id: "timeline", label: "Year-by-Year Story", compactLabel: "Timeline" },
  { id: "data-problems", label: "Data Quality" },
];

export function CompanyStoryApp() {
  const [data, setData] = useState<CompanyStoryData>(DEFAULT_COMPANY_DATA);
  const [rawJson, setRawJson] = useState<string>(TEST_PRESETS.valid.json);
  const [sourceLabel, setSourceLabel] = useState<string>("Sample Dataset");
  const [modalOpen, setModalOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("overview");
  const dashboardRef = useDashboardSpotlight();

  function handleDownload() {
    const content = rawJson || TEST_PRESETS.valid.json;
    const blob = new Blob([content], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const slug = data.company.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "filings";
    a.href = url;
    a.download = `${slug}-mca-filings.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function handleLoad(nextData: CompanyStoryData, nextRaw: string, label: string) {
    setData(nextData);
    setRawJson(nextRaw);
    setSourceLabel(label);
    setActiveNav("overview");
    window.scrollTo({ top: 0 });
  }

  const latest = data.latestYear;

  return (
    <div
      ref={dashboardRef}
      className="fs-dashboard min-h-screen text-[#0F172A] flex flex-col"
    >
      <TopographicBackground />
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-[rgba(15,23,42,0.08)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0 xl:gap-6">
            <a
              href="#overview"
              onClick={() => setActiveNav("overview")}
              className="fs-nav-brand flex items-center gap-2.5 shrink-0 no-underline group"
            >
              <span className="w-9 h-9 rounded-xl bg-[#0F172A] text-white grid place-items-center shadow-sm group-hover:bg-[#059669] transition-colors">
                <Layers3 className="w-5 h-5" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-[var(--font-display)] text-lg font-bold tracking-tight text-[#0F172A]">
                  FileSure
                </span>
                <span className="text-[10px] font-medium tracking-wider uppercase text-[#059669]">
                  Company Story
                </span>
              </span>
            </a>

            <nav aria-label="Primary sections" className="hidden md:flex items-center gap-2 xl:gap-5">
              {NAV_ITEMS.map(item => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-label={item.compactLabel ? item.label : undefined}
                  aria-current={activeNav === item.id ? "location" : undefined}
                  data-active={activeNav === item.id}
                  onClick={() => setActiveNav(item.id)}
                  className="fs-nav-link"
                >
                  {item.compactLabel ? (
                    <>
                      <span className="xl:hidden">{item.compactLabel}</span>
                      <span className="hidden xl:inline">{item.label}</span>
                    </>
                  ) : item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleDownload}
              className="fs-btn-secondary !px-3 sm:!px-4"
              aria-label="Download Filings (JSON)"
              title="Download current raw filings as JSON"
            >
              <Download className="w-4 h-4 text-[#0F172A]" />
              <span className="hidden sm:inline md:hidden lg:inline">Download Filings (JSON)</span>
              <span className="sm:hidden md:inline lg:hidden">JSON</span>
            </button>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="fs-btn-primary !px-3 sm:!px-4"
              aria-label="Load / Test JSON"
            >
              <FileJson className="w-4 h-4" />
              <span className="hidden sm:inline md:hidden lg:inline">Load / Test JSON</span>
              <span className="sm:hidden md:inline lg:hidden">Test</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-10 sm:space-y-12">
        {/* Hero / Company Header */}
        <section id="overview" className="space-y-6">
          <div className="fs-card fs-card-spotlight fs-card-emphasis p-6 sm:p-8 lg:p-10 relative overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-emerald-500/8 blur-3xl pointer-events-none"
            />
            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
              <div className="lg:col-span-7 space-y-4 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] border border-emerald-200 px-3 py-1 text-xs font-semibold text-[#047857]">
                    <span className="w-2 h-2 rounded-full bg-[#059669]" />
                    {data.status}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F1F5F9] px-3 py-1 text-xs font-medium text-[#334155]">
                    {sourceLabel}
                  </span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-[#0F172A] leading-[1.12] break-words">
                  {data.company}
                </h1>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#475569]">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs sm:text-sm font-medium text-[#0F172A] bg-[#F1F5F9] px-2.5 py-1 rounded-md break-all">
                    CIN: {data.cin}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-[#059669] shrink-0" />
                    Inc. {data.incorporated}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Building2 className="w-4 h-4 text-[#059669] shrink-0" />
                    <span className="break-words">{data.industry}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#059669] shrink-0" />
                    <span className="break-words">{data.headquarters}</span>
                  </span>
                </div>

                {data.note && (
                  <p className="text-xs sm:text-sm text-[#64748B] max-w-[65ch] pt-1">
                    {data.note}
                  </p>
                )}
              </div>

              {/* 60-Second Story Card */}
              <div className="lg:col-span-5 rounded-xl bg-[#F8FAFC] border border-[rgba(15,23,42,0.08)] p-5 sm:p-6 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#059669]">
                  <Sparkles className="w-4 h-4" />
                  60-Second Company Story
                </div>

                {data.storyBullets.length > 0 ? (
                  <ul className="space-y-2.5 text-sm text-[#334155] leading-relaxed">
                    {data.storyBullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                        <span className="break-words">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-[#64748B]">
                    No filings are available to summarize yet. Open{" "}
                    <button
                      type="button"
                      onClick={() => setModalOpen(true)}
                      className="font-semibold text-[#059669] underline underline-offset-2 cursor-pointer"
                    >
                      Load / Test JSON
                    </button>{" "}
                    to inspect the sample company or load your own MCA export.
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Friendly Empty State Banner when filings === [] */}
          {data.isEmpty && (
            <div className="fs-card p-10 text-center space-y-4">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-[#F1F5F9] grid place-items-center text-[#64748B]">
                <FileText className="w-7 h-7" />
              </div>
              <div className="max-w-md mx-auto">
                <h2 className="text-xl font-bold text-[#0F172A]">No MCA filings found</h2>
                <p className="text-sm text-[#64748B] mt-1">
                  This dataset is valid but contains zero filing records. Load the Vanguard sample
                  company or paste another JSON export to generate the visual story.
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => handleLoad(DEFAULT_COMPANY_DATA, TEST_PRESETS.valid.json, "Sample Dataset")}
                  className="fs-btn-primary"
                >
                  Load Tarangini Sample
                </button>
                <button type="button" onClick={() => setModalOpen(true)} className="fs-btn-secondary">
                  Open JSON Tester
                </button>
              </div>
            </div>
          )}

          {/* 4 KPI Summary Cards */}
          {!data.isEmpty && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 tabular-nums">
              {/* KPI 1: Latest Revenue */}
              <div className="fs-card-hover fs-card-emphasis p-5 flex flex-col justify-between gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                    Latest Revenue
                  </span>
                  <span className="p-2 rounded-lg bg-[#F1F5F9] text-[#0F172A]">
                    <IndianRupee className="w-4 h-4" />
                  </span>
                </div>
                <div>
                  <p className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight">
                    <AnimatedAmount value={latest?.revenueCr} animate={data === DEFAULT_COMPANY_DATA} />
                  </p>
                  <div className="flex items-center flex-wrap gap-2 mt-1.5">
                    <span className="text-xs text-[#64748B]">
                      {latest ? formatFyLabel(latest.fy) : "—"}
                    </span>
                    {latest?.revenueYoY !== null && latest?.revenueYoY !== undefined && (
                      latest.flaggedComparison ? (
                        <a
                          href="#data-problems"
                          className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold bg-[#FFFBEB] text-[#B45309] border border-amber-200 no-underline"
                        >
                          <AlertTriangle className="w-3 h-3" />
                          YoY flagged
                        </a>
                      ) : (
                        <span
                          className={`inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                            latest.revenueYoY >= 0
                              ? "bg-[#ECFDF5] text-[#047857]"
                              : "bg-[#FEF2F2] text-[#DC2626]"
                          }`}
                        >
                          {latest.revenueYoY >= 0 ? (
                            <TrendingUp className="w-3 h-3" />
                          ) : (
                            <TrendingDown className="w-3 h-3" />
                          )}
                          {formatYoY(latest.revenueYoY)} YoY
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>

              {/* KPI 2: Latest Net Profit */}
              <div className="fs-card-hover p-5 flex flex-col justify-between gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                    Latest Net Profit
                  </span>
                  <span
                    className={`p-2 rounded-lg ${
                      latest?.isLoss
                        ? "bg-[#FEF2F2] text-[#DC2626]"
                        : "bg-[#ECFDF5] text-[#059669]"
                    }`}
                  >
                    {latest?.isLoss ? (
                      <TrendingDown className="w-4 h-4" />
                    ) : (
                      <TrendingUp className="w-4 h-4" />
                    )}
                  </span>
                </div>
                <div>
                  <p
                    className={`font-[var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight ${
                      latest?.isLoss ? "text-[#DC2626]" : "text-[#059669]"
                    }`}
                  >
                    <AnimatedAmount value={latest?.profitCr} animate={data === DEFAULT_COMPANY_DATA} />
                  </p>
                  <div className="flex items-center flex-wrap gap-2 mt-1.5">
                    {latest?.marginPct !== null && latest?.marginPct !== undefined && (
                      <span className="text-xs font-medium text-[#475569]">
                        {latest.marginPct.toFixed(1)}% margin
                      </span>
                    )}
                    {latest?.profitYoY !== null && latest?.profitYoY !== undefined && (
                      latest.flaggedComparison ? (
                        <span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold bg-[#FFFBEB] text-[#B45309] border border-amber-200">
                          Review prior FY
                        </span>
                      ) : (
                        <span
                          className={`inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                            latest.profitYoY >= 0
                              ? "bg-[#ECFDF5] text-[#047857]"
                              : "bg-[#FEF2F2] text-[#DC2626]"
                          }`}
                        >
                          {formatYoY(latest.profitYoY)} YoY
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>

              {/* KPI 3: Total Filings Analyzed */}
              <div className="fs-card-hover p-5 flex flex-col justify-between gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                    Total Filings Analyzed
                  </span>
                  <span className="p-2 rounded-lg bg-[#F1F5F9] text-[#0F172A]">
                    <FileText className="w-4 h-4" />
                  </span>
                </div>
                <div>
                  <p className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight">
                    {data.uniqueFilingCount}
                  </p>
                  <p className="text-xs text-[#64748B] mt-1.5">
                    {data.rawFilingCount} raw rows across {data.years.length} FYs
                    {data.duplicateCount > 0 ? ` (${data.duplicateCount} deduped)` : ""}
                  </p>
                </div>
              </div>

              {/* KPI 4: Data Issues Flagged & Fixed */}
              <a
                href="#data-problems"
                className="fs-card-hover p-5 flex flex-col justify-between gap-3 no-underline"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                    Issues Flagged &amp; Fixed
                  </span>
                  <span className="p-2 rounded-lg bg-[#FFFBEB] text-[#D97706]">
                    <AlertTriangle className="w-4 h-4" />
                  </span>
                </div>
                <div>
                  <p className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold text-[#D97706] tracking-tight">
                    {data.issues.length}
                  </p>
                  <p className="text-xs font-medium text-[#B45309] mt-1.5">
                    {data.issues.length > 0
                      ? <>Auto-cleaned before charting <ArrowRight className="fs-arrow inline-block size-3 align-text-bottom" aria-hidden="true" /></>
                      : "No anomalies detected"}
                  </p>
                </div>
              </a>
            </div>
          )}
        </section>

        {/* Financials Chart */}
        {!data.isEmpty && (
          <section id="financials" className="fs-scroll-reveal space-y-4">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[#0F172A]">
                Financial Trajectory
              </h2>
              <p className="text-sm text-[#64748B] mt-1">
                All annual AOC-4 filings normalized to ₹ Crores with automatic duplicate removal and
                currency conversion.
              </p>
            </div>
            <RevenueProfitChart years={data.years} />
          </section>
        )}

        {/* Year-by-Year Story Timeline */}
        {!data.isEmpty && (
          <section id="timeline" className="fs-scroll-reveal space-y-4">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[#0F172A]">
                Year-by-Year Story Timeline
              </h2>
              <p className="text-sm text-[#64748B] mt-1">
                Click any financial year to expand key milestones, filing timeliness, and underlying
                MCA forms (AOC-4, MGT-7, DIR-12, PAS-3, CHG-1).
              </p>
            </div>
            <StoryTimeline years={data.years} />
          </section>
        )}

        {/* Hidden Data Problems & How We Handled Them */}
        <section id="data-problems" className="fs-scroll-reveal">
          <DataIssuesSection issues={data.issues} />
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[rgba(15,23,42,0.08)] bg-white mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#64748B]">
          <span>
            <strong className="text-[#0F172A]">FileSure</strong> · Visual Company Story Prototype
            (fictional data for demonstration).
          </span>
          <span>All JSON parsing &amp; anomaly detection run locally in your browser.</span>
          <DashboardCommandPalette
            blocked={modalOpen}
            sections={data.isEmpty ? NAV_ITEMS.filter(item => item.id === "overview" || item.id === "data-problems") : NAV_ITEMS}
            onNavigate={id => {
              setActiveNav(id);
              window.location.hash = id;
              const section = document.getElementById(id);
              if (section) {
                section.tabIndex = -1;
                section.focus({ preventScroll: true });
              }
            }}
          />
        </div>
      </footer>

      <LoadJsonModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onLoad={handleLoad}
      />
    </div>
  );
}
