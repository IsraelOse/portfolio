import Link from 'next/link';
import { projectLabels, repoUrl, type Project } from '@/content/projects';
import { Diagram } from './Diagram';
import { ExternalLink } from './ExternalLink';
import { Icon } from './Icon';

export function ProjectCard({ project: p }: { project: Project }) {
  const visual = p.visuals?.[0];
  const image = visual?.src.replace('.webp', '-sm.webp') ?? p.thumb;
  const [category, ...labels] = projectLabels(p);
  return (
    <article className="card project">
      <div className={`thumb ${visual?.chart || p.thumb ? 'thumb-chart' : ''}`} aria-hidden="true">
        {image ? <img src={image} alt="" loading="lazy" /> : p.diagram && <Diagram kind={p.diagram} steps={p.steps} compact />}
      </div>
      <ul className="pills"><li className="pill-accent">{category}</li>{labels.map((l) => <li key={l}>{l}</li>)}</ul>
      <h3>{p.featured ? <Link href={`/projects/${p.slug}/`} className="stretched">{p.title}</Link> : <ExternalLink href={repoUrl(p)} className="stretched">{p.title}</ExternalLink>}</h3>
      <p>{p.summary}</p>
      <p className="outcome">{p.outcome ?? p.badges.join(' · ')}</p>
      <p className="more" aria-hidden="true">{p.featured ? <>View project <Icon name="right" size={16} /></> : <><Icon name="github" size={15} /> View the code <Icon name="out" size={15} /></>}</p>
    </article>
  );
}
