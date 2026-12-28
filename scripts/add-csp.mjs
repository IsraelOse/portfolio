// Adds a Content Security Policy to every built page. Runs automatically after `npm run build`.
// GitHub Pages cannot send custom headers, so the policy is a meta tag. Browsers then run only
// scripts served from this site and the inline scripts listed here by their hash.
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = join(import.meta.dirname, '..', 'out');
const marker = /<meta charset="utf-8"\s*\/?>/i;
const files = readdirSync(out, { recursive: true }).filter((f) => f.endsWith('.html'));

for (const file of files) {
  const path = join(out, file);
  const html = readFileSync(path, 'utf8');
  if (!marker.test(html)) throw new Error(`${file} has no charset tag to place the policy after`);
  const hashes = new Set();
  for (const [, attributes, code] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (/\ssrc=|application\/ld\+json/.test(attributes)) continue;
    hashes.add(`'sha256-${createHash('sha256').update(code).digest('base64')}'`);
  }
  const policy = [
    "default-src 'self'",
    `script-src 'self' ${[...hashes].join(' ')}`,
    "style-src 'self' 'unsafe-inline'", // React writes inline style attributes
    "img-src 'self' data:",
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'none'", // the contact form opens an email app and never submits
  ].join('; ');
  writeFileSync(path, html.replace(marker, (tag) => `${tag}<meta http-equiv="Content-Security-Policy" content="${policy}"/>`));
}
console.log(`Content Security Policy added to ${files.length} pages`);
