/** Saved every trading day by the pipeline in the Markowitz-portfolio-optimisation repository. */
const source = 'https://raw.githubusercontent.com/IsraelOse/Markowitz-portfolio-optimisation/forecast-data/forecasts.json';

/** `target` is the trading day being forecast. `actual` is its closing price, once known. */
export type Forecast = { target: string; lastClose: number; forecast: number; weight: number; actual: number | null };
export type Ticker = { ticker: string; closes: [day: string, price: number][]; forecasts: Forecast[] };

/** Runs while the site is built. Bad data stops the build, which leaves the last good version online. */
export async function getForecasts(): Promise<{ updated: string; tickers: Ticker[] }> {
  const response = await fetch(source, { cache: 'force-cache' });
  if (!response.ok) throw new Error(`Forecast data returned ${response.status}`);
  const data = await response.json();
  const numbers = (...values: unknown[]) => values.every((v) => Number.isFinite(v));
  const valid = !Number.isNaN(Date.parse(data.updated)) && data.tickers.length > 0 && data.tickers.every((t: Ticker) =>
    /^[A-Z.-]{1,6}$/.test(t.ticker) && t.closes.length > 1 && t.closes.every(([, price]) => numbers(price)) &&
    t.forecasts.length > 0 && t.forecasts.every((f) => numbers(f.lastClose, f.forecast, f.weight)));
  if (!valid) throw new Error('Forecast data is not in the expected format');
  return data;
}

export const change = (f: Forecast) => f.forecast / f.lastClose - 1;

/** Average size of the miss, for the forecasts and for simply assuming the price stays where it was. */
export function accuracy(tickers: Ticker[]) {
  const done = tickers.flatMap((t) => t.forecasts).filter((f) => f.actual !== null);
  const miss = (guess: (f: Forecast) => number) => done.reduce((sum, f) => sum + Math.abs(guess(f) / f.actual! - 1), 0) / done.length;
  return { count: done.length, days: new Set(done.map((f) => f.target)).size, forecast: miss((f) => f.forecast), noChange: miss((f) => f.lastClose) };
}

export const percent = (value: number, digits = 1) => `${(value * 100).toFixed(digits)}%`;
export const signed = (value: number) => `${value < 0 ? '−' : '+'}${percent(Math.abs(value), 2)}`;
export const dollars = (value: number) => `$${value.toFixed(2)}`;
export const dayLabel = (day: string, year = false) =>
  new Date(`${day}T12:00:00Z`).toLocaleDateString('en-CA', { month: 'short', day: 'numeric', timeZone: 'UTC', ...(year && { year: 'numeric' }) });

/** Return of the portfolio on one trading day. `equal` holds the same amount of every stock. */
export type DayReturn = { day: string; model: number; equal: number; live: boolean };

/** Backtest days, followed by each live day whose closing prices are all known. */
export function dailyReturns(tickers: Ticker[], backtest: (string | number)[][]): DayReturn[] {
  const live = [...new Set(tickers.flatMap((t) => t.forecasts.map((f) => f.target)))].sort().flatMap((day) => {
    const held = tickers.flatMap((t) => t.forecasts.filter((f) => f.target === day && f.actual !== null));
    if (held.length < tickers.length) return [];
    const gain = (f: Forecast) => f.actual! / f.lastClose - 1;
    return [{ day, live: true, model: held.reduce((sum, f) => sum + f.weight * gain(f), 0), equal: held.reduce((sum, f) => sum + gain(f), 0) / held.length }];
  });
  const past = backtest.map(([day, model, equal]) => ({ day: String(day), model: Number(model), equal: Number(equal), live: false }));
  return [...past.filter((d) => !live.length || d.day < live[0].day), ...live];
}
