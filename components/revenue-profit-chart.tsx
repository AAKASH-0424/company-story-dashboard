"use client";

import { useId, useState, type KeyboardEvent } from "react";
import {
  Bar,
  CartesianGrid,
  ComposedChart,
  Line,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { BarChart3 } from "lucide-react";
import { formatCr, formatFyLabel, formatYoY, type FinancialYearStory } from "../lib/company-story";

interface ChartDatum {
  fy: string;
  label: string;
  revenueCr: number | null;
  profitCr: number | null;
  revenueYoY: number | null;
  profitYoY: number | null;
  marginPct: number | null;
  isDerivedProfit: boolean;
  isGap: boolean;
  isSuspicious: boolean;
}

const chartModes = [
  { value: "combo", label: "Bars + Profit Line" },
  { value: "bars", label: "Dual Bars" },
] as const;
const chartSeries = [
  { key: "revenue", label: "Revenue (₹ Cr)", swatch: "rounded-sm bg-[#0F172A]" },
  { key: "profit", label: "Net Profit / Loss (₹ Cr)", swatch: "rounded-full bg-[#059669]" },
] as const;

function CustomTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: readonly { payload?: unknown }[];
}) {
  const d = payload?.[0]?.payload as ChartDatum | undefined;
  if (!active || !d) return null;

  return (
    <div className="fs-chart-tooltip fs-reveal tabular-nums">
      <p className="font-semibold text-sm text-[#0F172A] mb-2">{formatFyLabel(d.fy)}</p>
      <div className="space-y-1.5 text-xs">
        <div className="flex items-center justify-between gap-4">
          <span className="flex items-center gap-1.5 text-[#334155]">
            <span className="inline-block w-2.5 h-2.5 rounded-sm bg-[#0F172A]" />
            Revenue
          </span>
          <span className="font-semibold text-[#0F172A]">
            {formatCr(d.revenueCr)}
            {d.revenueYoY !== null && (
              <span
                className={`ml-1.5 font-medium ${
                  d.revenueYoY >= 0 ? "text-[#059669]" : "text-[#DC2626]"
                }`}
              >
                ({formatYoY(d.revenueYoY)})
              </span>
            )}
          </span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="flex items-center gap-1.5 text-[#334155]">
            <span className="inline-block w-2.5 h-2.5 rounded-sm bg-[#059669]" />
            Net Profit
          </span>
          <span
            className={`font-semibold ${
              d.profitCr !== null && d.profitCr < 0 ? "text-[#DC2626]" : "text-[#059669]"
            }`}
          >
            {formatCr(d.profitCr)}
            {d.profitYoY !== null && (
              <span
                className={`ml-1.5 font-medium ${
                  d.profitYoY >= 0 ? "text-[#059669]" : "text-[#DC2626]"
                }`}
              >
                ({formatYoY(d.profitYoY)})
              </span>
            )}
          </span>
        </div>
        {d.marginPct !== null && (
          <div className="flex items-center justify-between gap-4 pt-1 border-t border-slate-100 text-[#64748B]">
            <span>Net Margin</span>
            <span className="font-medium text-[#0F172A]">{d.marginPct.toFixed(1)}%</span>
          </div>
        )}
        {d.isGap && (
          <p className="pt-1 text-[11px] font-medium text-[#D97706]">
            No annual accounts supplied for this year
          </p>
        )}
        {d.isSuspicious && (
          <p className="pt-1 text-[11px] font-medium text-[#DC2626]">
            ⚠ Unusual drop &amp; rebound — verify source unit
          </p>
        )}
        {d.isDerivedProfit && (
          <p className="pt-1 text-[11px] font-medium text-[#D97706]">
            * Profit derived from Revenue − Expenses
          </p>
        )}
      </div>
    </div>
  );
}

