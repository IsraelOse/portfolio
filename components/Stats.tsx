export function Stats({ items }: { items: { value: React.ReactNode; label: string; note?: string }[] }) {
  return (
    <ul className="stats">
      {items.map((s) => <li key={s.label}><strong>{s.value}</strong><span>{s.label}</span>{s.note && <small>{s.note}</small>}</li>)}
    </ul>
  );
}
