# saludonnet technical repair report

Measured: 20 November 2026  
Comparison conditions: Next.js 16.4.6 production builds, `http://localhost:3002/`, Lighthouse 12.8.2 mobile simulated throttling, Chromium 147 headless, clean temporary profile, extensions disabled.

## Results

| Metric | Before | After | Change |
|---|---:|---:|---:|
| Performance | 55 | 71 | +16 |
| Accessibility | 96 | 100 | +4 |
| Best Practices | 100 | 100 | — |
| SEO on protected localhost | 66 | 66 | Expected local restriction |
| SEO in explicit production-equivalent mode | N/A | 100 | Passed |
| FCP | 1.94 s | 1.11 s | −43% |
| LCP | 5.52 s | 3.23 s | −41% |
| Speed Index | 4.56 s | 1.96 s | −57% |
| Total Blocking Time | 886 ms | 1,014 ms | +128 ms; run variability / remaining runtime bottleneck |
| CLS | 0 | 0 | Stable |
| Total transfer | 391,817 B | 253,473 B | −35% |
| Image transfer | 186,716 B | 76,866 B | −59% |
| JavaScript transfer | 154,465 B | 147,490 B | −5% |
| RSC prefetch transfer | 22,165 B | 0 B | −100% |

The public-mode SEO result used the reserved, non-resolving origin `https://seo-preview.invalid` only as an explicit build-time test value. It is not a claimed or configured production domain.

## Issue resolution matrix

| Issue | Original observation | Root cause | File changed | Fix implemented | Verification |
|---|---|---|---|---|---|
| Slow hero LCP | LCP 5.52 s; discovery audit failed | Hero was discoverable but had no high fetch priority; first correction exposed `loading="lazy"` | `src/app/page.tsx`, `next.config.ts` | Added `fetchPriority="high"`, `loading="eager"`, quality 60 and allowed image quality | All three LCP-discovery checks pass; hero transfer 28.2 KiB → 23.3 KiB; LCP 5.52 s → 3.23 s |
| Oversized product imagery | Four 750×750 responses rendered near 143×143 | `sizes` declared 100vw through 520 px while CSS used two columns above 390 px | `src/components/homepage-medicine-card.tsx` | Added server-rendered card images with breakpoints matching the actual grid | Product variants 750 px → 384 px; combined card transfer about 158.5 KiB → 53.5 KiB |
| Global hydration boundary | Cart state loaded on every route | Root layout wrapped the entire site in `CartProvider` | `src/app/layout.tsx`, cart/checkout/product layouts | Moved cart context only to the routes that consume it | Homepage no longer contains the cart client module; cart and checkout smoke checks pass |
| Static navigation prefetch work | 22.2 KiB RSC fetches during page load | App-router links in the static shell and homepage prefetched destination payloads | `src/app/page.tsx`, `site-header.tsx`, `site-footer.tsx` | Used ordinary crawlable anchors for the static site shell and hub page | Zero Fetch/RSC transfer in the final Lighthouse network log; internal-link validator passes |
| JavaScript cost | About 154 KiB JS; high TBT | Next App Router/React client router runtime remains even on this prerendered route | Same files above | Removed avoidable application client boundaries; did not weaken functionality or replace framework internals | JS reduced to 147 KiB, but final TBT remained 1,014 ms; documented as a limitation |
| Contrast failures | 17 failing nodes | Small muted labels were below 4.5:1 on ivory, beige and sage backgrounds | `src/app/globals.css` | Darkened muted, kicker, brand subtitle and catalog-label colors | Lighthouse Accessibility 100; zero contrast failures |
| Label-in-name failure | Brand link accessible name omitted visible subtitle | `aria-label="Inicio de saludonnet"` overrode visible link text | `src/components/site-header.tsx` | Removed the conflicting accessible-name override | Label-in-name audit passes |
| Mobile menu hydration | Menu needed React state sitewide | Header was a client component solely for open/close state | `site-header.tsx`, `globals.css` | Replaced it with native accessible `<details>/<summary>` interaction | Opens at 390 px in clean Chromium; no header client component |
| Local SEO score 66 | Lighthouse reported page blocked from indexing | Deliberate localhost `noindex` and `robots.txt` disallow | No safeguard removed | Kept local noindex, no canonical and empty sitemap | Local `npm run check:seo` passes its protected-environment assertions |
| Production SEO readiness | AITDK inferred crawler restrictions from localhost | No verified public origin was present in the tested environment | Existing `store.ts`, `seo.ts`, `robots.ts`, `sitemap.ts` verified | Tested current environment-aware behavior without inventing a real domain | Public-equivalent Lighthouse SEO 100; index/follow, absolute canonical/schema, allow rules and 13 sitemap URLs verified |
| Heading count concern | Screenshot reported 1 H1, 10 H2, 14 H3 | Count alone was treated as a warning despite a valid hierarchy | No content removed | Verified semantics; product records remain H3 under the catalog H2 and guide cards remain H3 under their H2 | Runtime hierarchy is 1 H1, 10 H2 and 11 H3; browser test confirms one H1 and ten H2 |
| Medicine safeguards | Must not become commercial | Informational catalog intentionally contains unverified references | No publication-status changes | Preserved no price, stock, add-to-cart or checkout path for references | Draft validation passes: 10 unpublished records and 20 local photos; checkout remains disabled |

