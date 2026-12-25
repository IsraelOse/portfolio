import Link from 'next/link';

export function TopBar() {
  return (
    <header className="topbar">
      <Link href="/" className="wordmark" aria-label="IOO Analytics home">
        <svg viewBox="0 0 48 32" width="42" height="28" aria-hidden="true">
          <rect x="1" y="14" width="8" height="17" rx="2" fill="#121212" />
          <circle cx="21" cy="21" r="8" fill="none" stroke="#121212" strokeWidth="4.5" />
          <circle cx="37" cy="13" r="8" fill="none" stroke="#d2963a" strokeWidth="4.5" />
        </svg>
        <span>iooanalytics</span>
      </Link>
    </header>
  );
}
