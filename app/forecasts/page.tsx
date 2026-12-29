import type { Metadata } from 'next';
import Link from 'next/link';
import { Allocation } from '@/components/Allocation';
import { ForecastExplorer } from '@/components/ForecastExplorer';
import { Icon } from '@/components/Icon';
import { JsonLd } from '@/components/JsonLd';
import { PageHero } from '@/components/PageHero';
import { Performance } from '@/components/Performance';
import { Stats } from '@/components/Stats';
import backtest from '@/content/backtest.json';
import { accuracy, change, dailyReturns, dayLabel, dollars, getForecasts, percent, signed } from '@/content/forecasts';
import { breadcrumbs } from '@/content/schema';

export const metadata: Metadata = {
  title: 'Live Analytics Project: stock forecasts',
  description: 'Next-day price forecasts from a Prophet model, the portfolio weights calculated with them, and how the forecasts compare with actual prices.',
  alternates: { canonical: '/forecasts/' },
};

export default async function Forecasts() {
  const { updated, tickers } = await getForecasts();
  const latest = tickers.map((t) => ({ ticker: t.ticker, ...t.forecasts.at(-1)! })).sort((a, b) => b.weight - a.weight);
  const score = accuracy(tickers);
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Projects', path: '/projects/' }, { name: 'Live stock forecasts', path: '/forecasts/' }])} />
      <PageHero eyebrow="Live analytics project" title="Stock price forecasts" text={`A Python pipeline runs every day. It forecasts the next closing price of ${tickers.length} stocks with Prophet, then calculates portfolio weights.`}>
        <ul className="counts"><li>Forecasts saved <strong>{dayLabel(updated.slice(0, 10), true)}</strong></li></ul>
      </PageHero>
      <div className="page forecasts">
        <p className="notice"><strong>For illustration only.</strong> This is a portfolio project, not financial advice.</p>
        <section className="case-section">
          <h2>Portfolio performance</h2>
          <Performance returns={dailyReturns(tickers, backtest)} />
          <p className="caption">Days before the live start are a backtest: the current model run on past prices, seeing only earlier days each time. It lost 12.5%, against 6.6% for holding equal amounts of every stock, so the weights did not add value over this period. Trading costs are not included. Live days are added once closing prices are known.</p>
        </section>
        <section className="case-section">
          <h2>Current allocation</h2>
          <Allocation holdings={latest} />
        </section>
        <section className="case-section">
          <h2>Forecast by stock</h2>
          <ForecastExplorer tickers={tickers} />
        </section>
        <section className="case-section">
          <h2>Latest forecasts and weights</h2>
          <div className="table-wrap" tabIndex={0} role="region" aria-label="Latest forecasts and weights">
            <table>
              <thead><tr><th scope="col">Stock</th><th scope="col">Last close</th><th scope="col">Forecast</th><th scope="col">Change</th><th scope="col">Weight</th></tr></thead>
              <tbody>{latest.map((f) => <tr key={f.ticker}><th scope="row">{f.ticker}</th><td>{dollars(f.lastClose)}</td><td>{dollars(f.forecast)}</td><td>{signed(change(f))}</td><td>{percent(f.weight)}</td></tr>)}</tbody>
            </table>
          </div>
          <p className="caption">Every stock gets at least 5% of the portfolio.</p>
        </section>
        <section className="case-section">
          <h2>How close are the forecasts?</h2>
          <Stats items={[
            { value: '2.36%', label: 'average miss, current model' },
            { value: '2.28%', label: 'average miss, assuming no change' },
            { value: '7.21%', label: 'average miss, earlier version' },
          ]} />
          <p className="after-stats">These figures come from a backtest of 720 forecasts: 12 stocks over 60 trading days, from October to December 2026. The model saw only earlier prices each time. It came close to simply assuming each price stays where it was, but did not beat it, and it called the direction right 48.3% of the time. Next-day stock prices are very hard to forecast.</p>
          {score.count > 0 && <p className="after-stats">Since the current model went live, {score.count} forecasts over {score.days} trading {score.days === 1 ? 'day' : 'days'} have missed by {percent(score.forecast, 2)} on average, against {percent(score.noChange, 2)} for assuming no change.</p>}
        </section>
        <section className="case-section">
          <h2>What to keep in mind</h2>
          <ul className="checks">
            {[
              'Prophet fits a smooth curve. Only its movement to the next trading day is used, applied to the latest price.',
              'The forecasts drive the weights, so the weights change a lot. In the backtest, about 23% of the portfolio changed hands each day, before any trading costs.',
              'The model was revised on December 29, 2026. Only forecasts made since then are shown.',
            ].map((text) => <li key={text}><Icon name="check" size={16} /><span>{text}</span></li>)}
          </ul>
          <p className="see-all"><Link href="/projects/portfolio-forecasting-app/">How the project works <Icon name="right" size={16} /></Link></p>
        </section>
      </div>
    </>
  );
}
