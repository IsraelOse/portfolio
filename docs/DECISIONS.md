# Decision log

## 1. Next.js with static export
The build plan's main recommendation. It produces plain files, so hosting needs no server.

## 2. Plain CSS with design tokens
The site has one theme and a small set of components, so a CSS framework would add a dependency without saving work.

## 3. Darker accent for text
The site uses the blues of victorxai.com's light theme, at IO's request on 2026-12-29 (it was orange-gold before). `--accent` (`#0d59f2`) is for buttons and decoration, and small text uses `--accent-ink` (`#104dc6`).

## 4. Self-hosted font
Poppins is bundled with the site, so visitors' browsers make no requests to Google Fonts.

## 5. Dashboard images instead of live embeds
There are no Tableau Public links yet. The Dashboards section shows images until there are.

## 6. Unfinished content stays hidden
Missing contact links, the resume PDF and unapproved projects are left out rather than shown as placeholders.

## 7. Publish only from GitHub Actions
A Windows build of Next.js 16.5.3 saved the page-preload files under the wrong names, which caused 404 errors in the browser. Builds for the live site run on Linux.

## 8. Profile sidebar and page panel
From 1,100 pixels wide, the profile card is a sidebar that stays in view and each page sits in one white panel with the menu in its corner. Below that the profile folds into a bar, and on phones the menu moves to the bottom of the screen.

## 9. Contact form without a server
GitHub Pages only serves files, so the form opens the visitor's email app with the message filled in. No message data passes through a third party.

## 10. Tool logos
Logos in `public/icons` come from Devicon (MIT) and Simple Icons (CC0). Neither has Tableau, Power BI or Excel, so those use plain line icons.

## 11. Security policy in each page
GitHub Pages cannot send security headers. Each page carries a Content Security Policy meta tag instead, with a hash for every inline script, so injected scripts are blocked. Putting Cloudflare's proxy in front would allow real headers, but it can stop GitHub from renewing the HTTPS certificate, so DNS stays "DNS only".

## 12. Pinned workflow actions
Workflow actions are pinned to exact commits, so a changed release tag cannot alter how the site is published. Dependabot proposes updates monthly.

## 13. Weekly check of the live site
`live-check.yml` tests the published site for HTTPS, the certificate's expiry date, search settings and known package vulnerabilities. GitHub reports a failure by email.

## 14. Live forecasts without a server
The Prophet pipeline runs once a day in its own repository and publishes `forecasts.json` on a `forecast-data` branch. This site reads that file while it is built, and a schedule rebuilds it. Visitors' browsers contact no other service. If the file is missing or malformed, the build fails and the last good version stays online.

## 15. Blinking menu link
IO asked for "Live Analytics Project" to blink red in the menu. It swaps red and white every 0.8 seconds, so the words stay readable, and it pauses on hover and focus. It does not blink for visitors who have asked their device for reduced motion.

## 16. Resume from LinkedIn's export
LinkedIn does not let ordinary websites read a member's jobs or education, and copying the profile page automatically breaks its rules. The Resume page reads `Positions.csv` and `Education.csv` from LinkedIn's own data export instead. Without `Positions.csv` there is no Experience section, and without `Education.csv` the list in `content/site.ts` is used.

## 17. The forecast page tells a story
Reviewers could not tell what the page showed or why. It now runs from the group study that inspired the project, through the first version and its problems, to the mathematical model, the five planned models and the results. The first version's charts are kept in a section that opens on request.

## 18. Simulated accounts
The pipeline repository publishes `accounts.json` on its `account-data` branch, and this site reads it while it is built. The accounts section stays hidden until that file exists. The calendar shows each day's percentage and dollar amount as well as a colour, so it does not depend on telling red from green. Set `ACCOUNTS_FILE` to a local file to preview it.

## 19. Formulas in MathML
Browsers draw MathML themselves, so the formulas need no library and no extra font.

## 20. Full reports as PDF
The Model 1 report is served from `public/reports`. Each later model can add its own file there, linked from its section of the forecast page.