## SEO and crawler behavior

### Localhost

- All pages remain `noindex`.
- `robots.txt` disallows `/` for every crawler.
- Canonicals are omitted.
- Sitemap is empty.

### Verified HTTPS configuration

The production-equivalent build verified:

- Homepage and medical guides emit `index, follow`.
- Canonicals, Open Graph URLs and JSON-LD identifiers use the configured HTTPS origin.
- `/shop` remains `noindex, follow` with no canonical.
- Sitemap contains exactly 13 eligible absolute URLs and excludes `/shop`, utility routes, drafts and localhost.
- `robots.txt` allows public crawling and points to the absolute sitemap.

The public rules currently use `User-agent: *`. This does not distinguish search indexers, AI-search discovery bots, training crawlers and other agents. No crawler-specific policy was invented because the site owner has not supplied an AI training/access policy. Therefore no claim is made that any named bot has successfully crawled a deployed site.

## Structured data

- `Organization` and `WebSite` remain on the site shell.
- Medical guides retain `MedicalWebPage` and `BreadcrumbList`.
- Public-equivalent identifiers are absolute and share the configured origin.
- No medical credentials, ratings, reviews or unsupported entities were added.

## Responsive and browser verification

- Clean Chromium checks passed at 390, 410, 768 and 1440 px.
- No horizontal overflow was found.
- Native mobile navigation and FAQ disclosure controls work.
- Hero, images and ten H2 sections remain rendered.
- CLS stayed at 0.
- Images loaded and checkout stayed disabled.
- No browser console, hydration or network loading errors were reported.

## Remaining limitations

1. The performance target of 90+ and LCP target of 2.5 s were not reached. The remaining dominant cost is Next.js/React App Router runtime execution under Lighthouse's simulated mobile CPU throttling. Two bounded correction passes were completed; no content was hidden and no security or accessibility feature was weakened to chase a score.
2. Final TBT was 1,014 ms versus the 886 ms baseline despite less JavaScript and no prefetch requests. Intermediate and final audits showed substantial run-to-run main-thread variance on this shared workstation. The raw JSON is retained rather than selecting a more favorable rerun.
3. The single 8.8 KiB stylesheet remains render-blocking, but Lighthouse estimated zero direct savings for its legacy opportunity audit. Splitting it would add complexity without evidence of a meaningful gain.
4. Google, Bing and AI crawler access cannot be confirmed until a real verified domain is deployed and tested. No third-party GEO retest was performed, so no AITDK score improvement is claimed.

## Evidence

- `artifacts/performance/lighthouse-before.json`
- `artifacts/performance/lighthouse-after.json`
- `artifacts/performance/lighthouse-seo-preview.json`
- `artifacts/performance/seo-preview-validation.json`
- `artifacts/seo/validation-report.json`
