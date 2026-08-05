# UAD 3.6 Solar

Landing page at uad36solar.com. Built with Astro 5, Tailwind CSS, and React islands. Hosted on Netlify.

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:4321.

## Build

```bash
npm run build
npm run preview
```

## Deploy

**The GitHub repo is not linked to Netlify. Pushing to `main` does not deploy anything.**
Every deploy is a manual upload from a machine with the repo checked out:

```bash
npm run build
npx netlify deploy --prod --dir=dist
```

Push to `main` as well, so the source is not stranded on one laptop.

To preview without touching production, drop the `--prod` flag. Netlify returns a
draft URL that serves the real headers, including the CSP.

Build command: `npm run build`
Publish directory: `dist`

Once the repo is linked in Site configuration > Build & deploy, pushing to `main`
will build automatically and this section can go back to saying so.

## How to update copy

All section copy is in the component files under `src/components/`. Static sections are `.astro` files. Interactive sections are `.tsx` files. Edit the string in the file, then build and deploy per the Deploy section above. Pushing alone does not publish.

## How to change the email notification destination

1. Log in to Netlify.
2. Go to Site configuration > Forms.
3. Find the `uad36-updates` form.
4. Under "Form notifications", add an email notification to the address you want.

## How to view form submissions

Log in to Netlify and go to Site configuration > Forms > uad36-updates.

## Regenerating the OG image

```bash
npm install
npm run gen-og
```

Then commit `public/og-image.png`.

## Daily rebuild (timeline today marker)

The "You are here" entry on the timeline is computed at build time. To keep it current, set up a Netlify scheduled build in Site configuration > Build hooks. Create a build hook, then use Netlify's scheduled functions or a cron service to POST to that hook once per day. The entry disappears automatically after November 2, 2026.

## Favicon files

The repo ships `public/favicon.svg`. You need to generate and commit:
- `public/favicon.ico` (32x32 ICO)
- `public/apple-touch-icon.png` (180x180 PNG)

Use any SVG-to-ICO converter with the `public/favicon.svg` source.
