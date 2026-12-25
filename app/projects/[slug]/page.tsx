import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Diagram } from '@/components/Diagram';
import { ExternalLink } from '@/components/ExternalLink';
import { featuredProjects, repoUrl } from '@/content/projects';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => featuredProjects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = featuredProjects.find((x) => x.slug === slug);
  return { title: project?.title, description: project?.summary, alternates: { canonical: `/projects/${slug}/` } };
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const index = featuredProjects.findIndex((x) => x.slug === slug);
  if (index < 0) notFound();
  const p = featuredProjects[index];
  const next = featuredProjects[(index + 1) % featuredProjects.length];
  return (
    <article className="card page case">
      <p className="back"><Link href="/projects/">All projects</Link></p>
      <h1>{p.title}</h1>
      <p className="lede">{p.summary}</p>
      <ul className="badges">{p.badges.map((b) => <li key={b}>{b}</li>)}</ul>
      <div className="actions">
        <ExternalLink className="btn btn-primary" href={repoUrl(p)}>View the code</ExternalLink>
        {p.liveUrl && <ExternalLink className="btn" href={p.liveUrl}>Open the app</ExternalLink>}
      </div>
      {p.diagram && <figure className="diagram"><Diagram kind={p.diagram} /><figcaption className="caption">{p.diagram === 'star' ? 'The star schema behind the report' : 'How data moves through the app'}</figcaption></figure>}
      {p.visuals && <Shot {...p.visuals[0]} eager />}
      <div className="case-grid">
        <div className="prose">
          {p.problem && <><h2>The question</h2><p>{p.problem}</p></>}
          {p.data && <><h2>The data</h2><p>{p.data}</p></>}
          {p.approach && <><h2>The approach</h2><ul>{p.approach.map((a) => <li key={a}>{a}</li>)}</ul></>}
          {p.findings && <><h2>What came out</h2><ul>{p.findings.map((f) => <li key={f}>{f}</li>)}</ul></>}
          {p.limits && <><h2>Limits</h2><p>{p.limits}</p></>}
        </div>
        <dl className="facts side">
          {p.myPart && <div><dt>My part</dt><dd>{p.myPart}</dd></div>}
          {p.work && <div><dt>Work type</dt><dd>{p.work} work</dd></div>}
          <div><dt>Tools</dt><dd>{p.tools.join(', ')}</dd></div>
        </dl>
      </div>
      {p.visuals?.slice(1).map((v) => <Shot key={v.src} {...v} />)}
      <p className="see-all"><Link href={`/projects/${next.slug}/`}>Next: {next.title}</Link></p>
    </article>
  );
}

function Shot({ src, alt, caption, eager }: { src: string; alt: string; caption: string; chart?: boolean; eager?: boolean }) {
  return (
    <figure className="shot-figure">
      <a href={src} className="shot"><img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} /></a>
      <figcaption className="caption">{caption}</figcaption>
    </figure>
  );
}
