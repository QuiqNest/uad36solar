# Changes from prototype

Every deviation from `UAD36Solar Standalone.html`.

| # | What changed | Why |
|---|---|---|
| 1 | Fonts self-hosted via @fontsource-variable instead of Google Fonts CDN | Eliminates render-blocking external request and third-party DNS lookup |
| 2 | Reveal animations handled by a single global IntersectionObserver script in BaseLayout instead of per-component React useEffect | React hooks cannot be used in .astro files; one shared observer is cleaner |
| 3 | Audiences and FinalCTA use client:visible hydration | Defer React hydration until sections enter the viewport; no visible difference |
| 4 | Hidden Netlify form stub added to index.astro | Netlify's build-time HTML parser must detect the form; it cannot parse React islands |
| 5 | FinalCTA form posts to Netlify Forms via fetch with error state | Prototype had a fake client-only submit with no network request |
| 6 | Timeline today entry computed at build time from server date | Timeline is a static .astro component; no client-side date logic needed |
| 7 | Privacy and Terms pages added | Required by the spec; not in the prototype |
| 8 | Footer includes Privacy and Terms links | Required by the spec |
| 9 | skip-to-content link added in BaseLayout | Accessibility requirement |
| 10 | aria-live on countdown wrapper, role/aria attributes on tab controls | Accessibility requirements |
| 11 | prefers-reduced-motion disables reveal animations globally | Accessibility requirement |
