import type { Metadata } from 'next';
import Link from 'next/link';
import { Icon } from '@/components/Icon';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <section className="page prose">
      <h1 className="bar beside-nav">Not found</h1>
      <p>That address does not match a page on this site.</p>
      <div className="actions"><Link className="btn btn-primary" href="/">Go home <Icon name="right" size={16} /></Link><Link className="btn btn-soft" href="/projects/">See projects</Link></div>
    </section>
  );
}
