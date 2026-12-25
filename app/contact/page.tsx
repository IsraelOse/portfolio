import type { Metadata } from 'next';
import { ExternalLink } from '@/components/ExternalLink';
import { site } from '@/content/site';

export const metadata: Metadata = { title: 'Contact', description: 'How to reach Israel Obokohwo about data analytics work.', alternates: { canonical: '/contact/' } };

export default function Contact() {
  return (
    <section className="card page prose">
      <h1>Contact</h1>
      <p className="lede">If you are hiring, have a dataset that needs sorting out, or want to ask about a project, I would like to hear from you.</p>
      <dl className="facts contact-list">
        {site.email && <div><dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>}
        {site.linkedin && <div><dt>LinkedIn</dt><dd><ExternalLink href={site.linkedin}>Message me on LinkedIn</ExternalLink></dd></div>}
        <div><dt>GitHub</dt><dd><ExternalLink href={site.github}>github.com/IsraelOse</ExternalLink></dd></div>
        <div><dt>Location</dt><dd>{site.location}</dd></div>
      </dl>
    </section>
  );
}
