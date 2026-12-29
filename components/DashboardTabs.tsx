'use client';
import { useId, useRef, useState } from 'react';
import Link from 'next/link';

export type Dashboard = { src: string; alt: string; tab: string; project: string; tool: string; href: string };

export function DashboardTabs({ items }: { items: Dashboard[] }) {
  const [active, setActive] = useState(0);
  const id = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKeyDown = (e: React.KeyboardEvent) => {
    const last = items.length - 1;
    const next = { ArrowRight: active === last ? 0 : active + 1, ArrowLeft: active === 0 ? last : active - 1, Home: 0, End: last }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };
  const d = items[active];
  return (
    <div className="card dashboards">
      <div role="tablist" aria-label="Dashboards" className="tabs" onKeyDown={onKeyDown}>
        {items.map((item, i) => (
          <button key={item.src} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab" id={`${id}-t${i}`}
            aria-selected={i === active} aria-controls={`${id}-p`} tabIndex={i === active ? 0 : -1} onClick={() => setActive(i)}>
            {item.tab}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${id}-p`} aria-labelledby={`${id}-t${active}`} tabIndex={0}>
        <a href={d.src} className="shot"><img key={d.src} src={d.src} alt={d.alt} width={1800} height={1108} loading="lazy" /></a>
        <p className="caption">{d.tool}, from <Link href={d.href}>{d.project}</Link>. Select the image to see it full size.</p>
      </div>
    </div>
  );
}
