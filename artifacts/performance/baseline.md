# Clean production baseline

Measured: 20 November 2026  
URL: `http://localhost:3002/`  
Build: Next.js 16.4.6 production build  
Audit: Lighthouse 12.8.2, mobile simulated throttling, Chromium 147, headless, clean temporary profile, extensions disabled

## Scores and metrics

| Metric | Clean baseline |
|---|---:|
| Performance | 55 |
| Accessibility | 96 |
| Best Practices | 100 |
| SEO | 66 |
| FCP | 1.94 s |
| LCP | 5.52 s |
| Speed Index | 4.56 s |
| Total Blocking Time | 886 ms |
| CLS | 0 |
| Time to Interactive | 5.7 s |
| Total transfer | 383 KiB |
| Main document transfer / decoded | 19,095 B / 103,418 B |

The screenshot score of 61 was not used as the engineering baseline because its browser profile, extensions, server mode and throttling conditions were not reproducible. Under the controlled conditions above, the score was 55.

## Measured bottlenecks

1. The LCP element is the hero `<img class="store-hero-image">`. It was discoverable and eager, but lacked `fetchpriority="high"`. The optimized 750 px response transferred about 28.2 KiB; Lighthouse estimated roughly 10.3 KiB additional compression savings.
2. The four catalog cards requested 750×750 image variants while rendering at about 143×143 CSS pixels in the 412 px Lighthouse viewport. Together they transferred about 158 KiB and Lighthouse estimated about 136–158 KiB avoidable transfer.
3. The root `CartProvider` and interactive header made the full site a hydrated client boundary. JavaScript transferred about 154 KiB, decoded to about 500 KiB, and script evaluation accounted for about 2.15 s of main-thread work. Lighthouse reported 886 ms TBT and about 28 KiB unused JavaScript.
4. One 8.8 KiB stylesheet was render-blocking. Lighthouse estimated zero direct savings for the legacy audit, so it was not treated as a primary bottleneck.
5. There were no third-party scripts, web fonts, layout shifts or oversized DOM findings. Static JavaScript uses immutable one-year caching; the prerendered document was a cache hit.

## Genuine accessibility findings

- Seventeen small-text contrast failures affected the brand subtitle, dark kickers, catalog labels and two muted paragraphs.
- The brand link used `aria-label="Inicio de saludonnet"`, which did not contain all visible link text and failed WCAG label-in-name.

## Environment-only SEO findings

The Lighthouse SEO score of 66 was caused by the deliberate local `<meta name="robots" content="noindex, nofollow">` and `robots.txt` block. Localhost also intentionally emits no canonical and an empty sitemap. These protections are not production defects and must remain enabled.

Raw evidence: `artifacts/performance/lighthouse-before.json`.
