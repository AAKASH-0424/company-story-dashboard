"use client";

import { useState } from "react";
import { ChartNoAxesCombined, ChevronDown } from "lucide-react";
import {
  Bar, BarChart, CartesianGrid, Line, LineChart, ReferenceLine, ResponsiveContainer,
  Tooltip, XAxis, YAxis,
} from "recharts";
import type { AnnualPoint } from "../lib/filings";
import { formatFY, formatGrowth, formatINR, formatNumber } from "../lib/format";
import { Pagination, SectionHeading } from "./shared";

const PAGE_SIZE = 12;
const LAKH = 100_000;
const REVENUE = "#6344d4";
const POSITIVE = "#2f7d65";
const NEGATIVE = "#b04332";
const WARNING = "#8a5618";
const AXIS = "#524d63";

type ChartPoint = AnnualPoint & { revenueLakh: number | null; profitLakh: number | null };

function ChartTooltip({ active, payload }: { active?: boolean; payload?: readonly { payload?: unknown }[] }) {
  const point = payload?.[0]?.payload as ChartPoint | undefined;
  if (!active || !point) return null;
  return <div className="chart-tooltip" role="status">
    <strong>{formatFY(point.year)}</strong>
    <span>Revenue {point.revenue === null ? "unavailable" : formatINR(point.revenue)}</span>
    <span>Profit / loss {point.profit === null ? "unavailable" : formatINR(point.profit)}</span>
    {point.suspicious && <span>Reported figure flagged for review</span>}
  </div>;
}

function RevenueDot({ cx, cy, payload }: { cx?: number; cy?: number; payload?: ChartPoint }) {
  if (cx === undefined || cy === undefined || payload?.revenue == null) return null;
  if (payload.suspicious) return <rect x={cx - 4} y={cy - 4} width={8} height={8} transform={`rotate(45 ${cx} ${cy})`} fill={WARNING} stroke="white" strokeWidth={1} />;
  return <circle cx={cx} cy={cy} r={3.5} fill="white" stroke={REVENUE} strokeWidth={2} />;
}

function ProfitBar({ x, y, width, height, value, payload }: {
  x?: number; y?: number; width?: number; height?: number; value?: number; payload?: ChartPoint;
}) {
  if (x === undefined || y === undefined || width === undefined || height === undefined || !payload || payload.profit === null) return null;
  const color = payload.suspicious ? WARNING : (value ?? 0) < 0 ? NEGATIVE : POSITIVE;
  const actualY = Math.min(y, y + height);
  return <rect x={x} y={height === 0 ? actualY - 1 : actualY} width={width} height={height === 0 ? 2 : Math.abs(height)} fill={color} rx={2} />;
}

const grid = <CartesianGrid vertical={false} stroke="rgba(0, 0, 0, 0.08)" strokeDasharray="3 4" />;
const xAxis = <XAxis dataKey="year" tickFormatter={value => String(value).slice(2).replace("-", "–")}
  tick={{ fill: AXIS, fontSize: 12 }} tickLine={false} axisLine={{ stroke: "rgba(0, 0, 0, 0.12)" }}
  minTickGap={5} interval="preserveStartEnd" tickMargin={10} />;
const yAxis = <YAxis width={54} tick={{ fill: AXIS, fontSize: 12 }} tickLine={false}
  axisLine={false} tickMargin={8} tickFormatter={formatNumber} domain={[(min: number) => Math.min(0, min), (max: number) => Math.max(0, max) || 1]} />;
const chartMargin = { top: 12, right: 15, bottom: 3, left: 0 };
const tooltip = <Tooltip content={ChartTooltip} filterNull={false} cursor={{ stroke: "#8b72e8", fill: "rgba(99, 68, 212, 0.06)" }} />;

