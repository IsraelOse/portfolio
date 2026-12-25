import Link from 'next/link';
import { Reveal } from '@/components/Reveal';
import { Counter } from '@/components/Counter';
import { DashboardTabs, type Dashboard } from '@/components/DashboardTabs';
import { ProjectCard } from '@/components/ProjectCard';
import { featuredProjects, repoUrl, visibleProjects } from '@/content/projects';
import { figures, services, tools } from '@/content/site';

const dashboards: Dashboard[] = visibleProjects
  .filter((p) => p.categories.includes('BI & dashboards'))
  .flatMap((p) => (p.visuals ?? []).map((v) => ({ src: v.src, alt: v.alt, tab: v.caption, project: p.title, href: `/projects/${p.slug}/` })))
  .filter((d) => ['Market overview', 'Revenue forecast', 'Who should the bank call?', 'Who subscribes to term deposits?'].includes(d.tab));

export default function Home() {
  const [lead, ...rest] = featuredProjects;
  return (
    <>
      <section className="card hero">
        <div>
          <h1>Turning data into <span className="hl">decisions that hold up.</span></h1>
          <p className="lede">I came to analytics from banking and finance, and I am now completing a Master of Data Analytics. I build forecasts, data pipelines and dashboards, and I say plainly how far the results can be trusted.</p>
          <div className="actions">
            <Link className="btn btn-primary" href="/projects/">View my work</Link>
            <Link className="btn" href="/contact/">Let&rsquo;s connect</Link>
          </div>
        </div>
        <figure className="editor" aria-label="Code card summarizing what I build">
          <figcaption><i /><i /><i /><span>io.py</span></figcaption>
          <pre><code>
<span className="c"># what I build</span>{'\n'}
io = {'{'}{'\n'}
{'  '}<span className="k">&quot;degree&quot;</span>: <span className="s">&quot;BSc Banking &amp; Finance&quot;</span>,{'\n'}
{'  '}<span className="k">&quot;masters&quot;</span>: <span className="s">&quot;Data Analytics&quot;</span>,{'\n'}
{'  '}<span className="k">&quot;stack&quot;</span>: [<span className="s">&quot;Python&quot;</span>, <span className="s">&quot;SQL&quot;</span>, <span className="s">&quot;R&quot;</span>,{'\n'}
{'            '}<span className="s">&quot;Tableau&quot;</span>, <span className="s">&quot;Power BI&quot;</span>],{'\n'}
{'  '}<span className="k">&quot;focus&quot;</span>: [<span className="s">&quot;forecasting&quot;</span>,{'\n'}
{'            '}<span className="s">&quot;pipelines&quot;</span>,{'\n'}
{'            '}<span className="s">&quot;dashboards&quot;</span>],{'\n'}
{'}'}
          </code></pre>
        </figure>
      </section>

      <section className="block">
        <h2>What I do</h2>
        <Reveal className="grid grid-4">
          {services.map((s) => <div className="card service" key={s.title}><h3>{s.title}</h3><p>{s.text}</p></div>)}
        </Reveal>
      </section>

      <section className="block">
        <h2>Featured project</h2>
        <Reveal>
          <article className="card lead">
            <div className="lead-shot"><img src={lead.visuals![0].src} alt={lead.visuals![0].alt} width={1800} height={1108} loading="lazy" /></div>
            <div className="lead-body">
              <h3>{lead.title}</h3>
              <ul className="badges">{lead.badges.map((b) => <li key={b}>{b}</li>)}</ul>
              <p>{lead.summary}</p>
              <dl className="facts">
                {lead.myPart && <div><dt>My part</dt><dd>{lead.myPart}</dd></div>}
                <div><dt>Tools</dt><dd>{lead.tools.join(', ')}</dd></div>
              </dl>
              <div className="actions">
                <Link className="btn btn-primary" href={`/projects/${lead.slug}/`}>Read the case study</Link>
                <a className="btn" href={`${repoUrl(lead)}/blob/main/Global_Mobile_Market_Analytics_Report.pdf`} target="_blank" rel="noopener noreferrer">Report (PDF)<span className="sr-only"> (opens in a new tab)</span></a>
              </div>
            </div>
          </article>
        </Reveal>
        <Reveal className="grid grid-2">{rest.map((p) => <ProjectCard key={p.slug} project={p} />)}</Reveal>
        <p className="see-all"><Link href="/projects/">See all {visibleProjects.length} projects</Link></p>
      </section>

      <section className="block">
        <h2>Dashboards</h2>
        <DashboardTabs items={dashboards} />
        <Reveal as="ul" className="grid grid-4 figures">
          {figures.map((f) => (
            <li className="card" key={f.label}><strong><Counter value={f.value} suffix={f.suffix} /></strong><span>{f.label}</span><small>{f.source}</small></li>
          ))}
        </Reveal>
      </section>

      <section className="block">
        <h2>Tools I use</h2>
        <div className="card toolbox">
          {tools.map((t) => <div key={t.group}><h3>{t.group}</h3><ul className="badges">{t.items.map((i) => <li key={i}>{i}</li>)}</ul></div>)}
        </div>
      </section>
    </>
  );
}
