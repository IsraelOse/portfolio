'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { nav } from '@/content/site';
import { Icon } from './Icon';

/** Sits in the top right corner of the page panel, or along the bottom of the screen on phones. */
export function Nav() {
  const path = usePathname();
  return (
    <nav className="nav" aria-label="Main">
      <ul>
        {nav.map(({ href, label, short, icon, live }) => {
          const active = href === '/' ? path === '/' : path.startsWith(href.slice(0, -1));
          return (
            <li key={href}>
              <Link href={href} className={live ? 'nav-live' : undefined} aria-current={active ? 'page' : undefined}><Icon name={icon} />{short ? <><span className="nav-long">{label}</span><span className="nav-short">{short}</span></> : <span>{label}</span>}</Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
