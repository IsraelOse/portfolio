import type { Metadata } from 'next';
import Link from 'next/link';
import { featuredProjects } from '@/content/projects';
import { education, site, tools } from '@/content/site';

export const metadata: Metadata = { title: 'Resume', description: 'Education, skills and selected projects of Israel Obokohwo.', alternates: { canonical: '/resume/' } };

export default function Resume() {
  return (
    <article className="card page">
      <div className="page-head"><h1>Resume</h1>{site.resumePdf && <a className="btn btn-primary" href={site.resumePdf} download>Download PDF</a>}</div>
      <h2>Education</h2>
      <ol className="timeline">
        {education.map((e) => <li key={e.title}><h3>{e.title}</h3>{e.place && <p>{e.place}</p>}{e.note && <p className="muted">{e.note}</p>}</li>)}
      </ol>
      <h2>Selected projects</h2>
      <ol className="timeline">
        {featuredProjects.map((p) => <li key={p.slug}><h3><Link href={`/projects/${p.slug}/`}>{p.title}</Link></h3><p>{p.summary}</p><p className="muted">{p.tools.join(', ')}</p></li>)}
      </ol>
      <h2>Skills</h2>
      <div className="toolbox">{tools.map((t) => <div key={t.group}><h3>{t.group}</h3><p>{t.items.join(', ')}</p></div>)}</div>
    </article>
  );
}
