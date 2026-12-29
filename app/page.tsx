import type { Metadata } from 'next';
import Link from 'next/link';
import { Reveal } from '@/components/Reveal';
import { Icon } from '@/components/Icon';
import { LeadProject } from '@/components/LeadProject';
import { Stats } from '@/components/Stats';
import { Counter } from '@/components/Counter';
import { DashboardTabs, type Dashboard } from '@/components/DashboardTabs';
import { JsonLd } from '@/components/JsonLd';
import { ProjectCard } from '@/components/ProjectCard';
import { featuredProjects, visibleProjects } from '@/content/projects';
import { person, website } from '@/content/schema';
import { figures, services, toolLogos } from '@/content/site';

export const metadata: Metadata = { alternates: { canonical: '/' } };

const dashboards: Dashboard[] = visibleProjects
  .filter((p) => p.categories.includes('BI & dashboards'))
  .flatMap((p) => (p.visuals ?? []).map((v) => ({ src: v.src, alt: v.alt, tab: v.caption, project: p.title, tool: p.tools.includes('Power BI') ? 'Power BI' : 'Tableau', href: `/projects/${p.slug}/` })))
  .filter((d) => ['Market overview', 'Revenue forecast', 'Who should the bank call?', 'Who subscribes to term deposits?', 'Forecast and what-if scenarios'].includes(d.tab));

export default function Home() {
  const [lead, ...rest] = featuredProjects;
  return (
    <>
      <JsonLd data={{ '@graph': [website, person] }} />
      <section className="hero home-hero">
        <div>
          <h1>Turning data into <span className="hl">decisions that hold&nbsp;up.</span></h1>
          <p className="lede">I&rsquo;m Israel, and most people call me IO. I came to analytics from banking and finance, and I am now completing a Master of Data Analytics at the University of Niagara Falls Canada.</p>
          <p className="lede">I build forecasts, data pipelines and dashboards, and I say plainly how far the results can be trusted.</p>
          <div className="actions">
            <Link className="btn btn-primary" href="/projects/">View my work <Icon name="right" size={16} /></Link>
            <Link className="btn" href="/resume/">View my resume</Link>
          </div>
          <p className="hero-link"><Link href="/contact/">Or let&rsquo;s connect <Icon name="out" size={15} /></Link></p>
        </div>
        <div className="editor-wrap">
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
{'}'}<i className="cursor" />
            </code></pre>
          </figure>
          <a className="editor-chip" href="#dashboards"><span>Dashboards you can look through</span><i><Icon name="out" size={15} /></i></a>
        </div>
      </section>

      <Reveal className="services">
        {services.map((s) => <div className="card service" key={s.title}><span className="tile tile-accent"><Icon name={s.icon} /></span><h2>{s.title}</h2><p>{s.text}</p></div>)}
      </Reveal>

      <section className="block">
        <h2>Tools I use</h2>
        <Reveal as="ul" className="logos">
          {toolLogos.map((t) => (
            <li className="card" key={t.name}>
              {t.logo ? <img src={`/icons/${t.logo}.svg`} alt="" width={30} height={30} /> : <span style={{ color: t.color }}><Icon name={t.glyph!} size={30} /></span>}
              {t.name}
            </li>
          ))}
        </Reveal>
      </section>

      <section className="block">
        <h2>Featured projects</h2>
        <LeadProject project={lead} />
        <Reveal className="grid grid-2">{rest.slice(0, 6).map((p) => <ProjectCard key={p.slug} project={p} />)}</Reveal>
        <p className="see-all"><Link href="/projects/">See all {visibleProjects.length} projects <Icon name="right" size={16} /></Link></p>
      </section>

      <section className="block" id="dashboards">
        <h2>Dashboards</h2>
        <DashboardTabs items={dashboards} />
        <Stats items={figures.map((f) => ({ value: <Counter value={f.value} suffix={f.suffix} />, label: f.label, note: f.source }))} />
      </section>
    </>
  );
}
