import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

/** Jobs and education come from the files LinkedIn exports. See content/linkedin/README.md. */
export type Entry = { title: string; place: string | null; dates: string | null; current: boolean; points: string[] };

/** Reads CSV with quoted fields, which may hold commas, line breaks and doubled quotes. */
export function parseCsv(text: string): Record<string, string>[] {
  const rows: string[][] = [[]];
  let field = '';
  let quoted = false;
  const src = text.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (quoted) {
      if (c !== '"') field += c;
      else if (src[i + 1] === '"') { field += '"'; i++; }
      else quoted = false;
    } else if (c === '"') quoted = true;
    else if (c === ',') { rows[rows.length - 1].push(field); field = ''; }
    else if (c === '\n') { rows[rows.length - 1].push(field); field = ''; rows.push([]); }
    else field += c;
  }
  rows[rows.length - 1].push(field);
  const [head, ...body] = rows.filter((r) => r.some((v) => v.trim()));
  return (body ?? []).map((r) => Object.fromEntries((head ?? []).map((h, i) => [h.trim(), (r[i] ?? '').trim()])));
}

const months = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
/** Turns "Sep 2024" or "2024" into a number that sorts by date. */
const order = (date: string) => Number(date.match(/\d{4}/)?.[0] ?? 0) * 12 + Math.max(0, months.indexOf(date.slice(0, 3).toLowerCase()));
const points = (text: string) => text.split('\n').map((l) => l.replace(/^\s*[-•*▪·–]\s*/, '').trim()).filter(Boolean);
const range = (from: string, to: string, open: string) => [from, to || (from && open)].filter(Boolean).join(' to ') || null;

function load(file: string, required: string[]) {
  const path = join(process.cwd(), 'content', 'linkedin', file);
  if (!existsSync(path)) return null;
  const rows = parseCsv(readFileSync(path, 'utf8'));
  const missing = required.filter((c) => !rows[0] || !(c in rows[0]));
  if (missing.length) throw new Error(`content/linkedin/${file} has no rows or lacks the columns: ${missing.join(', ')}`);
  return rows;
}

export const jobs: Entry[] = (load('Positions.csv', ['Company Name', 'Title', 'Started On', 'Finished On']) ?? [])
  .sort((a, b) => (order(b['Finished On']) || Infinity) - (order(a['Finished On']) || Infinity) || order(b['Started On']) - order(a['Started On']))
  .map((r) => ({
    title: r.Title,
    place: [r['Company Name'], r.Location].filter(Boolean).join(', ') || null,
    dates: range(r['Started On'], r['Finished On'], 'present'),
    current: !r['Finished On'],
    points: points(r.Description ?? ''),
  }));

const now = new Date().getFullYear() * 12 + new Date().getMonth();
export const schools: Entry[] | null = load('Education.csv', ['School Name', 'Degree Name', 'Start Date', 'End Date'])
  ?.sort((a, b) => order(b['End Date'] || '9999') - order(a['End Date'] || '9999') || order(b['Start Date']) - order(a['Start Date']))
  .map((r) => ({
    title: r['Degree Name'] || r['School Name'],
    place: r['Degree Name'] ? r['School Name'] : null,
    dates: range(r['Start Date'], r['End Date'], ''),
    current: Boolean(r['Start Date']) && (!r['End Date'] || order(r['End Date']) > now),
    points: points(r.Notes ?? ''),
  })) ?? null;
