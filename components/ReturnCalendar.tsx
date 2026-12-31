'use client';
import { useState } from 'react';
import { shortMoney, signedMoney, type AccountDay } from '@/content/account-types';
import { signed } from '@/content/forecasts';
import { Icon } from './Icon';

const names = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const steps = [0.0025, 0.005, 0.01, 0.02];
/** 1 is the lightest shade and 5 the darkest. */
const shade = (change: number) => 1 + steps.filter((s) => Math.abs(change) >= s).length;
const iso = (d: Date) => d.toISOString().slice(0, 10);

/** Rows of Monday to Friday. Days of a neighbouring month are null. */
function weeks(month: string) {
  const [year, number] = month.split('-').map(Number);
  const day = new Date(Date.UTC(year, number - 1, 1));
  day.setUTCDate(1 - ((day.getUTCDay() + 6) % 7));
  const rows: (string | null)[][] = [];
  while (iso(day).slice(0, 7) <= month) {
    const row = names.map((_, i) => { const d = new Date(day); d.setUTCDate(day.getUTCDate() + i); return iso(d).startsWith(month) ? iso(d) : null; });
    if (row.some(Boolean)) rows.push(row);
    day.setUTCDate(day.getUTCDate() + 7);
  }
  return rows;
}

export function ReturnCalendar({ days, start }: { days: AccountDay[]; start: number }) {
  const months = [...new Set(days.map(([d]) => d.slice(0, 7)))];
  const [index, setIndex] = useState(months.length - 1);
  const month = months[index];
  const results = new Map(days.map(([day, equity, change], i) => [day, { change, dollars: equity - (days[i - 1]?.[1] ?? start) }]));
  const inMonth = days.filter(([d]) => d.startsWith(month));
  const dollars = inMonth.reduce((sum, [d]) => sum + results.get(d)!.dollars, 0);
  const growth = inMonth.reduce((value, [, , change]) => value * (1 + change), 1) - 1;
  const title = new Date(`${month}-15T12:00:00Z`).toLocaleDateString('en-CA', { month: 'long', year: 'numeric', timeZone: 'UTC' });
  const [first, last] = [days[0][0], days.at(-1)![0]];
  return (
    <figure className="calendar" id="calendar">
      <div className="calendar-bar">
        <button type="button" onClick={() => setIndex(index - 1)} disabled={index === 0} aria-label="Previous month"><Icon name="left" size={16} /></button>
        <p aria-live="polite"><strong>{title}</strong> <span>{signedMoney(dollars)} ({signed(growth)})</span></p>
        <button type="button" onClick={() => setIndex(index + 1)} disabled={index === months.length - 1} aria-label="Next month"><Icon name="right" size={16} /></button>
      </div>
      <table>
        <caption className="sr-only">Gain or loss on each trading day in {title}</caption>
        <thead><tr>{names.map((n) => <th key={n} scope="col">{n}</th>)}</tr></thead>
        <tbody>
          {weeks(month).map((row, r) => <tr key={r}>{row.map((day, i) => {
            const result = day && results.get(day);
            if (!day) return <td key={i} />;
            const number = <span className="calendar-day">{Number(day.slice(8))}</span>;
            if (!result) return <td key={i} className="calendar-none">{number}{day > first && day < last && <small>Closed</small>}</td>;
            return <td key={i} className={`calendar-${result.change < 0 ? 'loss' : 'gain'}-${shade(result.change)}`}>{number}<strong>{signed(result.change)}</strong><small>{shortMoney(result.dollars)}</small></td>;
          })}</tr>)}
        </tbody>
      </table>
      <figcaption className="calendar-key">
        <span>Loss</span>{[5, 4, 3, 2, 1].map((n) => <i key={`l${n}`} className={`calendar-loss-${n}`} />)}{[1, 2, 3, 4, 5].map((n) => <i key={`g${n}`} className={`calendar-gain-${n}`} />)}<span>Gain</span>
        <small>Darker means a bigger move. The darkest shade is 2% or more.</small>
      </figcaption>
    </figure>
  );
}
