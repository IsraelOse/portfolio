import { readFile } from 'node:fs/promises';
import type { Accounts } from './account-types';

/** Written every trading day by the Markowitz-portfolio-optimisation repository. */
const source = 'https://raw.githubusercontent.com/IsraelOse/Markowitz-portfolio-optimisation/account-data/accounts.json';

/**
 * Runs while the site is built. Returns null until the accounts have started. Bad data stops the build,
 * which leaves the last good version online. ACCOUNTS_FILE shows a local file instead, for previews.
 */
export async function getAccounts(): Promise<Accounts | null> {
  let data;
  if (process.env.ACCOUNTS_FILE) data = JSON.parse(await readFile(process.env.ACCOUNTS_FILE, 'utf8'));
  else {
    const response = await fetch(source, { cache: 'force-cache' });
    if (response.status === 404) return null;
    if (!response.ok) throw new Error(`Account data returned ${response.status}`);
    data = await response.json();
  }
  if (data.accounts === null) return null;
  const valid = ['cash', 'margin', 'equal', 'index'].every((name) => {
    const a = data.accounts?.[name];
    return a?.days.length > 0 && a.days.every(([day, equity, change]: unknown[]) => typeof day === 'string' && Number.isFinite(equity) && Number.isFinite(change)) && Number.isFinite(a.today.equity);
  });
  if (!valid) throw new Error('Account data is not in the expected format');
  return data;
}
