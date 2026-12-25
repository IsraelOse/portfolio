'use client';
import { useEffect, useRef } from 'react';

/** Fades children in on scroll. Content stays visible without JavaScript or with reduced motion. */
export function Reveal({ children, className = '', as: Tag = 'div' }: { children: React.ReactNode; className?: string; as?: 'div' | 'section' | 'ul' }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (root.getBoundingClientRect().top < innerHeight) return;
    const items = Array.from(root.children) as HTMLElement[];
    items.forEach((el, i) => {
      el.classList.add('pre-reveal');
      el.style.setProperty('--i', String(Math.min(i, 8)));
    });
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      items.forEach((el) => {
        el.classList.add('revealed');
        el.addEventListener('animationend', () => el.classList.remove('pre-reveal', 'revealed'), { once: true });
      });
      observer.disconnect();
    }, { threshold: 0.08 });
    observer.observe(root);
    return () => {
      observer.disconnect();
      items.forEach((el) => el.classList.remove('pre-reveal', 'revealed'));
    };
  }, []);
  return <Tag ref={ref as never} className={className}>{children}</Tag>;
}
