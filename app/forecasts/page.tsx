import type { Metadata } from 'next';
import Link from 'next/link';
import { Accounts } from '@/components/Accounts';
import { Allocation } from '@/components/Allocation';
import { ExternalLink } from '@/components/ExternalLink';
import { ForecastExplorer } from '@/components/ForecastExplorer';
import { Icon } from '@/components/Icon';
import { JsonLd } from '@/components/JsonLd';
import { ModelOneResults } from '@/components/ModelOneResults';
import { PageHero } from '@/components/PageHero';
import { Performance } from '@/components/Performance';
import { PortfolioModel } from '@/components/PortfolioModel';
import { Stats } from '@/components/Stats';
import { getAccounts } from '@/content/accounts';
import backtest from '@/content/backtest.json';
import { accuracy, change, dailyReturns, dayLabel, dollars, getForecasts, percent, signed } from '@/content/forecasts';
import { breadcrumbs } from '@/content/schema';

export const metadata: Metadata = {
  title: 'Live Analytics Project: can forecasting beat holding?',
  description: 'A live test of whether stock forecasts and a risk-limited portfolio model can beat holding equal amounts of every stock, from the mathematics to daily results.',
  alternates: { canonical: '/forecasts/' },
};

const report = '/reports/model-1-report.pdf';
const code = 'https://github.com/IsraelOse/Markowitz-portfolio-optimisation';
const skills = ['Forecasting', 'Optimization', 'Backtesting', 'Risk measurement', 'Data pipelines', 'Automated testing'];
const tools = ['Python', 'Prophet', 'CVXPY', 'SciPy', 'Supabase', 'GitHub Actions', 'CircleCI', 'Next.js'];
const models = [
  { name: 'Prophet, with the new portfolio model', text: 'Was the first version held back by its forecasts or by how it split the money?', status: 'Tested' },
  { name: 'Volatility model', text: 'Is it easier to forecast risk than price?', status: 'Planned' },
  { name: 'Factor model', text: 'Do momentum, reversal and volatility separate stronger stocks from weaker ones?', status: 'Planned' },
  { name: 'Gradient boosting', text: 'Does machine learning add anything after costs? This model also learns from older stocks to help with newer ones.', status: 'Planned' },
  { name: 'Combined model', text: 'Do the parts that worked still work together on data they have never seen?', status: 'Planned' },
];

