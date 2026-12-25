import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <section className="card page">
      <h1>Page not found</h1>
      <p className="lede">That address does not match a page on this site.</p>
      <div className="actions"><Link className="btn btn-primary" href="/">Go home</Link><Link className="btn" href="/projects/">See projects</Link></div>
    </section>
  );
}
