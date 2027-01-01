/** MathML is drawn by the browser itself, so no library or outside font is needed. */
const M = ({ children, block = false }: { children: string; block?: boolean }) =>
  <span className={block ? 'math-block' : 'math'} dangerouslySetInnerHTML={{ __html: `<math${block ? ' display="block"' : ''}>${children}</math>` }} />;

const i = (s: string) => `<mi>${s}</mi>`, o = (s: string) => `<mo>${s}</mo>`, n = (s: string) => `<mn>${s}</mn>`;
const sub = (a: string, b: string) => `<msub>${i(a)}<mrow>${b}</mrow></msub>`;
const t = (s: string) => `<msup><mi mathvariant="bold">${s}</mi><mo>⊤</mo></msup>`, bold = (s: string) => `<mi mathvariant="bold">${s}</mi>`;
const wi = sub('w', i('i')), yi = sub('y', i('i')), ui = sub('u', i('i')), vi = sub('v', i('i'));
const sum = `<munder>${o('∑')}${i('i')}</munder>`, star = `<msup>${i('σ')}${o('∗')}</msup>`;
const risk = `${t('w')}${bold('Σ')}${bold('w')}`;

const objective = `<mi>max</mi><mspace width="0.6em"/>${t('μ')}${bold('w')}${o('+')}${sub('r', i('f'))}${i('h')}${o('−')}${sub('r', i('b'))}${i('b')}${o('−')}${i('k')}<msub><mrow>${o('‖')}${t('A')}${bold('w')}${o('‖')}</mrow>${n('2')}</msub>${o('−')}${i('γ')}${risk}${o('−')}${i('H')}${i('κ')}${sum}${o('(')}${ui}${o('+')}${vi}${o(')')}`;
const expected = `${sub('μ', i('i'))}${o('=')}${sub('r', i('f'))}${o('+')}${sub('β', i('i'))}${i('π')}${o('+')}${i('φ')}${o('(')}${sub('f', i('i'))}${o('−')}<mover>${i('f')}${o('¯')}</mover>${o(')')}`;

const variables: [string, string][] = [
  [wi, 'Share of the account in stock i'],
  [yi, '1 if stock i is held, 0 if not'],
  [`${i('h')}${o(',')}${i('b')}`, 'Cash held, and money borrowed'],
  [`${ui}${o(',')}${vi}`, 'Amounts bought and sold'],
];
const inputs: [string, string][] = [
  [sub('μ', i('i')), 'Expected yearly return of stock i'],
  [`${sub('f', i('i'))}${o(',')}${i('φ')}`, 'The forecast, and how much trust it has earned, from 0 to 1'],
  [`${bold('Σ')}${o(',')}${sub('σ', i('i'))}`, 'How the stocks move together, and the volatility of each'],
  [`${sub('β', i('i'))}${o(',')}${i('π')}`, 'Sensitivity to the market, and the reward for market risk'],
  [`${bold('A')}${o(',')}${i('k')}`, 'Size of the forecast errors, and how cautious to be about them'],
  [i('γ'), 'How strongly risk is avoided'],
  [`${sub('r', i('f'))}${o(',')}${sub('r', i('b'))}`, 'Interest earned on cash, and paid on loans'],
  [`${i('κ')}${o(',')}${i('H')}`, 'Cost per dollar traded, and how many times a year a holding is replaced'],
];
const constraints: [string, string, string][] = [
  ['Money adds up', `${sum}${wi}${o('+')}${i('h')}${o('−')}${i('b')}${o('=')}${n('1')}`, 'Stocks plus cash, minus any loan, equal the whole account.'],
  ['Risk limit', `<msqrt>${risk}</msqrt>${o('≤')}${star}`, 'Estimated yearly volatility stays under 10%, or 15% in the margin account.'],
  ['Borrowing limit', `${n('0')}${o('≤')}${i('b')}${o('≤')}${i('G')}${o('−')}${n('1')}`, 'None in the cash account. Up to 50% of equity in the margin account.'],
  ['Smallest position', `${wi}${o('≥')}${n('1%')}${o('·')}${yi}`, 'A stock is either left out or worth holding.'],
  ['Largest position', `${wi}${o('≤')}<mi>min</mi>${o('(')}${n('10%')}${o(',')}<mfrac><mrow>${n('0.25')}${star}</mrow>${sub('σ', i('i'))}</mfrac>${o(')')}${o('·')}${yi}`, 'Riskier stocks get a lower maximum.'],
  ['Sector exposure', `<munder>${o('∑')}<mrow>${i('i')}${o('∈')}${i('s')}</mrow></munder>${wi}${o('≤')}${n('30%')}`, 'No sector can dominate.'],
  ['Market exposure', `${sum}${sub('β', i('i'))}${wi}${o('≤')}${n('1')}`, 'On average, the account should not swing more than the market.'],
  ['Trades', `${wi}${o('−')}<msubsup>${i('w')}${i('i')}${n('0')}</msubsup>${o('=')}${ui}${o('−')}${vi}`, 'The change from today’s holding is what gets charged.'],
];

export function PortfolioModel() {
  return (
    <>
      <p>Each forecasting model feeds the same portfolio model, so the comparison is fair. It builds on the Markowitz and robust models from the group study and picks the holdings that solve this problem:</p>
      <div className="formula" tabIndex={0} role="region" aria-label="Objective"><M block>{objective}</M></div>
      <p>In words: earn the highest expected return after interest, an allowance for forecast error, a penalty for risk, and trading costs.</p>
      <div className="symbols">
        <div><h3>What the model decides</h3><Symbols items={variables} /></div>
        <div><h3>What it is given</h3><Symbols items={inputs} /></div>
      </div>
      <h3 className="sub">The rules it must follow</h3>
      <ul className="constraints">{constraints.map(([name, math, text]) => <li key={name}><strong>{name}</strong><div className="formula" tabIndex={0} role="region" aria-label={`${name}, formula`}><M>{math}</M></div><p>{text}</p></li>)}</ul>
      <p className="caption">Short selling is not allowed, so no variable can be negative.</p>
      <h3 className="sub">Where the expected return comes from</h3>
      <div className="formula" tabIndex={0} role="region" aria-label="Expected return"><M block>{expected}</M></div>
      <p>Every stock starts with the cash rate plus a reward for its market risk. The forecast then moves it up or down compared with the average stock, but only as far as past accuracy justifies. If the forecasts have shown no skill, φ is zero and they are ignored.</p>
    </>
  );
}

const Symbols = ({ items }: { items: [string, string][] }) => <dl>{items.map(([math, text]) => <div key={text}><dt><M>{math}</M></dt><dd>{text}</dd></div>)}</dl>;
