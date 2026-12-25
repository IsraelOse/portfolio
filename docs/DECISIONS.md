# Decision log

## 1. Next.js with static export
The build plan's main recommendation. It produces plain files, so hosting needs no server.

## 2. Plain CSS with design tokens
The site has one theme and a small set of components, so a CSS framework would add a dependency without saving work.

## 3. Darker accent for text
The brand orange-gold `#d2963a` has too little contrast for text on white. It is used for buttons and decoration, and small text uses `--accent-ink` (`#85560f`), which meets WCAG AA.

## 4. Self-hosted font
Poppins is bundled with the site, so visitors' browsers make no requests to Google Fonts.

## 5. Dashboard images instead of live embeds
There are no Tableau Public links yet. The Dashboards section shows images until there are.

## 6. Unfinished content stays hidden
Missing contact links, the resume PDF and unapproved projects are left out rather than shown as placeholders.

## 7. Publish only from GitHub Actions
A Windows build of Next.js 16.5.3 saved the page-preload files under the wrong names, which caused 404 errors in the browser. Builds for the live site run on Linux.
