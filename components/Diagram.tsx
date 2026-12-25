const dimensions = ['Date', 'Patient', 'Provider', 'Facility', 'Diagnosis', 'Procedure', 'Payer'];
const steps = ['Price history', 'Prophet forecast', 'Portfolio weights', 'Supabase', 'Streamlit dashboard'];

export function Diagram({ kind, compact = false }: { kind: 'star' | 'flow'; compact?: boolean }) {
  if (kind === 'star') {
    return (
      <>
        <Star className={compact ? '' : 'star-wide'} w={600} h={370} rx={215} ry={142} box={124} fact={164} />
        {!compact && <Star className="star-tall" w={360} h={460} rx={122} ry={180} box={100} fact={120} />}
      </>
    );
  }
  if (compact) return <FlowThumb />;
  return <ol className="flow">{steps.map((s) => <li key={s}>{s}</li>)}</ol>;
}

function Star({ className, w, h, rx, ry, box, fact }: { className: string; w: number; h: number; rx: number; ry: number; box: number; fact: number }) {
  const cx = w / 2, cy = h / 2;
  return (
    <svg className={`star ${className}`} viewBox={`0 0 ${w} ${h}`} role="img" aria-label="Star schema: one encounter fact table linked to seven dimension tables: date, patient, provider, facility, diagnosis, procedure and payer">
      {dimensions.map((d, i) => {
        const a = (i / dimensions.length) * 2 * Math.PI - Math.PI / 2;
        const x = Math.round(cx + rx * Math.cos(a)), y = Math.round(cy + ry * Math.sin(a));
        return (
          <g key={d}>
            <line x1={cx} y1={cy} x2={x} y2={y} stroke="#c9b48f" strokeWidth="2" />
            <rect x={x - box / 2} y={y - 21} width={box} height="42" rx="10" fill="#fff" stroke="#dbdbdb" />
            <text x={x} y={y + 6} textAnchor="middle" fontSize="17" fill="#121212">{d}</text>
          </g>
        );
      })}
      <rect x={cx - fact / 2} y={cy - 36} width={fact} height="72" rx="12" fill="#121212" />
      <text x={cx} y={cy - 3} textAnchor="middle" fontSize="17" fontWeight="600" fill="#fff">Encounters</text>
      <text x={cx} y={cy + 20} textAnchor="middle" fontSize="15" fill="#e0a94e">1,500 rows</text>
    </svg>
  );
}

/** Two rows, read left to right and then back, so every connector points at the next step. */
function FlowThumb() {
  const spots = [[90, 60], [260, 60], [430, 60], [430, 150], [225, 150]];
  return (
    <svg viewBox="0 0 520 210">
      <path d="M90 60H430V150H225" fill="none" stroke="#b87f2d" strokeWidth="2" />
      {steps.map((s, i) => {
        const [x, y] = spots[i];
        const width = i === 4 ? 190 : 146;
        return (
          <g key={s}>
            <rect x={x - width / 2} y={y - 23} width={width} height="46" rx="10" fill="#fff" stroke="#dbdbdb" />
            <text x={x} y={y + 6} textAnchor="middle" fontSize="16" fontWeight="500" fill="#121212">{s}</text>
          </g>
        );
      })}
    </svg>
  );
}