export function RevenueProfitChart({ years }: { years: FinancialYearStory[] }) {
  const [view, setView] = useState<"combo" | "bars">("combo");
  const [series, setSeries] = useState<"revenue" | "profit" | null>(null);
  const chartId = useId();

  function handleTabKeys(event: KeyboardEvent<HTMLDivElement>) {
    const index = view === "combo" ? 0 : 1;
    let next: number;
    switch (event.key) {
      case "ArrowRight":
      case "ArrowLeft":
        next = 1 - index;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    setView(chartModes[next].value);
    event.currentTarget.querySelectorAll<HTMLButtonElement>("button")[next]?.focus();
  }

  const data: ChartDatum[] = years
    .filter(y => y.fy !== "Unassigned")
    .map(y => ({
      fy: y.fy,
      label: y.fy.replace(/^(\d{4})-(\d{2})$/, "FY$2"),
      revenueCr: y.revenueCr,
      profitCr: y.profitCr,
      revenueYoY: y.revenueYoY,
      profitYoY: y.profitYoY,
      marginPct: y.marginPct,
      isDerivedProfit: y.isDerivedProfit,
      isGap: y.isGap,
      isSuspicious: y.isSuspicious,
    }));

  if (data.length === 0) {
    return (
      <div className="fs-card p-8 text-center">
        <BarChart3 className="w-8 h-8 mx-auto text-[#64748B] mb-2" />
        <h3 className="text-base font-semibold text-[#0F172A]">No financial chart data</h3>
        <p className="text-sm text-[#64748B] mt-1">
          Load a dataset containing AOC-4 revenue and profit figures to visualize trends.
        </p>
      </div>
    );
  }

  return (
    <div className="fs-card fs-card-spotlight fs-chart p-5 sm:p-6" data-series={series ?? undefined}>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <h3 className="text-lg font-semibold text-[#0F172A]">Revenue vs. Net Profit</h3>
          <p className="text-sm text-[#64748B]">
            Year-by-year performance normalized to <span className="font-medium text-[#0F172A]">₹ Crores</span>
          </p>
        </div>
        <div
          className="inline-flex items-center gap-4 border-b border-[rgba(15,23,42,0.08)]"
          role="tablist"
          aria-label="Chart display mode"
          onKeyDown={handleTabKeys}
        >
          {chartModes.map(mode => (
            <button
              key={mode.value}
              id={`${chartId}-${mode.value}`}
              type="button"
              role="tab"
              aria-selected={view === mode.value}
              aria-controls={chartId}
              tabIndex={view === mode.value ? 0 : -1}
              data-active={view === mode.value}
              onClick={() => setView(mode.value)}
              className="fs-nav-link"
            >
              {mode.label}
            </button>
          ))}
        </div>
      </div>

      <div id={chartId} role="tabpanel" aria-labelledby={`${chartId}-${view}`} className="w-full h-[300px] sm:h-[340px] tabular-nums">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data} margin={{ top: 12, right: 12, bottom: 4, left: 0 }}>
            <CartesianGrid vertical={false} stroke="rgba(15, 23, 42, 0.06)" strokeDasharray="3 4" />
            <XAxis
              dataKey="fy"
              tickFormatter={v => `FY${String(v).slice(-2)}`}
              tick={{ fill: "#64748B", fontSize: 12, fontWeight: 500 }}
              axisLine={{ stroke: "rgba(15, 23, 42, 0.1)" }}
              tickLine={false}
              tickMargin={10}
            />
            <YAxis
              width={56}
              tickFormatter={v => `₹${v}`}
              tick={{ fill: "#64748B", fontSize: 12, fontWeight: 500 }}
              axisLine={false}
              tickLine={false}
              tickMargin={6}
            />
            <Tooltip content={CustomTooltip} cursor={{ fill: "rgba(5, 150, 105, 0.06)" }} animationDuration={220} />
            <ReferenceLine y={0} stroke="rgba(15, 23, 42, 0.2)" />
            <Bar
              dataKey="revenueCr"
              name="Revenue (₹ Cr)"
              className="fs-plot-revenue"
              fill="#0F172A"
              activeBar={{ fill: "#334155", stroke: "#0F172A", strokeWidth: 1.5 }}
              animationDuration={240}
              radius={[6, 6, 0, 0]}
              maxBarSize={42}
            />
            {view === "bars" ? (
              <Bar
                dataKey="profitCr"
                name="Net Profit (₹ Cr)"
                className="fs-plot-profit"
                fill="#059669"
                activeBar={{ fill: "#047857", stroke: "#047857", strokeWidth: 1.5 }}
                animationDuration={240}
                radius={[6, 6, 0, 0]}
                maxBarSize={42}
              />
            ) : (
              <Line
                type="monotone"
                dataKey="profitCr"
                name="Net Profit (₹ Cr)"
                className="fs-plot-profit"
                stroke="#059669"
                animationDuration={240}
                strokeWidth={3}
                dot={{ r: 5, fill: "#FFFFFF", stroke: "#059669", strokeWidth: 2.5 }}
                activeDot={{ r: 7, fill: "#059669", stroke: "#FFFFFF", strokeWidth: 2 }}
              />
            )}
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-4 pt-4 border-t border-[rgba(15,23,42,0.06)] text-xs font-medium text-[#64748B]">
        {chartSeries.map(item => (
          <button
            key={item.key}
            type="button"
            className="fs-legend-item inline-flex items-center gap-2"
            aria-pressed={series === item.key}
            onClick={() => setSeries(previous => previous === item.key ? null : item.key)}
          >
            <span className={`w-3 h-3 ${item.swatch}`} aria-hidden="true" />
            {item.label}
          </button>
        ))}
        <span className="ml-auto text-[11px]">Point to, tap, or use arrow keys on the chart for values</span>
      </div>
    </div>
  );
}
