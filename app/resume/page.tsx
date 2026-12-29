import type { Metadata } from 'next';
import Link from 'next/link';
import { ExternalLink } from '@/components/ExternalLink';
import { Icon, type IconName } from '@/components/Icon';
import { PageHero } from '@/components/PageHero';
import { Stats } from '@/components/Stats';
import { jobs, schools, type Entry } from '@/content/linkedin';
import { featuredProjects } from '@/content/projects';
import { education, figures, site, tools } from '@/content/site';

export const metadata: Metadata = { title: 'Resume', description: 'Education, skills and selected projects of Israel Obokohwo.', alternates: { canonical: '/resume/' } };

const Heading = ({ icon, children }: { icon: IconName; children: string }) => <h2 className="icon-heading"><span className="tile tile-accent"><Icon name={icon} size={20} /></span>{children}</h2>;

const Timeline = ({ items, status }: { items: Entry[]; status: string }) => (
  <ol className="timeline">
    {items.map((e) => (
      <li className="card" key={`${e.title} ${e.place} ${e.dates}`}>
        <div className="entry-head"><h3>{e.title}</h3>{e.current && <span className="status">{status}</span>}</div>
        {e.place && <p>{e.place}</p>}
        {e.dates && <p className="muted">{e.dates}</p>}
        {e.points.length > 0 && <ul className="checks">{e.points.map((t) => <li key={t}><Icon name="check" size={15} /><span>{t}</span></li>)}</ul>}
      </li>
    ))}
  </ol>
);

export default function Resume() {
  return (
    <>
      <PageHero title="Resume" text="I am completing a Master of Data Analytics after a BSc in Banking and Finance. I build forecasts, statistical models, data pipelines and dashboards, mostly in Python, R, SQL, Tableau and Power BI.">
        <ul className="credentials">
          <li><p className="label">Data analytics</p><strong>Master of Data Analytics</strong><span>University of Niagara Falls Canada, in progress</span></li>
          <li><p className="label">Finance</p><strong>BSc Banking and Finance</strong><span>With a Diploma in Financial Analysis</span></li>
          <li><p className="label">Tools</p><strong>Python, R, SQL, Tableau, Power BI</strong><span>Forecasts, models and dashboards</span></li>
        </ul>
        <div className="actions">
          <Link className="btn btn-primary" href="/contact/">Work with me <Icon name="right" size={16} /></Link>
          {site.resumePdf && <a className="btn" href={site.resumePdf} download>Download PDF</a>}
          {site.linkedin && <ExternalLink className="btn btn-soft" href={site.linkedin}>View LinkedIn <Icon name="out" size={15} /></ExternalLink>}
        </div>
      </PageHero>
      <div className="page resume">
        <Stats items={figures.map((f) => ({ value: f.value.toLocaleString('en-CA') + f.suffix, label: f.label, note: f.source }))} />
        {jobs.length > 0 && <><Heading icon="file">Experience</Heading><Timeline items={jobs} status="Current" /></>}
        <Heading icon="education">Education</Heading>
        <Timeline items={schools ?? education.map((e) => ({ title: e.title, place: e.place, dates: null, current: Boolean(e.note), points: [] }))} status="In progress" />
        <Heading icon="folder">Selected projects</Heading>
        <ol className="timeline">
          {featuredProjects.map((p) => (
            <li className="card" key={p.slug}>
              <div className="entry-head"><h3><Link href={`/projects/${p.slug}/`}>{p.title}</Link></h3>{p.work && <span className="muted">{p.work} project</span>}</div>
              <p>{p.tools.join(', ')}</p>
              <ul className="checks">{[p.summary, p.myPart, p.outcome].filter(Boolean).map((t) => <li key={t}><Icon name="check" size={15} /><span>{t}</span></li>)}</ul>
            </li>
          ))}
        </ol>
        <Heading icon="tools">Skills</Heading>
        <dl className="skills">
          {tools.map((t) => <div key={t.group}><dt>{t.group}</dt><dd><ul className="pills">{t.items.map((i) => <li key={i}>{i}</li>)}</ul></dd></div>)}
        </dl>
      </div>
    </>
  );
}
