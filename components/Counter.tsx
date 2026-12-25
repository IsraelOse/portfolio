'use client';
import { useEffect, useRef } from 'react';

const format = (n: number) => Math.round(n).toLocaleString('en-CA');

export function Counter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const step = (t: number) => {
        const p = Math.min((t - start) / 1100, 1);
        el.textContent = format(value * (1 - (1 - p) ** 4)) + suffix;
        if (p < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    }, { threshold: 0.6 });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      el.textContent = format(value) + suffix;
    };
  }, [value, suffix]);
  return (
    <>
      <span ref={ref} aria-hidden="true">{format(value)}{suffix}</span>
      <span className="sr-only">{format(value)}{suffix}</span>
    </>
  );
}
