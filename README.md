# iooanalytics.com

Portfolio site of Israel Obokohwo. Built with Next.js and exported as static files.

## Run it
```bash
npm ci
npm run dev      # http://localhost:3000
npm run build    # writes the finished site to out/
npm test         # checks every built page in Chrome
```

## Where things live
| Path | What it holds |
|---|---|
| `content/site.ts` | Name, contact links, skills, education and headline figures |
| `content/projects.ts` | Every project and case study |
| `app/` | Pages |
| `components/` | Shared interface pieces |
| `app/globals.css` | Design tokens and styles |
| `scripts/add-csp.mjs` | Adds the browser security policy to every page after a build |
| `docs/DECISIONS.md` | Why things were built this way |

A `null` value in `content/site.ts` hides that item, so nothing half-finished appears on the site. Set `hidden: true` on a project to leave it out completely.
