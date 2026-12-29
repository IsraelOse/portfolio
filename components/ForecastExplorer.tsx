'use client';
import { useState } from 'react';
import { change, dayLabel, dollars, percent, signed, type Ticker } from '@/content/forecasts';
import { linePath, Plot } from './Plot';
import { Stats } from './Stats';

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
  const closes = new Map(data.closes);
  const forecasts = new Map(data.forecasts.map((f) => [f.target, f.forecast]));
  const days = [...new Set([...closes.keys(), ...forecasts.keys()])].sort().slice(-45);
  const values = days.flatMap((d) => [closes.get(d), forecasts.get(d)]).filter((v) => v !== undefined);
  const read = (day: string) => [
    { key: 'actual', label: 'Close', price: closes.get(day) },
    { key: 'forecast', label: 'Forecast', price: forecasts.get(day) },
  ].flatMap(({ price, ...r }) => (price === undefined ? [] : [{ ...r, value: dollars(price) }]));

  return (
    <figure className="forecast-chart">
      <div className="chart-legend" aria-hidden="true"><span><i className="key key-actual" />Closing price</span><span><i className="key key-forecast" />Forecast for that day</span></div>
      <Plot days={days} values={values} format={(v) => `$${v.toFixed(0)}`} label={`${data.ticker} closing prices and forecasts.`} read={read}>
        {({ x, y, active }) => <>
          <path d={linePath(days, closes, x, y)} className="line-actual" />
          <path d={linePath(days, forecasts, x, y)} className="line-forecast" />
          {days.map((d, i) => forecasts.has(d) && <circle key={d} cx={x(i)} cy={y(forecasts.get(d)!)} r={4} className="dot-forecast" />)}
          {active !== null && closes.has(days[active]) && <circle cx={x(active)} cy={y(closes.get(days[active])!)} r={5} className="dot-actual" />}
        </>}
      </Plot>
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