export function FinancialPerformance({ years }: { years: AnnualPoint[] }) {
  const [page, setPage] = useState(Math.max(0, Math.ceil(years.length / PAGE_SIZE) - 1));
  const visible = years.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);
  const points: ChartPoint[] = visible.map(point => ({
    ...point,
    revenueLakh: point.revenue === null ? null : point.revenue / LAKH,
    profitLakh: point.profit === null ? null : point.profit / LAKH,
  }));
  const missing = visible.filter(point => point.availability === "Missing");
  const withheld = visible.filter(point => point.availability === "Withdrawn");
  const labelYears = (items: AnnualPoint[]) => items.map(item => formatFY(item.year)).join(", ");

  return <section id="financials" aria-labelledby="financial-heading" className="dashboard-section">
    <SectionHeading id="financial-heading" title="Financial performance">Revenue and profit by financial year.</SectionHeading>
    {visible.length ? <>
      <div className="chart-grid">
        <figure className="surface chart" aria-labelledby="revenue-chart-title">
          <figcaption><h3 id="revenue-chart-title">Revenue trend</h3><span>₹ lakh</span></figcaption>
          <div className="chart-plot">
            <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 360, height: 230 }}>
              <LineChart data={points} margin={chartMargin} accessibilityLayer>
                {grid}{xAxis}{yAxis}{tooltip}
                <Line name="Revenue" dataKey="revenueLakh" type="linear" stroke={REVENUE} strokeWidth={2.5} connectNulls={false} dot={<RevenueDot />} isAnimationActive={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="chart-key"><span><i className="legend-dot revenue-dot" />Revenue</span>
            {visible.some(point => point.suspicious) && <span><i className="legend-dot flagged-dot" />Flagged figure</span>}</div>
        </figure>
        <figure className="surface chart" aria-labelledby="profit-chart-title">
          <figcaption><h3 id="profit-chart-title">Profit and loss</h3><span>₹ lakh</span></figcaption>
          <div className="chart-plot">
            <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 360, height: 230 }}>
              <BarChart data={points} margin={chartMargin} accessibilityLayer>
                {grid}{xAxis}{yAxis}{tooltip}
                <ReferenceLine y={0} stroke="#7b7086" />
                <Bar name="Profit / loss" dataKey="profitLakh" maxBarSize={32} shape={<ProfitBar />} isAnimationActive={false} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="chart-key"><span><i className="legend-dot profit-dot" />Profit above zero</span>
            <span><i className="legend-dot loss-dot" />Loss below zero</span>
            {visible.some(point => point.suspicious) && <span><i className="legend-dot flagged-dot" />Flagged figure</span>}</div>
        </figure>
      </div>
      {(missing.length > 0 || withheld.length > 0) && <p className="financial-note">
        {missing.length > 0 && <>No accounts in {labelYears(missing)}. </>}
        {withheld.length > 0 && <>Figures withheld in {labelYears(withheld)} pending verification. </>}
        Chart gaps indicate unavailable figures.
      </p>}
      <Pagination page={page} total={years.length} size={PAGE_SIZE} setPage={setPage} label="financial years" />
      <details className="surface financial-table">
        <summary><span>View financial table</span><ChevronDown size={17} aria-hidden="true" /></summary>
        <p className="table-scroll-hint">Scroll across to see every column.</p>
        <div className="table-scroll" tabIndex={0} role="region" aria-label="Financial figures in INR">
          <table>
            <caption className="sr-only">Annual financial figures in INR for the displayed financial years</caption>
            <thead><tr><th scope="col">Financial year</th><th scope="col">Revenue</th><th scope="col">Profit / loss</th><th scope="col">Revenue YoY</th><th scope="col">Source</th></tr></thead>
            <tbody>{visible.map(point => <tr key={point.year}>
              <th scope="row">{formatFY(point.year)}</th>
              <td>{point.revenue === null ? "—" : formatINR(point.revenue)}{point.suspicious && <small>Flagged</small>}</td>
              <td className={point.profit !== null && point.profit < 0 ? "loss" : undefined}>{point.profit === null ? "—" : formatINR(point.profit)}</td>
              <td>{point.growth === null ? "—" : formatGrowth(point.growth)}{point.flaggedComparison && <small>Review</small>}</td>
              <td>{point.filingId ?? (point.availability === "Missing" ? "No accounts" : "Withheld")}</td>
            </tr>)}</tbody>
          </table>
        </div>
      </details>
    </> : <div className="surface empty"><ChartNoAxesCombined size={23} /><h3>No annual accounts</h3><p>Financial charts will appear when the dataset includes account filings.</p></div>}
  </section>;
}
