# Vishn AI — Public Website

Public website for Vishn AI (`https://github.com/Vishn-AI/website`), built with React 19, TypeScript and Vite 6 using modular CSS custom properties and self-hosted SIL OFL typefaces (Inter Variable, Source Serif 4 Variable, DM Mono via Fontsource). No external font, tracking or analytics requests are made.

## Routes

| Route | Content |
| --- | --- |
| `/` | Home — mission statement, interactive 9-stage operational cycle panel, product and research pillars, live product evidence with real screenshot, topic links |
| `/product` | Product — verified live deployment snapshot, problem framing, micro-operation guarantees, interactive 9-stage cycle, searchable 10-worker permission contracts, labelled synthetic run evidence, filterable release-state ledger |
| `/research` | Research — research area carousel, featured study carousel with real reproduced charts, ambition vs demonstrated-results framing, G0–G5 evidence gates, searchable/filterable/sortable evidence ledger with Gallery and Ledger views |
| `/research/<slug>` | Eight detailed research pages (2 programmes + 6 experiments `exp-001`…`exp-006`, including `exp-005` G0 protocol and `exp-006` negative pilot finding) with formal models, baselines, results tables, limitations, reproduction commands and commit-pinned artifact links |
| `/company` | Company — purpose, connected product/core/research layers, reporting principles, public governance and repository links |
| `/contact` | Contact — real working contact routes (GitHub Issues and live Sesha), public-data boundary notice, and a local Markdown brief builder that copies to clipboard or opens a prefilled GitHub issue (`?intent=pilot` supported) |
| Any unmatched path | Honest 404 page with links back to primary pages |

Legacy `.html` paths (`/index.html`, `/product.html`, `/research.html`, `/company.html`, `/contact.html`) are normalized to their clean canonical routes in the client router (`src/router.tsx`) with query strings and hashes preserved.

There is intentionally **no News route or nav item** and no careers, pricing, login or generic FAQ sections.

## Commands

```bash
npm install
npm run dev          # materializes logo + starts Vite dev server
npm run typecheck    # tsc --noEmit
npm test             # node --test tests/*.test.mjs (asset hash, boundary and content integrity tests)
npm run build        # typecheck + production build into dist/
npm run preview      # preview production build locally
npm run check        # typecheck + test + build
```

Dependencies in `package.json` are pinned to exact versions.

## Exact logo handling

The official logo file is used **byte-for-byte unmodified** (`SHA-256: 1abc4e0ed6c358b1d549c84b2c8b315a9849ceeb7119a934f0a96d43400c0dc3`, 56,688 bytes).

- `src/assets/logoBase64.ts` stores the exact PNG bytes losslessly as base64 and exports a data URL for React `<img>` elements (`object-fit: contain`, native 1:1 aspect ratio, never cropped or redrawn).
- `scripts/materialize-assets.mjs` runs before `dev` and `build` and writes `public/VishnAILogo.png` (favicon, OG image and static URL) after verifying the SHA-256 digest.
- `public/VishnAILogo.png` is gitignored so a clean checkout always regenerates verified bytes before building.

## Evidence and truth boundaries

- Product claims and worker permissions come from live verified public endpoints and repository source pinned in `src/data/site.ts` (`CORE_PIN`, `SESHA_PIN`, `RESEARCH_PIN`).
- Sesha's public API does not send `Access-Control-Allow-Origin` headers, so pages display a timestamped verified snapshot with direct new-tab links to live `/api/health` and `/api/investigations/capabilities` JSON rather than issuing cross-origin browser fetches that would fail with CORS console errors.
- All sample product metrics come from Sesha's labelled synthetic `DEMO-` dataset and are explicitly labelled as synthetic — not customer outcomes.
- Research pages distinguish G0 specifications, unexecuted scaffolds, synthetic mechanism studies and negative pilot findings. EXP-004 documents both the stale committed `results.json` values and the verified current-HEAD re-run values. Unexecuted suites are never reported as passing.
- Contact never invents an email address or simulates a form submission. Every submission path opens a real GitHub issue URL or repository issue form.

## Contact issue template

`.github/ISSUE_TEMPLATE/sesha-pilot-enquiry.yml` provides the structured public enquiry form used by Sesha's pilot links and by `/contact?intent=pilot`.

## Deployment

- Build output: `dist/`.
- Cloudflare Pages: `public/_redirects` rewrites unknown paths to `/index.html` (SPA fallback) while serving hashed `/assets/*` directly; `public/_headers` sets basic security headers. Build command `npm run build`, output directory `dist`.
- Any other static host works as long as extensionless paths fall back to `index.html`.
