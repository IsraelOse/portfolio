import Link from 'next/link';
import { site } from '@/content/site';
import { ExternalLink } from './ExternalLink';
import { Icon } from './Icon';

export function Wordmark({ small = false }: { small?: boolean }) {
  return (
    <span className={`wordmark ${small ? 'wordmark-small' : ''}`}>
      <svg viewBox="0 0 48 32" aria-hidden="true">
        <rect x="1" y="14" width="8" height="17" rx="2" fill="#121212" />
        <circle cx="21" cy="21" r="8" fill="none" stroke="#121212" strokeWidth="4.5" />
        <circle cx="37" cy="13" r="8" fill="none" stroke="#d2963a" strokeWidth="4.5" />
      </svg>
      <span>iooanalytics</span>
    </span>
  );
}

export function TopBar() {
  return (
    <header className="topbar">
      <Link href="/" aria-label="iooanalytics home"><Wordmark /></Link>
      <ExternalLink className="square" href={site.github} label="GitHub profile"><Icon name="github" /></ExternalLink>
    </header>
  );
}