export default async function Forecasts() {
  const { updated, tickers } = await getForecasts();
  const accounts = await getAccounts();
  const latest = tickers.map((t) => ({ ticker: t.ticker, ...t.forecasts.at(-1)! })).sort((a, b) => b.weight - a.weight);
  const score = accuracy(tickers);
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Projects', path: '/projects/' }, { name: 'Live stock forecasts', path: '/forecasts/' }])} />
      <PageHero eyebrow="Live analytics project" title="Can forecasting beat simply holding the stocks?" text="A personal project that forecasts stocks, chooses a portfolio with a mathematical model, and reports the results every trading day, good or bad.">
        <div className="actions">
          {accounts ? <a className="btn btn-primary" href="#accounts">See the results</a> : <a className="btn btn-primary" href="#model-1">See the results</a>}
          <ExternalLink className="btn" href={report}><Icon name="file" size={16} /> Full report (PDF)</ExternalLink>
          <ExternalLink className="btn" href={code}><Icon name="github" size={16} /> View the code</ExternalLink>
        </div>
      </PageHero>
      <div className="page forecasts">
        <p className="notice"><strong>For illustration only.</strong> This is a portfolio project with simulated money, not financial advice.{accounts?.sample && <> <strong>The account figures on this preview are made-up sample data.</strong></>}</p>

        <section className="case-section story" id="background">
          <h2>Background</h2>
          <p>In a group project for my Master of Data Analytics, we tested whether portfolio optimization could beat simply holding equal amounts of everything. Using 26 years of US industry data, our best optimized portfolio had a Sharpe ratio of 0.43, against 0.49 for equal weights. The Sharpe ratio measures return for the risk taken.</p>
          <p>That result made me curious. Could better forecasts and stricter risk limits close the gap? This personal project tests the idea on individual stocks{accounts && ', with simulated $100,000 accounts updated every trading day'}.</p>
          <p className="see-all"><Link href="/projects/robust-portfolio-optimization/">Read the group study <Icon name="right" size={16} /></Link></p>
        </section>

        <section className="case-section" id="skills">
          <h2>What this project shows</h2>
          <ul className="pills">{skills.map((s) => <li key={s} className="pill-accent">{s}</li>)}</ul>
          <h3 className="sub">Built with</h3>
          <ul className="pills pills-line">{tools.map((s) => <li key={s}>{s}</li>)}</ul>
          <p className="caption">The modelling choices and conclusions are mine. AI helped me write the code.</p>
        </section>

        <section className="case-section story" id="first-version">
          <h2>What the first version taught me</h2>
          <p>The first version forecast {tickers.length} stocks with Prophet and gave every stock at least 5% of the portfolio, with no maximum. On December 30, 2026 it put 45% in one stock because of a forecast gain of just 0.54%.</p>
          <Stats items={[
            { value: '2.36%', label: 'average miss, 720 forecasts' },
            { value: '2.28%', label: 'average miss, assuming no change' },
            { value: '48.3%', label: 'of price directions called correctly' },
          ]} />
          <p className="after-stats">So there were two problems. The forecasts had no edge, and nothing stopped the portfolio from betting heavily on them. The new model fixes the second problem first.</p>
          <details className="first-version">
            <summary>See the first version&rsquo;s full results, still updated daily</summary>
            <p>Forecasts last saved on {dayLabel(updated.slice(0, 10), true)}.</p>
            <Performance returns={dailyReturns(tickers, backtest)} />
            <p className="caption">Days before the live start are a backtest: the model run on past prices, seeing only earlier days each time. It lost 12.5%, against 6.6% for holding equal amounts of every stock. These returns leave out trading costs and are measured from the previous close, before the weights could have been traded. The new accounts trade at the next opening price instead.</p>
            <h3>Allocation</h3>
            <Allocation holdings={latest} />
            <h3>Forecast by stock</h3>
            <ForecastExplorer tickers={tickers} />
            <h3>Latest forecasts and weights</h3>
            <div className="table-wrap" tabIndex={0} role="region" aria-label="Latest forecasts and weights">
              <table>
                <thead><tr><th scope="col">Stock</th><th scope="col">Last close</th><th scope="col">Forecast</th><th scope="col">Change</th><th scope="col">Weight</th></tr></thead>
                <tbody>{latest.map((f) => <tr key={f.ticker}><th scope="row">{f.ticker}</th><td>{dollars(f.lastClose)}</td><td>{dollars(f.forecast)}</td><td>{signed(change(f))}</td><td>{percent(f.weight)}</td></tr>)}</tbody>
              </table>
            </div>
            {score.count > 0 && <p className="after-stats">Since December 29, 2026, {score.count} live forecasts over {score.days} trading {score.days === 1 ? 'day' : 'days'} have missed by {percent(score.forecast, 2)} on average, against {percent(score.noChange, 2)} for assuming no change.</p>}
          </details>
        </section>

        <section className="case-section" id="model">
          <h2>The mathematical model</h2>
          <PortfolioModel />
        </section>

        <section className="case-section" id="models">
          <h2>Five models, each building on the last</h2>
          <p>Every model answers one question and has to beat the one before it, equal weights, and assuming no change.</p>
          <ol className="ladder">{models.map((m, i) => <li key={m.name}><span aria-hidden="true">{i + 1}</span><div><strong>{m.name}</strong><p>{m.text}</p></div><ul className="pills"><li className={m.status === 'Planned' ? undefined : 'pill-accent'}>{m.status}</li></ul></li>)}</ol>
          <p className="after-stats">Trying five models makes it easier to find one that looks good by luck. To guard against that, the models are tuned only on 2016 to 2022. Later prices stay locked away and are used once, after all five are finished.</p>
        </section>

        <section className="case-section" id="model-1">
          <h2>Model 1: what Prophet could and could not do</h2>
          <ModelOneResults />
          <p className="see-all"><ExternalLink href={report}>Read the full report on Model 1 (PDF) <Icon name="right" size={16} /></ExternalLink></p>
        </section>

        {accounts && (
          <section className="case-section" id="accounts">
            <h2>The $100,000 accounts</h2>
            <p>Two simulated accounts follow the model from {dayLabel(accounts.firstDay, true)}. They trade at the opening price after each decision and pay trading costs and interest.</p>
            <Accounts data={accounts} />
          </section>
        )}

        <section className="case-section" id="limits">
          <h2>What to keep in mind</h2>
          <ul className="checks">
            {[
              'Next-day and next-week stock prices are very hard to forecast. The honest answer to the question may turn out to be no.',
              'The wider list is made of today’s large companies, which flatters any test on past prices. Equal weights of the same list share that advantage, so they are the fairer comparison.',
              'The risk limit is based on past volatility. Real losses can be larger when markets change suddenly.',
              'Trading costs are assumed to be 0.05% of each dollar traded.',
            ].map((text) => <li key={text}><Icon name="check" size={16} /><span>{text}</span></li>)}
          </ul>
          <p className="see-all"><Link href="/projects/portfolio-forecasting-app/">Project summary <Icon name="right" size={16} /></Link></p>
        </section>
      </div>
    </>
  );
}
