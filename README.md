# George Song

Next.js and TypeScript portfolio with a Coal Harbour watercolour. The profile, note and harbour remain visible without JavaScript.

## Local development

With Node 22 or 24, run `npm ci` and `npm run dev`. Edit the note, cards and links in `src/content/siteContent.ts`. The scene uses `src/components/Harbour.tsx`, four WebP paintings and two seal images in `public/harbour`, and a standalone animation in `public/harbour.js`.

## Interaction

Move the mouse across the water or tap to create ripples. Tap a seal to make it dive. Enter or Space on the scene sends a ripple from the centre. Use the lower right control to pause or play. The animation starts paused with reduced motion and suspends offscreen.

## Static hosting

GitHub Pages deploys from `main`. Vercel uses the same static output via `vercel.json` (Other preset). Build with `npm ci --include=dev && npm run build:static` and publish `out`. The final step removes hydration scripts and checks local references. Revisit this step if adding React client components.

## Analytics

Set `UMAMI_WEBSITE_ID` to the public website UUID from Umami Cloud in the Vercel project's Production environment, then redeploy. Only builds with `VERCEL_ENV=production` and a website ID include the tracker. Local builds, previews and GitHub Pages stay untracked by default.

The homepage records page views, `email-click`, `github-click`, `linkedin-click`, `profile-select` (tab) and `scroll-depth` (percent). Scroll milestones fire once per page at 25%, 50%, 75% and 100% of the scrollable distance. Profile hover previews are excluded.

Only `https://georgesong.vercel.app` sends events. Update the origin in `public/analytics.js` and its test when changing domains. The local script posts to [Umami's event API](https://docs.umami.is/docs/api/sending-stats) without cookies. It sends only the homepage path and referring origin for URLs, so query-based campaign tags are excluded. Do Not Track and Global Privacy Control disable collection.

Vercel serves the export with a strict Content Security Policy. Keep scripts, fonts and styles local, and avoid inline scripts and CSS. Run `node --test tests/analytics.test.cjs`, `npm audit` and `npm run build:static` when changing the client or dependencies.
