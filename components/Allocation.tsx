import { percent } from '@/content/forecasts';

const R = 70, round = 2 * Math.PI * R, named = 4;

/** Donut of the portfolio. The largest holdings are named and the rest share one slice. */
export function Allocation({ holdings }: { holdings: { ticker: string; weight: number }[] }) {
  const sorted = holdings.toSorted((a, b) => b.weight - a.weight);
  const smallest = sorted.at(-1)!.weight;
  const count = Math.min(named, sorted.filter((h) => h.weight > smallest + 0.001).length);
  const rest = sorted.slice(count);
  const each = rest[0].weight - smallest < 0.001 ? `, ${percent(smallest)} each` : '';
  const slices = [
    ...sorted.slice(0, count).map((h) => ({ label: h.ticker, weight: h.weight, names: '' })),
    { label: `${count ? 'Other ' : ''}${rest.length} stocks${each}`, weight: rest.reduce((sum, h) => sum + h.weight, 0), names: rest.map((h) => h.ticker).join(', ') },
  ];
  let start = 0;
  return (
    <div className="allocation">
      <svg viewBox="0 0 200 200" role="img" aria-label={`Allocation: ${slices.map((s) => `${s.label} ${percent(s.weight)}`).join('; ')}`}>
        <g transform="rotate(-90 100 100)">
          {slices.map((s, i) => {
            const from = start * round;
            start += s.weight;
            return <circle key={s.label} cx="100" cy="100" r={R} className={`slice slice-${i === count ? 'rest' : i + 1}`} strokeDasharray={`${Math.max(1, s.weight * round - 2)} ${round}`} strokeDashoffset={-from} />;
          })}
        </g>
        <text x="100" y="98" textAnchor="middle" className="donut-value">{holdings.length}</text>
        <text x="100" y="118" textAnchor="middle" className="donut-label">stocks</text>
      </svg>
      <ul>{slices.map((s, i) => <li key={s.label}><i className={`swatch slice-${i === count ? 'rest' : i + 1}`} /><span>{s.label}{s.names && <small>{s.names}</small>}</span><strong>{percent(s.weight)}</strong></li>)}</ul>
    </div>
  );
}
