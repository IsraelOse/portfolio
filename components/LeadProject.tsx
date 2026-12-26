import Link from 'next/link';
import { projectLabels, repoUrl, type Project } from '@/content/projects';
import { ExternalLink } from './ExternalLink';
import { Icon } from './Icon';
import { Stats } from './Stats';

export function LeadProject({ project: p, level = 3 }: { project: Project; level?: 2 | 3 }) {
  const H = `h${level}` as 'h2' | 'h3';
  const image = p.visuals![0];
  return (
    <article className="card lead">
      <Link href={`/projects/${p.slug}/`} className="lead-shot" tabIndex={-1} aria-hidden="true"><img src={image.src} alt="" width={1800} height={1108} /></Link>
      <div className="lead-body">
        <p className="kicker">Featured project</p>
        <H><Link href={`/projects/${p.slug}/`}>{p.title}</Link></H>
        <ul className="pills">{projectLabels(p).map((l) => <li key={l}>{l}</li>)}</ul>
        <p className="lead-text">{p.summary}</p>
        {p.stats && <Stats items={p.stats.slice(0, 2)} />}
        <dl className="facts">
          {p.myPart && <div><dt>My part</dt><dd>{p.myPart}</dd></div>}
          <div><dt>Tools</dt><dd>{p.tools.join(', ')}</dd></div>
        </dl>
        <div className="actions">
          <Link className="btn btn-primary btn-round" href={`/projects/${p.slug}/`}>Read the case study <Icon name="right" size={16} /></Link>
          <ExternalLink className="text-link" href={`${repoUrl(p)}/blob/main/Global_Mobile_Market_Analytics_Report.pdf`}><Icon name="file" size={16} /> Report (PDF)</ExternalLink>
        </div>
      </div>
    </article>
  );
}
