'use client';
import { useState } from 'react';
import { money, signedMoney, START, type Account, type Accounts as Data } from '@/content/account-types';
import { dayLabel, percent, signed } from '@/content/forecasts';
import { linePath, Plot } from './Plot';
import { ReturnCalendar } from './ReturnCalendar';
import { Stats } from './Stats';

const kinds = [['cash', 'Cash account'], ['margin', 'Margin account, up to 1.5x']] as const;

/** The simulated accounts: headline value, calendar, growth and the daily report. */
export function Accounts({ data }: { data: Data }) {
  const [kind, setKind] = useState<'cash' | 'margin'>('cash');
  const a = data.accounts[kind], { equal, index } = data.accounts;
  const day = a.days.at(-1)![0], total = a.today.equity - START;
  return (
    <>
      <div className="tabs" role="group" aria-label="Choose an account">
        {kinds.map(([key, label]) => <button key={key} type="button" aria-pressed={key === kind} onClick={() => setKind(key)}>{label}</button>)}
      </div>
      <Stats items={[
        { value: money(a.today.equity), label: `account value on ${dayLabel(day, true)}` },
        { value: signedMoney(a.today.profit), label: `that day, ${signed(a.days.at(-1)![2])}` },
        { value: signedMoney(total), label: `since ${dayLabel(data.firstDay)}, ${signed(a.measures.total)}` },
        { value: signedMoney(a.today.equity - equal.today.equity), label: 'compared with equal weights' },
      ]} />
      <ReturnCalendar key={kind} days={a.days} start={START} />
      <Growth account={a} equal={equal} index={index} />
      <Report a={a} day={day} />
    </>
  );
}

function Growth({ account, equal, index }: { account: Account; equal: Account; index: Account }) {
  const days = account.days.map(([d]) => d);
  const value = (x: Account) => new Map(x.days.map(([d, equity]) => [d, equity]));
  const model = value(account), same = value(equal), market = value(index);
  return (
    <figure className="forecast-chart" id="growth-chart">
      <h3>Growth of $100,000</h3>
      <div className="chart-legend" aria-hidden="true"><span><i className="key key-forecast" />This account</span><span><i className="key key-actual" />Equal weights</span><span><i className="key key-index" />S&amp;P 500 fund</span></div>
      <Plot days={days} values={[START, ...model.values(), ...same.values(), ...market.values()]} format={(v) => `$${(v / 1000).toFixed(v % 1000 ? 1 : 0)}k`} label="Value of this account, of equal weights and of an S&P 500 fund." read={(d) => [
        { key: 'forecast', label: 'This account', value: money(model.get(d)!) },
        { key: 'actual', label: 'Equal weights', value: money(same.get(d)!) },
        { key: 'index', label: 'S&P 500 fund', value: money(market.get(d)!) },
      ]}>
        {({ x, y, active }) => <>
          <line x1={x(0)} x2={x(days.length - 1)} y1={y(START)} y2={y(START)} className="zero" />
          <path d={linePath(days, market, x, y)} className="line-index" />
          <path d={linePath(days, same, x, y)} className="line-actual" />
          <path d={linePath(days, model, x, y)} className="line-forecast" />
          {(active !== null || days.length === 1) && <circle cx={x(active ?? 0)} cy={y(model.get(days[active ?? 0])!)} r={5} className="dot-forecast" />}
        </>}
      </Plot>
    </figure>
  );
}

function Report({ a, day }: { a: Account; day: string }) {
  const t = a.today, m = a.measures, later = 'After 20 days';
  const groups = [
    { title: 'Account', rows: [['Stocks', money(t.stocks)], ['Cash', money(t.cash)], ['Interest that day', `${t.interest < 0 ? '−' : ''}${money(t.interest, 2)}`], ['Trading costs so far', money(m.costs, 2)]] },
    { title: 'Margin', rows: [['Borrowed', money(t.borrowed)], ['Equity required', money(t.required)], ['Fall that triggers a margin call', t.room === null ? 'Nothing borrowed' : percent(t.room)], ['Margin call', t.marginCall ? 'Yes' : 'No']] },
    { title: 'Risk', rows: [['Largest fall from a peak', signed(m.drawdown)], ['Yearly volatility', m.volatility === null ? later : percent(m.volatility)], ['Sharpe ratio', m.sharpe === null ? later : m.sharpe.toFixed(2).replace('-', '−')], ['Bad day, 1 in 20', m.valueAtRisk === null ? later : `−${money(m.valueAtRisk * t.equity)}`]] },
  ];
  return (
    <section className="report" aria-label="Daily report">
      <h3>Daily report, {dayLabel(day, true)}</h3>
      <div className="report-groups">
        {groups.map((g) => <div key={g.title}><h4>{g.title}</h4><dl>{g.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div>)}
      </div>
      <p className="after-stats">{a.trades.length === 0 ? 'No trades that day.' : `Trades that day: ${a.trades.map((x) => `${x.dollars > 0 ? 'bought' : 'sold'} ${money(x.dollars)} of ${x.ticker}`).join(', ')}.`}</p>
      <details>
        <summary>Show all {a.positions.length} positions</summary>
        <div className="table-wrap table-tall" tabIndex={0} role="region" aria-label="Positions">
          <table>
            <thead><tr><th scope="col">Stock</th><th scope="col">Sector</th><th scope="col">Value</th><th scope="col">Share</th></tr></thead>
            <tbody>{a.positions.map((p) => <tr key={p.ticker}><th scope="row">{p.ticker}</th><td>{p.sector}</td><td>{money(p.value)}</td><td>{percent(p.weight)}</td></tr>)}</tbody>
          </table>
        </div>
      </details>
    </section>
  );
}
