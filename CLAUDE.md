# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

The production marketing site for **Arperture Media**, live at **arperture.io**. Arperture is a **digital video production studio** for small businesses and DTC/SaaS brands, leading with motion graphics for social media (Feed in Motion), plus brand films, ads, and short-form social content. The site positioned itself as "AI video production" until Nov 2026; the title, descriptions and `ORG_JSONLD` now say "Digital Video Production for Small Businesses". Don't reintroduce "AI video production" as the headline. The site's one main action is booking a discovery call. The small-business services it used to lead with (AI consulting, AI fluency training, Web Visibility / SEO-GEO-AEO audits) were dropped in Nov 2026 and should not be reintroduced. It's a **Next.js 15 App Router** app built as a **fully static export** and deployed on **Vercel**. Pushing to `main` auto-deploys.

It was recreated from an HTML/CSS prototype exported from Claude Design; that original design source is preserved under `project/` and `chats/` (reference only — not part of the app, excluded in `tsconfig.json`).

## Commands

```bash
npm install
npm run dev      # local dev at http://localhost:3000
npm run build    # static export → ./out  (also runs TypeScript type-checking)
```

- **No test suite and no configured linter.** Type-checking runs as part of `npm run build` — treat a clean build as the bar before pushing.
- The build must succeed with `output: "export"`: every route is prerendered to static HTML in `out/`. If a page can't be statically generated, the build fails.

## Architecture

### Content lives in one file: `lib/data.ts`
This is the most important thing to know. **Almost all copy, data, pricing, and configuration is centralized in `lib/data.ts`** — portfolio work, case studies, blog posts (full bodies + FAQs), services, verticals, the 14-step process, enhancement pricing tiers, the FAQ list, nav items, footer links, social links, Calendly/Formspree constants, and the site-wide `ORG_JSONLD` structured data. **To change wording, prices, or add an item, edit `lib/data.ts`** — the page components just render it.

### Pages (`app/*/page.tsx`)
One folder per route (server components). Dynamic routes use `generateStaticParams` fed from `lib/data.ts`:
- `app/blog/[slug]` — one page per `BLOG_POSTS` entry
- `app/portfolio/[slug]` — one page per `CASES` entry (case studies)

