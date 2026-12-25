import Link from 'next/link';
import { ExternalLink } from './ExternalLink';
import { Diagram } from './Diagram';
import { repoUrl, type Project } from '@/content/projects';

export function ProjectCard({ project: p, level = 3 }: { project: Project; level?: 2 | 3 }) {
  const H = `h${level}` as 'h2' | 'h3';
  const image = p.visuals?.[0];
  return (
    <article className={`card project ${p.featured ? 'project-featured' : ''}`}>
      {p.featured && (
        <div className={`thumb ${image?.chart ? 'thumb-chart' : ''}`} aria-hidden="true">
          {image ? <img src={image.src.replace('.webp', '-sm.webp')} alt="" loading="lazy" /> : p.diagram && <Diagram kind={p.diagram} compact />}
        </div>
      )}
      <div className="project-body">
        <p className="tags">{p.categories.join(' · ')}{p.work ? ` · ${p.work} work` : ''}</p>
        <H>{p.featured ? <Link href={`/projects/${p.slug}/`} className="stretched">{p.title}</Link> : <ExternalLink href={repoUrl(p)} className="stretched">{p.title}</ExternalLink>}</H>
        <p>{p.summary}</p>
        <p className="tools-line">{p.tools.slice(0, 5).join(', ')}</p>
        <p className="more" aria-hidden="true">{p.featured ? 'Read the case study' : 'View on GitHub'}</p>
      </div>
    </article>
  );
}
