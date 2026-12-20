"use client";

import { useId, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { formatCompactINR, formatINR, type GrowthPoint } from "@/lib/formatINR";
import { THEME_COLORS } from "@/lib/theme";

const W = 720;
const H = 340;
const PAD = { left: 88, right: 18, top: 22, bottom: 40 };
const PLOT_W = W - PAD.left - PAD.right;
const PLOT_H = H - PAD.top - PAD.bottom;

const COLOR_VALUE = THEME_COLORS.navy;
const COLOR_INVESTED = THEME_COLORS.gold;
const COLOR_COMPARE = THEME_COLORS.emerald;
const COLOR_GRID = THEME_COLORS.hairline;

interface GrowthChartProps {
  points: GrowthPoint[];
  comparison?: { label: string; points: GrowthPoint[] };
  className?: string;
}

function niceCeil(value: number): number {
  if (value <= 0) return 1;
  const pow = Math.pow(10, Math.floor(Math.log10(value)));
  const n = value / pow;
  const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10;
  return step * pow;
}

/**
 * Interactive growth chart: portfolio value vs total invested, with an optional savings comparison line.
 * Hover, touch-drag and arrow keys all update the tooltip cleanly.
 */
export function GrowthChart({ points, comparison, className = "" }: GrowthChartProps) {
  const uid = useId().replace(/:/g, "");
  const wrapRef = useRef<HTMLDivElement>(null);
  const [hoverYear, setHoverYear] = useState<number | null>(null);

  const maxYear = Math.max(1, points[points.length - 1]?.year ?? 1);
  const peak = Math.max(
    1,
    ...points.map((p) => p.value),
    ...(comparison?.points.map((p) => p.value) ?? []),
  );
  const yMax = niceCeil(peak);

  const xFor = (year: number) => PAD.left + (year / maxYear) * PLOT_W;
  const yFor = (value: number) => PAD.top + PLOT_H - (value / yMax) * PLOT_H;

  const linePath = (series: GrowthPoint[], key: "value" | "invested") =>
    series
      .map((p, i) => `${i === 0 ? "M" : "L"}${xFor(p.year).toFixed(1)} ${yFor(p[key]).toFixed(1)}`)
      .join(" ");

  const valuePath = linePath(points, "value");
  const areaPath = `${valuePath} L${xFor(maxYear).toFixed(1)} ${yFor(0).toFixed(1)} L${xFor(0).toFixed(1)} ${yFor(0).toFixed(1)} Z`;
  const investedPath = linePath(points, "invested");
  const comparePath = comparison ? linePath(comparison.points, "value") : null;

  const yTicks = [0, 1, 2, 3, 4].map((i) => (yMax * i) / 4);
  const xStep = maxYear <= 5 ? 1 : maxYear <= 10 ? 2 : 5;
  const xTicks: number[] = [];
  for (let y = 0; y <= maxYear; y += xStep) xTicks.push(y);

  const endPoint = points[points.length - 1];
  const hover = hoverYear !== null ? points[hoverYear] : null;
  const hoverCompare = hoverYear !== null && comparison ? comparison.points[hoverYear] : null;
  const hoverXPct = hoverYear !== null ? (xFor(hoverYear) / W) * 100 : 0;

  function yearFromClientX(clientX: number): number {
    const el = wrapRef.current;
    if (!el) return 0;
    const rect = el.getBoundingClientRect();
    const vx = ((clientX - rect.left) / rect.width) * W;
    const frac = Math.min(1, Math.max(0, (vx - PAD.left) / PLOT_W));
    return Math.round(frac * maxYear);
  }

  function handlePointer(e: PointerEvent<HTMLDivElement>) {
    setHoverYear(yearFromClientX(e.clientX));
  }

  function handleLeave(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "touch") setHoverYear(null);
  }

  function handleKey(e: KeyboardEvent<HTMLDivElement>) {
    const current = hoverYear ?? maxYear;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setHoverYear(Math.min(maxYear, current + 1));
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setHoverYear(Math.max(0, current - 1));
    } else if (e.key === "Home") {
      e.preventDefault();
      setHoverYear(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setHoverYear(maxYear);
    } else if (e.key === "Escape") {
      setHoverYear(null);
    }
  }

  return (
    <figure className={`w-full ${className}`}>
      <div
        ref={wrapRef}
        role="group"
        tabIndex={0}
        aria-roledescription="interactive chart"
        aria-label={`Growth chart over ${maxYear} years. Move across the chart or use the arrow keys to read each year.`}
        onPointerDown={handlePointer}
        onPointerMove={handlePointer}
        onPointerLeave={handleLeave}
        onKeyDown={handleKey}
        onFocus={() => setHoverYear((v) => v ?? maxYear)}
        onBlur={() => setHoverYear(null)}
        className="relative aspect-[720/340] w-full cursor-crosshair touch-pan-y rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
      >
        <svg viewBox={`0 0 ${W} ${H}`} className="h-full w-full overflow-visible" role="img" aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-area`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={COLOR_VALUE} stopOpacity="0.22" />
              <stop offset="100%" stopColor={COLOR_VALUE} stopOpacity="0.01" />
            </linearGradient>
          </defs>

          {yTicks.map((tick) => (
            <g key={`y-${tick}`}>
              <line x1={PAD.left} x2={W - PAD.right} y1={yFor(tick)} y2={yFor(tick)} stroke={COLOR_GRID} strokeWidth="1" />
              <text x={PAD.left - 12} y={yFor(tick) + 4} textAnchor="end" className="fill-ink-muted text-[11px] tabular-nums">
                {formatCompactINR(tick)}
              </text>
            </g>
          ))}

          {xTicks.map((year) => (
            <text key={`x-${year}`} x={xFor(year)} y={H - PAD.bottom + 22} textAnchor="middle" className="fill-ink-muted text-[11px]">
              {`Yr ${year}`}
            </text>
          ))}

          <path d={areaPath} fill={`url(#${uid}-area)`} />
          <path d={investedPath} fill="none" stroke={COLOR_INVESTED} strokeWidth="2.2" strokeDasharray="6 6" strokeLinejoin="round" />
          {comparePath ? (
            <path d={comparePath} fill="none" stroke={COLOR_COMPARE} strokeWidth="2.5" strokeDasharray="1 7" strokeLinecap="round" />
          ) : null}
          <path d={valuePath} fill="none" stroke={COLOR_VALUE} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />

          {endPoint ? (
            <circle cx={xFor(endPoint.year)} cy={yFor(endPoint.value)} r="5" fill={COLOR_VALUE} stroke="#FFFFFF" strokeWidth="2.5" />
          ) : null}

          {hover ? (
            <g>
              <line
                x1={xFor(hoverYear ?? 0)}
                x2={xFor(hoverYear ?? 0)}
                y1={PAD.top}
                y2={PAD.top + PLOT_H}
                stroke={THEME_COLORS.ink}
                strokeOpacity="0.22"
                strokeDasharray="4 4"
              />
              <circle cx={xFor(hover.year)} cy={yFor(hover.invested)} r="4.5" fill={COLOR_INVESTED} stroke="#FFFFFF" strokeWidth="2" />
              <circle cx={xFor(hover.year)} cy={yFor(hover.value)} r="5.5" fill={COLOR_VALUE} stroke="#FFFFFF" strokeWidth="2.5" />
              {hoverCompare ? (
                <circle cx={xFor(hoverCompare.year)} cy={yFor(hoverCompare.value)} r="4.5" fill={COLOR_COMPARE} stroke="#FFFFFF" strokeWidth="2" />
              ) : null}
            </g>
          ) : null}
        </svg>

        {hover ? (
          <div
            className="pointer-events-none absolute top-2 z-10 w-56 rounded-xl border border-hairline bg-white/95 p-3 text-xs shadow-[0_18px_36px_-16px_rgba(11,31,58,0.28)] backdrop-blur-sm transition-transform duration-150 ease-out"
            style={{
              left: `${hoverXPct}%`,
              transform: hoverXPct > 62 ? "translateX(calc(-100% - 14px))" : "translateX(14px)",
            }}
          >
            <p className="font-display text-sm font-bold text-navy">Year {hover.year}</p>
            <dl className="mt-2 space-y-1.5">
              <div className="flex justify-between gap-3">
                <dt className="flex items-center gap-1.5 text-ink-muted">
                  <span className="h-2 w-2 rounded-full bg-gold" aria-hidden="true" />
                  Invested
                </dt>
                <dd className="font-semibold text-ink tabular-nums">{formatINR(hover.invested)}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="flex items-center gap-1.5 text-ink-muted">
                  <span className="h-2 w-2 rounded-full bg-navy" aria-hidden="true" />
                  Portfolio
                </dt>
                <dd className="font-semibold text-navy tabular-nums">{formatINR(hover.value)}</dd>
              </div>
              {hoverCompare && comparison ? (
                <div className="flex justify-between gap-3">
                  <dt className="flex items-center gap-1.5 text-ink-muted">
                    <span className="h-2 w-2 rounded-full bg-emerald" aria-hidden="true" />
                    {comparison.label}
                  </dt>
                  <dd className="font-semibold text-emerald-deep tabular-nums">{formatINR(hoverCompare.value)}</dd>
                </div>
              ) : null}
            </dl>
          </div>
        ) : null}
      </div>

      <figcaption className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-ink-muted">
        <span className="flex items-center gap-2">
          <span className="h-0.5 w-6 bg-navy" aria-hidden="true" /> Portfolio value
        </span>
        <span className="flex items-center gap-2">
          <span className="w-6 border-t-2 border-dashed border-gold" aria-hidden="true" /> Total invested
        </span>
        {comparison ? (
          <span className="flex items-center gap-2">
            <span className="w-6 border-t-2 border-dotted border-emerald" aria-hidden="true" /> {comparison.label}
          </span>
        ) : null}
      </figcaption>
    </figure>
  );
}
