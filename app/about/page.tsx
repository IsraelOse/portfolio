import type { Metadata } from 'next';
import Link from 'next/link';
import { Icon } from '@/components/Icon';
import { JsonLd } from '@/components/JsonLd';
import { person } from '@/content/schema';
import { site } from '@/content/site';

export const metadata: Metadata = { title: 'About', description: 'How Israel Obokohwo moved from banking and finance into data analytics, and how he works.', alternates: { canonical: '/about/' } };

const Tool = ({ name, logo }: { name: string; logo: string }) => <strong className="inline-tool"><img src={`/icons/${logo}.svg`} alt="" width={16} height={16} /> {name}</strong>;

export default function About() {
  return (
    <article className="page prose">
      <JsonLd data={{ '@type': 'ProfilePage', url: `${site.url}/about/`, mainEntity: person }} />
      <h1 className="bar beside-nav">About Me</h1>
      <p>I am Israel Obokohwo, and most people call me IO. I turn messy data into forecasts, models and dashboards that help someone decide what to do next. I mostly work in <Tool name="Python" logo="python" />, <Tool name="R" logo="r" /> and <Tool name="SQL" logo="mysql" />, with Tableau and Power BI for reporting.</p>
      <p>I started in banking and finance, with a BSc and a Diploma in Financial Analysis. That training keeps me focused on the number that drives a decision, rather than the chart that looks good.</p>
      <p>I am now a Master of Data Analytics candidate at the University of Niagara Falls Canada. My <Link href="/projects/">projects</Link> cover predictive modelling, business intelligence, optimization and data engineering.</p>
      <h2>How I work</h2>
      <ul className="checks">
        <li><Icon name="check" size={16} /><span><strong>I compare against a simple baseline.</strong> A model only earns its place if it beats an easy guess.</span></li>
        <li><Icon name="check" size={16} /><span><strong>I keep an audit trail.</strong> In my online retail project, every cleaning decision is logged with its reason and the number of rows it touched.</span></li>
        <li><Icon name="check" size={16} /><span><strong>I report results that disappoint.</strong> In the Calgary inspections project, the factor we set out to test turned out to barely matter, and the report says so.</span></li>
      </ul>
      <h2>What interests me</h2>
      <p>Forecasting, business intelligence and quantitative analysis, especially where a finance question meets a messy dataset.</p>
      <h2>Get in touch</h2>
      <div className="actions"><Link className="btn btn-primary" href="/contact/">Send me a message <Icon name="right" size={16} /></Link><Link className="btn btn-soft" href="/resume/">View my resume</Link></div>
    </article>
  );
}
