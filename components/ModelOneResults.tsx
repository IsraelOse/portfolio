import { money, START } from '@/content/account-types';
import { percent } from '@/content/forecasts';
import result from '@/content/model1.json';
import { Stats } from './Stats';

const { model, margin, equal, index, forecasts_fully_trusted: trusted } = result.results;
const rows = [
  { name: 'Model 1', r: model },
  { name: 'With margin', r: margin },
  { name: 'Equal weights', r: equal },
  { name: 'S&P 500 fund', r: index },
  { name: 'Trusting Prophet', r: trusted },
];

/** Results of tuning Model 1. The file is written by the pipeline repository. */
export function ModelOneResults() {
  return (
    <>
      <p>I tested Prophet on 100 large US stocks from 2016 to 2022, with more than 217,000 forecasts over 1, 5 and 21 trading days. It showed no skill at any of them, so its trust score stayed at zero and the model learned to ignore it.</p>
      <Stats items={[
        { value: percent(result.direction_right), label: 'of 1-day directions called correctly' },
        { value: percent(result.always_up_right), label: 'correct by always guessing up' },
        { value: money(trusted.costs), label: 'in trading costs when Prophet was fully trusted' },
      ]} />
      <h3 className="sub">What $100,000 became, 2016 to 2022</h3>
      <div className="table-wrap" tabIndex={0} role="region" aria-label="Model 1 results">
        <table>
          <thead><tr><th scope="col">Portfolio</th><th scope="col">Ended with</th><th scope="col">Sharpe</th><th scope="col">Volatility</th><th scope="col">Worst fall</th></tr></thead>
          <tbody>{rows.map(({ name, r }) => <tr key={name}><th scope="row">{name}</th><td>{money(START * (1 + r.total))}</td><td>{r.sharpe.toFixed(2)}</td><td>{percent(r.volatility)}</td><td>−{percent(-r.drawdown)}</td></tr>)}</tbody>
        </table>
      </div>
      <p className="after-stats"><strong>What I learned:</strong> the portfolio rules made the ride smoother, with a worst fall of {percent(-model.drawdown)} against {percent(-equal.drawdown)} for equal weights. They did not beat equal weights, which matches the group study.</p>
      <p className="after-stats"><strong>What comes next:</strong> volatility reached {percent(model.volatility)}, above the 10% limit, because risk estimates based on the past two years react too slowly when markets change. Model 2 will forecast risk instead of price.</p>
      <p className="caption">Simulated results after trading costs. They are optimistic, because {result.settings_tested} settings were compared on these same years and the stocks are today&rsquo;s large companies. An earlier run was discarded because costs and trust were counted wrongly.</p>
    </>
  );
}
