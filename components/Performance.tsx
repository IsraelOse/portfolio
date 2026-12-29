'use client';
import { dayLabel, percent, signed, type DayReturn } from '@/content/forecasts';
import { linePath, Plot, W } from './Plot';
import { Stats } from './Stats';

const grow = (days: DayReturn[], pick: (d: DayReturn) => number) => {
  let value = 1;
  return new Map(days.map((d) => [d.day, (value *= 1 + pick(d)) - 1]));
};

export function Performance({ returns }: { returns: DayReturn[] }) {
  const days = returns.map((d) => d.day);
  const byDay = new Map(returns.map((d) => [d.day, d]));
  const model = grow(returns, (d) => d.model), equal = grow(returns, (d) => d.equal);
  const end = days.at(-1)!;
  const best = returns.reduce((a, b) => (b.model > a.model ? b : a)), worst = returns.reduce((a, b) => (b.model < a.model ? b : a));
  const firstLive = returns.findIndex((d) => d.live);
  const axis = (v: number) => `${v < -0.0005 ? '−' : ''}${percent(Math.abs(v), 0)}`;
  const source = (day: string) => (byDay.get(day)!.live ? 'live' : 'backtest');
  const bar = Math.min(18, (W - 80) / days.length - 2);
  const start = (x: (i: number) => number) => firstLive > 0 && <><line x1={(x(firstLive - 1) + x(firstLive)) / 2} x2={(x(firstLive - 1) + x(firstLive)) / 2} y1={16} y2={250} className="live-start" /><text x={(x(firstLive - 1) + x(firstLive)) / 2 - 6} y={26} textAnchor="end">Live from {dayLabel(days[firstLive])}</text></>;
  const past = returns.filter((d) => !d.live), liveCount = returns.length - past.length;
  return (
    <>
      <p><strong>Backtest</strong> from {dayLabel(past[0].day)} to {dayLabel(past.at(-1)!.day, true)}{liveCount > 0 && `, then ${liveCount} live ${liveCount === 1 ? 'day' : 'days'}`}.</p>
      <Stats items={[
        { value: signed(model.get(end)!), label: `total return, model portfolio, ${returns.length} days` },
        { value: signed(equal.get(end)!), label: 'total return, equal weights' },
        { value: signed(best.model), label: `best day, ${dayLabel(best.day)}` },
        { value: signed(worst.model), label: `worst day, ${dayLabel(worst.day)}` },
      ]} />
      <figure className="forecast-chart" id="performance-chart">
        <h3>Portfolio growth</h3>
        <div className="chart-legend" aria-hidden="true"><span><i className="key key-forecast" />Model portfolio</span><span><i className="key key-actual" />Equal weights</span></div>
        <Plot days={days} values={[0, ...model.values(), ...equal.values()]} format={axis} label="Total return of the model portfolio and of equal weights." read={(d) => [
          { key: 'forecast', label: `Model portfolio (${source(d)})`, value: signed(model.get(d)!) },
          { key: 'actual', label: 'Equal weights', value: signed(equal.get(d)!) },
        ]}>
          {({ x, y, active }) => <>
            <line x1={x(0)} x2={x(days.length - 1)} y1={y(0)} y2={y(0)} className="zero" />
            {start(x)}
            <path d={linePath(days, equal, x, y)} className="line-actual" />
            <path d={linePath(days, model, x, y)} className="line-forecast" />
            {active !== null && <><circle cx={x(active)} cy={y(equal.get(days[active])!)} r={5} className="dot-actual" /><circle cx={x(active)} cy={y(model.get(days[active])!)} r={5} className="dot-forecast" /></>}
          </>}
        </Plot>
      </figure>
      <figure className="forecast-chart" id="returns-chart">
        <h3>Daily returns</h3>
        <div className="chart-legend" aria-hidden="true"><span><i className="key key-up" />Gain</span><span><i className="key key-down" />Loss</span></div>
        <Plot days={days} values={[0, ...returns.map((d) => d.model)]} format={axis} inset={bar / 2 + 2} label="Daily return of the model portfolio." read={(d) => {
          const { model: value } = byDay.get(d)!;
          return [{ key: value < 0 ? 'down' : 'up', label: `Model portfolio (${source(d)})`, value: signed(value) }];
        }}>
          {({ x, y, active }) => <>
            {returns.map((d, i) => <rect key={d.day} x={x(i) - bar / 2} width={bar} y={Math.min(y(0), y(d.model))} height={Math.max(1, Math.abs(y(0) - y(d.model)))} rx={1.5} className={`bar-${d.model < 0 ? 'down' : 'up'} ${active === i ? 'is-active' : ''}`} />)}
            <line x1={x(0) - bar} x2={x(days.length - 1) + bar} y1={y(0)} y2={y(0)} className="zero" />
          </>}
        </Plot>
        <details>
          <summary>Show daily returns as a table</summary>
          <div className="table-wrap table-tall" tabIndex={0} role="region" aria-label="Daily returns">
            <table>
              <thead><tr><th scope="col">Day</th><th scope="col">Model portfolio</th><th scope="col">Equal weights</th><th scope="col">Source</th></tr></thead>
              <tbody>{returns.toReversed().map((d) => <tr key={d.day}><th scope="row">{dayLabel(d.day, true)}</th><td>{signed(d.model)}</td><td>{signed(d.equal)}</td><td>{d.live ? 'Live' : 'Backtest'}</td></tr>)}</tbody>
            </table>
          </div>
        </details>
      </figure>
    </>
  );
}
