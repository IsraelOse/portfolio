'use client';
import { useEffect, useState } from 'react';
import { Icon } from './Icon';

/** "On this page" list that marks the section being read and shows how far down the page the reader is. */
export function PageContents({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0].id);
  const [read, setRead] = useState(0);
  useEffect(() => {
    const update = () => {
      const room = document.documentElement.scrollHeight - innerHeight;
      setRead(room > 0 ? Math.min(100, Math.round((scrollY / room) * 100)) : 100);
      const passed = items.filter(({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < 160);
      setActive((passed.at(-1) ?? items[0]).id);
    };
    update();
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    return () => { removeEventListener('scroll', update); removeEventListener('resize', update); };
  }, [items]);
  return (
    <nav className="contents" aria-label="On this page">
      <p className="contents-title"><Icon name="list" size={16} /> On this page</p>
      <ul>{items.map((i) => <li key={i.id}><a href={`#${i.id}`} aria-current={i.id === active ? 'true' : undefined}>{i.label}</a></li>)}</ul>
      <div className="contents-bar" aria-hidden="true"><i style={{ width: `${read}%` }} /></div>
      <p className="contents-read" aria-hidden="true">{read}% read</p>
    </nav>
  );
}
