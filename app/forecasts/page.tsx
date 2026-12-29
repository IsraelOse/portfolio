import type { Metadata } from 'next';
import Link from 'next/link';
import { ForecastExplorer } from '@/components/ForecastExplorer';
import { Icon } from '@/components/Icon';
import { JsonLd } from '@/components/JsonLd';
import { PageHero } from '@/components/PageHero';
import { Stats } from '@/components/Stats';
import { accuracy, change, dayLabel, dollars, getForecasts, percent, signed } from '@/content/forecasts';
import { breadcrumbs } from '@/content/schema';

export const metadata: Metadata = {
  title: 'Live stock forecasts',
  description: 'Next-day price forecasts from a Prophet model, the portfolio weights calculated with them, and how the forecasts compare with actual prices.',
  alternates: { canonical: '/forecasts/' },
};

export default async function Forecasts() {
  const { updated, tickers } = await getForecasts();
  const latest = tickers.map((t) => ({ ticker: t.ticker, ...t.forecasts.at(-1)! })).sort((a, b) => b.weight - a.weight);
  const score = accuracy(tickers);
  const better = score.forecast < score.noChange;
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Projects', path: '/projects/' }, { name: 'Live stock forecasts', path: '/forecasts/' }])} />
      <PageHero eyebrow="Live project" title="Stock price forecasts" text={`A Python pipeline runs every day. It forecasts the next closing price of ${tickers.length} stocks with Prophet, then calculates portfolio weights.`}>
        <ul className="counts"><li>Forecasts saved <strong>{dayLabel(updated.slice(0, 10), true)}</strong></li></ul>
      </PageHero>
      <div className="page forecasts">
        <p className="notice"><strong>For illustration only.</strong> This is a portfolio project, not financial advice.</p>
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
        {score.count > 0 && (
          <section className="case-section">
            <h2>How close are the forecasts?</h2>
            <Stats items={[
              { value: percent(score.forecast), label: 'average miss, Prophet forecast' },
              { value: percent(score.noChange), label: 'average miss, assuming no change' },
            ]} />
            <p className="after-stats">Across {score.count} forecasts over {score.days} trading {score.days === 1 ? 'day' : 'days'}, the model was {better ? 'closer than' : 'not as close as'} simply assuming each price stays where it was. That simple guess is hard to beat for next-day stock prices.</p>
          </section>
        )}
        <section className="case-section">
          <h2>What to keep in mind</h2>
          <ul className="checks">
            {[
              'Prophet fits a smooth trend, so a forecast can sit well away from the last price after a sudden move.',
              'The weights come mostly from the past year of returns. The forecast is one of 252 daily returns in the average.',
              'After a weekend or holiday, the model forecasts the day after the last close. It is compared here with the next trading day.',
            ].map((text) => <li key={text}><Icon name="check" size={16} /><span>{text}</span></li>)}
          </ul>
          <p className="see-all"><Link href="/projects/portfolio-forecasting-app/">How the project works <Icon name="right" size={16} /></Link></p>
        </section>
      </div>
    </>
  );
}
