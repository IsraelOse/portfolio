'use client';
import { useState } from 'react';
import { change, dayLabel, dollars, percent, signed, type Ticker } from '@/content/forecasts';
import { Stats } from './Stats';

const W = 640, H = 280, left = 52, right = 16, top = 16, bottom = 30;

export function ForecastExplorer({ tickers }: { tickers: Ticker[] }) {
  const [name, setName] = useState(tickers[0].ticker);
  const t = tickers.find((x) => x.ticker === name)!;
  const latest = t.forecasts.at(-1)!;
  return (
    <>
      <div className="tabs" role="group" aria-label="Choose a stock">
        {tickers.map((x) => <button key={x.ticker} type="button" aria-pressed={x.ticker === name} onClick={() => setName(x.ticker)}>{x.ticker}</button>)}
      </div>
      <div aria-live="polite">
        <Stats items={[
          { value: dollars(latest.lastClose), label: `${name} close before the forecast` },
          { value: dollars(latest.forecast), label: `forecast for ${dayLabel(latest.target)}` },
          { value: signed(change(latest)), label: 'forecast change' },
          { value: percent(latest.weight), label: 'share of the portfolio' },
        ]} />
      </div>
      <Chart key={name} data={t} />
    </>
  );
}

function Chart({ data }: { data: Ticker }) {
  const [active, setActive] = useState<number | null>(null);
  const closes = new Map(data.closes);
  const forecasts = new Map(data.forecasts.map((f) => [f.target, f.forecast]));
  const days = [...new Set([...closes.keys(), ...forecasts.keys()])].sort().slice(-45);
  const values = days.flatMap((d) => [closes.get(d), forecasts.get(d)]).filter((v) => v !== undefined);
  const low = Math.min(...values), high = Math.max(...values), pad = (high - low) * 0.08 || 1;
  const x = (i: number) => left + (i * (W - left - right)) / Math.max(1, days.length - 1);
  const y = (v: number) => top + ((high + pad - v) * (H - top - bottom)) / (high - low + 2 * pad);
  const line = (series: Map<string, number>) =>
    days.map((d, i) => [i, series.get(d)] as const).filter((p) => p[1] !== undefined).map(([i, v], n, points) => `${n && points[n - 1][0] === i - 1 ? 'L' : 'M'}${x(i).toFixed(1)} ${y(v!).toFixed(1)}`).join('');
  const ticks = [0, 1, 2, 3].map((n) => low + ((high - low) * n) / 3);
  const every = Math.ceil(days.length / 6);

  const point = (e: React.PointerEvent<SVGSVGElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const at = ((e.clientX - box.left) / box.width) * W;
    setActive(Math.max(0, Math.min(days.length - 1, Math.round(((at - left) / (W - left - right)) * (days.length - 1)))));
  };
  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!step) return;
    e.preventDefault();
    setActive((a) => Math.max(0, Math.min(days.length - 1, (a ?? days.length - 1) + (a === null ? 0 : step))));
  };
  const day = active === null ? null : days[active];
  const readout = day && [['Close', closes.get(day), 'actual'], ['Forecast', forecasts.get(day), 'forecast']] as [string, number | undefined, string][] | null;

  return (
    <figure className="forecast-chart">
      <div className="chart-legend" aria-hidden="true"><span><i className="key key-actual" />Closing price</span><span><i className="key key-forecast" />Forecast for that day</span></div>
      <div className="plot" tabIndex={0} role="group" aria-label={`${data.ticker} closing prices and forecasts. Use the left and right arrow keys to read each day.`} onKeyDown={onKeyDown} onFocus={() => setActive((a) => a ?? days.length - 1)} onBlur={() => setActive(null)}>
        <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true" onPointerMove={point} onPointerDown={point} onPointerLeave={() => setActive(null)}>
          {ticks.map((v) => <g key={v}><line x1={left} x2={W - right} y1={y(v)} y2={y(v)} className="gridline" /><text x={left - 8} y={y(v) + 4} textAnchor="end">${v.toFixed(0)}</text></g>)}
          {days.map((d, i) => (days.length - 1 - i) % every === 0 && <text key={d} x={x(i)} y={H - 8} textAnchor={i === days.length - 1 ? 'end' : 'middle'}>{dayLabel(d)}</text>)}
          {active !== null && <line x1={x(active)} x2={x(active)} y1={top} y2={H - bottom} className="crosshair" />}
          <path d={line(closes)} className="line-actual" />
          <path d={line(forecasts)} className="line-forecast" />
          {days.map((d, i) => forecasts.has(d) && <circle key={d} cx={x(i)} cy={y(forecasts.get(d)!)} r={4} className="dot-forecast" />)}
          {active !== null && closes.has(day!) && <circle cx={x(active)} cy={y(closes.get(day!)!)} r={5} className="dot-actual" />}
        </svg>
        {readout && <div className="tooltip" aria-live="polite" style={active! > days.length / 2 ? { right: `${100 - (x(active!) / W) * 100 + 2}%` } : { left: `${(x(active!) / W) * 100 + 2}%` }}>
          <p>{dayLabel(day, true)}</p>
          {readout.map(([label, value, key]) => value !== undefined && <p key={key}><i className={`key key-${key}`} /><strong>{dollars(value)}</strong> {label}</p>)}
        </div>}
      </div>
      <details>
        <summary>Show {data.ticker} forecasts as a table</summary>
        <div className="table-wrap" tabIndex={0} role="region" aria-label={`${data.ticker} forecasts`}>
          <table>
            <thead><tr><th scope="col">Day</th><th scope="col">Forecast</th><th scope="col">Actual close</th><th scope="col">Difference</th></tr></thead>
            <tbody>{data.forecasts.toReversed().map((f) => <tr key={f.target}><th scope="row">{dayLabel(f.target, true)}</th><td>{dollars(f.forecast)}</td><td>{f.actual === null ? 'Not known yet' : dollars(f.actual)}</td><td>{f.actual === null ? '' : signed(f.forecast / f.actual - 1)}</td></tr>)}</tbody>
          </table>
        </div>
      </details>
    </figure>
  );
}
