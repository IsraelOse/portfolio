'use client';
import { useEffect, useState } from 'react';
import { site } from '@/content/site';

export function Clock() {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const format = new Intl.DateTimeFormat('en-CA', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false, timeZone: site.timeZone });
    const tick = () => setNow(format.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <p className="clock">
      <span>Local time in {site.timeZoneLabel}</span>
      <time>{now ?? '--:--:--'}</time>
    </p>
  );
}
