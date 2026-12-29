import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Diagram } from '@/components/Diagram';
import { ExternalLink } from '@/components/ExternalLink';
import { Icon } from '@/components/Icon';
import { JsonLd } from '@/components/JsonLd';
import { PageContents } from '@/components/PageContents';
import { ProjectCard } from '@/components/ProjectCard';
import { Stats } from '@/components/Stats';
import { featuredProjects, repoUrl } from '@/content/projects';
import { breadcrumbs } from '@/content/schema';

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
  const related = [1, 2].map((n) => featuredProjects[(index + n) % featuredProjects.length]);
  const [cover, ...shots] = p.visuals ?? [];
  const contents = [
    { id: 'glance', label: 'Project at a glance' },
    p.problem && { id: 'question', label: 'The question' },
    p.data && { id: 'data', label: 'The data' },
    p.approach && { id: 'approach', label: 'The approach' },
    p.findings && { id: 'findings', label: 'What came out' },
    shots.length > 0 && { id: 'visuals', label: shots[0].chart ? 'More charts' : 'More dashboards' },
    p.limits && { id: 'limits', label: 'Limits' },
    { id: 'related', label: 'Related projects' },
  ].filter((x) => !!x);
  return (
    <article className="page case">
      <JsonLd data={breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Projects', path: '/projects/' }, { name: p.title, path: `/projects/${slug}/` }])} />
      <p className="back beside-nav"><Link href="/projects/"><Icon name="left" size={15} /> Back to projects</Link></p>
      <div className="case-grid">
        <div className="case-body">
          <h1 className="bar">{p.title}</h1>
          <p className="lede">{p.summary}</p>
          {cover && <Shot {...cover} eager />}
          {p.diagram && <figure className="shot-figure"><div className="diagram"><Diagram kind={p.diagram} steps={p.steps} /></div><figcaption className="caption">{p.diagram === 'star' ? 'The star schema behind the report' : 'How data moves through the app'}</figcaption></figure>}
          <section className="glance" id="glance">
            <h2>Project at a glance</h2>
            <dl>
              <div><dt>Category</dt><dd>{p.categories.join(', ')}</dd></div>
              {p.work && <div><dt>Type of project</dt><dd><ul className="pills pills-line"><li>{p.work}</li></ul></dd></div>}
              {p.myPart && <div><dt>My contribution</dt><dd>{p.myPart}</dd></div>}
              <div><dt>Scope</dt><dd>{p.badges.join(', ')}</dd></div>
              <div><dt>Tools</dt><dd><ul className="pills pills-line">{p.tools.map((t) => <li key={t}>{t}</li>)}</ul></dd></div>
              <div><dt>Code</dt><dd><ExternalLink href={repoUrl(p)}>github.com/IsraelOse/{p.repo}</ExternalLink></dd></div>
              {p.liveUrl && <div><dt>Live</dt><dd>{p.liveUrl.startsWith('/') ? <Link href={p.liveUrl}>See the live forecasts</Link> : <ExternalLink href={p.liveUrl}>Open the app</ExternalLink>}</dd></div>}
            </dl>
          </section>
          {(p.problem || p.data) && (
            <div className="rows">
              {p.problem && <section id="question"><h2>The question</h2><p>{p.problem}</p></section>}
              {p.data && <section id="data"><h2>The data</h2><p>{p.data}</p></section>}
            </div>
          )}
          {p.stats && <Stats items={p.stats} />}
          {p.approach && <section className="case-section" id="approach"><h2>The approach</h2><ul className="checks">{p.approach.map((a) => <li key={a}><Icon name="check" size={16} /><span>{a}</span></li>)}</ul></section>}
          {p.findings && <section className="case-section" id="findings"><h2>What came out</h2><ul className="checks">{p.findings.map((f) => <li key={f}><Icon name="check" size={16} /><span>{f}</span></li>)}</ul></section>}
          {shots.length > 0 && <section className="case-section" id="visuals"><h2>{shots[0].chart ? 'More charts' : 'More dashboards'}</h2>{shots.map((v) => <Shot key={v.src} {...v} />)}</section>}
          {p.limits && <section className="case-section" id="limits"><h2>Limits</h2><p>{p.limits}</p></section>}
        </div>
        <PageContents items={contents} />
      </div>
      <section className="case-section" id="related"><h2>Related projects</h2><div className="grid grid-2">{related.map((r) => <ProjectCard key={r.slug} project={r} />)}</div></section>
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
