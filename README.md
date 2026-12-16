# George Song

Next.js and TypeScript portfolio with a Coal Harbour watercolour. The profile, note and harbour remain visible without JavaScript.

## Local development

With Node 22 or 24, run `npm ci` and `npm run dev`. Edit the note, cards and links in `src/content/siteContent.ts`. The scene uses `src/components/Harbour.tsx`, four WebP paintings and two seal images in `public/harbour`, and a standalone animation in `public/harbour.js`.

## Interaction

Move the mouse across the water or tap to create ripples. Tap a seal to make it dive. Enter or Space on the scene sends a ripple from the centre. Use the lower right control to pause or play. The animation starts paused with reduced motion and suspends offscreen.

## Static hosting

GitHub Pages deploys from main. Alternative Render settings are in `render.yaml`. Build with `npm ci --include=dev && npm run build:static` and publish `out`. The final step removes hydration scripts and checks local references. Revisit this step if adding React client components. Playfair Display and Caveat load from Google Fonts with local system fallbacks. The Geist font license is in `public/geist-license.txt`.