### Components (`components/`)
Server by default; these are `"use client"` because they're interactive:
- `Nav.tsx` — sticky nav (Work, Services, Motion, Brands, About, Blog, Contact + Book a call), mobile drawer (`usePathname` for active state)
- `HomeHero.tsx` — the former homepage hero, a video wall of five tilted, drifting columns of silent loops from `WALL_COLUMNS` (`public/media/wall/<id>.mp4` + `.jpg`). **Not mounted since Nov 2026**, when the homepage started leading with Feed in Motion; kept in case the wall is wanted on a films page.
- `WorkGrid.tsx` — portfolio grid from `PROJECTS` (filter chips, hover-to-play, `masonry` or `uniform` layout)
- `Lightbox.tsx` — shared player: YouTube (`youtube-nocookie`, plays with sound) when `youtubeId` is set, else a self-hosted `film` (with sound; framed by `filmShape`), else the loop. Full films too big for the repo live in the Cloudflare R2 bucket `arperture-films` (`FILMS_BASE` in data.ts; web encodes kept in Drew's `Portfolio/_website-full`): encode 1080p H.264/AAC with `+faststart`, upload as `<key>.mp4`, then set `film: r2("<key>")`.
- Every `PROJECTS` entry needs an honest `label` ("Client work · …" only for cleared clients, "Spec · …" for spec work) and a `year`. No real-brand IP in spec work.
- `ContactForm.tsx` — posts to Formspree (`FORMSPREE_ENDPOINT` in data.ts), then `location.replace`s to `/thank-you/` — the noindex page Google Ads conversion tracking keys on. Keep it a full page load, not `router.push`.
- `CalendlyButton.tsx` / `lib/calendly.ts` — opens the Calendly popup widget (script loaded in `app/layout.tsx`)
- `BlogShare.tsx` — share buttons + copy-link
- `components/motion/` — the `/motion` (Feed in Motion) page. `SamplePost`/`HeroPhone`/`PackageCard` draw canvas sample posts from `lib/motion-posts.ts` (scene functions tuned frame by frame: change paint, not timing) on one shared `requestAnimationFrame` loop (`loop.ts`) that only redraws on-screen canvases. `StyleGallery` is the filterable 15-second style gallery plus viewer (`#style-NN` deep links). `Founding` hides the founding offer by date in the browser.
- `ui.tsx` (`Kicker`, `H1`, `H2`, `GhostLink`) and `icons.tsx` are presentational helpers

### Styling
Two layers, no CSS framework:
- `app/colors_and_type.css` — the Arperture design-system tokens (v3). One family, **Archivo** variable (condensed 62% width / 800 weight uppercase for display, normal width for body), loaded via CDN `@import` — **do not self-host / swap to `next/font`.** Warm dark ground `#12100E`, paper text `#F1ECE3`, one **amber** accent `#E9A23B`. Dark only (no light theme). Legacy cyan/coral/purple/blue token names still exist but resolve to amber or warm neutrals; don't add new gradients, glows, or mono "kicker" labels.
- `app/globals.css` — reset, reusable classes (`.btn*`, `.card*`, `.wrap`, `.nav*`, hover/focus states), responsive breakpoints, and the `arpSpin` keyframe.
- Pattern: **inline `style` objects for one-off layout; CSS classes for anything needing `:hover`/`:focus`/media queries** (inline styles can't express those). The accent color is amber via `--accent`. Buttons are square-ish (3px radius); cards and media use 6px.

### SEO / GEO (a core requirement — don't regress it)
- Every page's `metadata` sets `alternates: { canonical: "/route/" }` (note trailing slash — `trailingSlash: true` is on).
- Site-wide **Organization/ProfessionalService + WebSite JSON-LD** is injected in `app/layout.tsx` from `ORG_JSONLD`.
- `FAQPage` JSON-LD on `app/faq` and each blog post; `BlogPosting` JSON-LD on blog posts.
- `/motion` carries its own JSON-LD (`Service` with an `OfferCatalog` of every motion price, plus `FAQPage` from `MOTION_FAQS`), built in `app/motion/page.tsx` from the same constants the page renders, so prices cannot drift. It also has a plain-text list of every style under the gallery so all style names and business types are in the HTML. Gallery posters keep empty `alt` on purpose: the name sits in text beside each one.
- `app/sitemap.ts`, `app/robots.ts`, and `public/llms.txt` — keep these in sync when adding routes.

## Conventions & gotchas

- **Adding a page:** create `app/<route>/page.tsx` with a `metadata` export including `alternates: { canonical: "/<route>/" }`; add the path to `app/sitemap.ts`; add a nav/footer link in `lib/data.ts`.
- **Metadata routes need `export const dynamic = "force-static"`** (`app/sitemap.ts`, `app/robots.ts`) — required under `output: "export"`, or the build errors.
- **Anything interactive** (state, effects, event handlers, browser APIs) must be a `"use client"` component.
- **Images:** use `next/image` with local assets in `public/assets/`. The export runs with `images: { unoptimized: true }`, so **compress source images before adding them** (the repo uses resized progressive JPEGs; large PNGs hurt Core Web Vitals). Photographic covers double as OG images, so keep them JPEG.
- **Brand text rules:** H1s render uppercase (via `textTransform`), H2s use title case — keep this consistent with existing pages.
- Business facts (phone, Leesburg VA address, socials, founder) live in `ORG_JSONLD` and the footer/contact data — update them together.

## Feed in Motion (`/motion`)

- **The homepage leads with motion** (`app/page.tsx`): motion hero with the phone, the full motion price list, six picked styles that deep-link into the `/motion` viewer, then "Films and Ads" (the generative work, the two audience doors, spec ads, the series). "Motion" is the first nav item. The owner plans to move the business from generative video to motion video. The site-wide positioning (title, descriptions, `ORG_JSONLD` with its `slogan` and `knowsAbout`, the top of `llms.txt`, footer, About) says "digital video production" since Nov 2026. The services page and older blog posts still describe the AI video offer, which is fine: it is still offered.
- Shared style helpers (ready list, numbering, poster paths) live in `lib/motion-styles.ts`; both the gallery and the homepage strip use them.

- Prices, founding-offer spots and dates, steps and terms are config in `lib/data.ts` (`MOTION_BUMPER`, `MOTION_PACKAGES`, `MOTION_FOUNDING`, `MOTION_ADDON`, `MOTION_STEPS`, `MOTION_TERMS`, `MOTION_FAQS`). Update `public/llms.txt` when a price changes. The $100 Logo Bumper is the low-priced way in, meant to lead to the packages; it sets the "From $X" lines (`MOTION_FROM`) on `/motion` and the homepage.
- The style gallery is data-driven from `lib/motion-styles.json`. Source clips live in Google Drive in two places: arperturemusicllc@gmail.com `Motion Graphics/15 Sec Explainers - Final With Audio` (styles 1–45, indexed by `_Index.csv`) and drew@arperture.io `04 Motion Graphics Styles/2D Atlas Styles` and `/3D Styles` (styles 46 on). File names are `<Type>_<Style>_<Niche>_15s.mp4`. The Drive connector cannot download files over 10 MB, so most originals have to be encoded on a machine that has them. To add styles: run `scripts/encode-styles.sh <clips folder>` (writes 720p copies and posters to `public/media/styles/`), then `node scripts/motion-styles.mjs [path/_Index.csv]`. Only styles marked `ready` (clip and poster on disk) render.
- The shops in the canvas sample posts are invented; keep the "made up for demonstration" note next to them.
- Brand Quickies was sunset in Nov 2026 and replaced by this page. Don't relink it; the Yield reel stays on its case study as past client work.

## Blog

- Posts are `BLOG_POSTS` entries in `lib/data.ts` (newest first, `id` = `blog-N`, highest + 1). Body blocks are `h2`, `p`, or `img` only (no lists or tables). Every post needs `metaDescription`, `datePublished`, and 3 FAQs (they render on-page and become FAQPage JSON-LD).
- Add each new post to `public/llms.txt` under **Writing**. The sitemap picks posts up automatically.
- Categories in use: `AI for Business`, `Craft & Process`, `Technique`, and `AI News`.
- **AI News** is a weekly roundup (AI video, advertising, media, small business) drafted by a scheduled task every Monday. It reuses the standing cover `/assets/blog-ai-news.jpg`, ships on a `blog/ai-roundup-YYYY-MM-DD` branch as a draft PR, and is merged only after the owner approves the Vercel preview.
- Never merge a blog post to `main` without the owner's explicit approval. See `.claude/skills/publish-blog-post/SKILL.md` for the full checklist.

