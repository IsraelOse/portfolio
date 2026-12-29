'use client';
import { useState } from 'react';
import { dayLabel } from '@/content/forecasts';

export const W = 640, H = 280;
const left = 52, right = 16, top = 16, bottom = 30;

export type Reading = { key: string; label: string; value: string };

/** Three to six round numbers between the lowest and highest value. */
function roundTicks(low: number, high: number) {
  const rough = (high - low) / 4 || 1, power = 10 ** Math.floor(Math.log10(rough));
  const step = [1, 2, 5, 10].map((n) => n * power).find((s) => s >= rough)!;
  const first = Math.ceil(low / step);
  return Array.from({ length: Math.floor(high / step) - first + 1 }, (_, i) => (first + i) * step);
}

/** Frame shared by the day-by-day charts: grid, axis labels, and a readout that follows the pointer or the arrow keys. */
export function Plot({ days, values, format, label, read, inset = 0, children }: {
  days: string[]; values: number[]; format: (v: number) => string; label: string; read: (day: string) => Reading[]; inset?: number;
  children: (scale: { x: (i: number) => number; y: (v: number) => number; active: number | null }) => React.ReactNode;
}) {
  const [active, setActive] = useState<number | null>(null);
  const low = Math.min(...values), high = Math.max(...values), pad = (high - low) * 0.08 || 1;
  const width = W - left - right - 2 * inset, last = days.length - 1;
  const x = (i: number) => left + inset + (i * width) / Math.max(1, last);
  const y = (v: number) => top + ((high + pad - v) * (H - top - bottom)) / (high - low + 2 * pad);
  const ticks = roundTicks(low - pad / 2, high + pad / 2);
  const every = Math.ceil(days.length / 6);
  const clamp = (i: number) => Math.max(0, Math.min(last, i));
  const point = (e: React.PointerEvent<SVGSVGElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const at = ((e.clientX - box.left) / box.width) * W;
    setActive(clamp(Math.round(((at - left - inset) / width) * last)));
  };
  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!step) return;
    e.preventDefault();
    setActive((a) => (a === null ? last : clamp(a + step)));
  };
  return (
    <div className="plot" tabIndex={0} role="group" aria-label={`${label} Use the left and right arrow keys to read each day.`} onKeyDown={onKeyDown} onFocus={() => setActive((a) => a ?? last)} onBlur={() => setActive(null)}>
      <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true" onPointerMove={point} onPointerDown={point} onPointerLeave={() => setActive(null)}>
        {ticks.map((v) => <g key={v}><line x1={left} x2={W - right} y1={y(v)} y2={y(v)} className="gridline" /><text x={left - 8} y={y(v) + 4} textAnchor="end">{format(v)}</text></g>)}
        {days.map((d, i) => (last - i) % every === 0 && <text key={d} x={x(i)} y={H - 8} textAnchor={i === last ? 'end' : 'middle'}>{dayLabel(d)}</text>)}
        {active !== null && <line x1={x(active)} x2={x(active)} y1={top} y2={H - bottom} className="crosshair" />}
        {children({ x, y, active })}
      </svg>
      {active !== null && <div className="tooltip" aria-live="polite" style={active > days.length / 2 ? { right: `${100 - (x(active) / W) * 100 + 2}%` } : { left: `${(x(active) / W) * 100 + 2}%` }}>
        <p>{dayLabel(days[active], true)}</p>
        {read(days[active]).map((r) => <p key={r.key}><i className={`key key-${r.key}`} /><strong>{r.value}</strong> {r.label}</p>)}
      </div>}
    </div>
  );
}

/** Draws a line through the known days and leaves a gap where a day is missing. */
export function linePath(days: string[], series: Map<string, number>, x: (i: number) => number, y: (v: number) => number) {
  return days.map((d, i) => (series.has(d) ? `${i && series.has(days[i - 1]) ? 'L' : 'M'}${x(i).toFixed(1)} ${y(series.get(d)!).toFixed(1)}` : '')).join('');
}
