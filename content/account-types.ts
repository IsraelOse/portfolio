export type AccountDay = [day: string, equity: number, change: number];
export type Account = {
  days: AccountDay[];
  today: { equity: number; profit: number; cash: number; borrowed: number; stocks: number; interest: number; required: number; room: number | null; marginCall: boolean };
  measures: { total: number; drawdown: number; costs: number; yearly: number | null; volatility: number | null; sharpe: number | null; valueAtRisk: number | null };
  positions: { ticker: string; sector: string; value: number; weight: number }[];
  trades: { ticker: string; dollars: number }[];
};
export type Accounts = { updated: string; horizon: number; trust: number; firstDay: string; sample?: boolean; accounts: Record<'cash' | 'margin' | 'equal' | 'index', Account> };

export const START = 100_000;
export const money = (value: number, digits = 0) => `$${Math.abs(value).toLocaleString('en-CA', { minimumFractionDigits: digits, maximumFractionDigits: digits })}`;
export const signedMoney = (value: number) => `${value < 0 ? '−' : '+'}${money(value)}`;
/** Shorter amounts for small calendar cells, such as +$1.2k. */
export const shortMoney = (value: number) => (Math.abs(value) < 1000 ? signedMoney(value) : `${value < 0 ? '−' : '+'}$${(Math.abs(value) / 1000).toFixed(1)}k`);
