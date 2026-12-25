import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'About', description: 'How Israel Obokohwo moved from banking and finance into data analytics, and how he works.', alternates: { canonical: '/about/' } };

export default function About() {
  return (
    <article className="card page prose">
      <h1>About</h1>
      <p className="lede">I am Israel Obokohwo, and most people call me IO. I turn messy data into forecasts, models and dashboards that help someone decide what to do next.</p>
      <h2>From finance to data</h2>
      <p>I started in banking and finance, with a BSc and a Diploma in Financial Analysis. That training keeps me focused on the number that drives a decision, rather than the chart that looks good.</p>
      <p>I am now a Master of Data Analytics candidate at the University of Niagara Falls Canada. My projects cover predictive modelling, business intelligence, optimization and data engineering.</p>
      <h2>How I work</h2>
      <ul>
        <li><strong>I compare against a simple baseline.</strong> A model only earns its place if it beats an easy guess.</li>
        <li><strong>I keep an audit trail.</strong> In my online retail project, every cleaning decision is logged with its reason and the number of rows it touched.</li>
        <li><strong>I report results that disappoint.</strong> In the Calgary inspections project, the factor we set out to test turned out to barely matter, and the report says so.</li>
      </ul>
      <h2>What interests me</h2>
      <p>Forecasting, business intelligence and quantitative analysis, especially where a finance question meets a messy dataset.</p>
      <div className="actions"><Link className="btn btn-primary" href="/projects/">See my projects</Link><Link className="btn" href="/resume/">View my resume</Link></div>
    </article>
  );
}
