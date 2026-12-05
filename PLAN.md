# PLAN.md: TAREK MUKHTAR Portfolio, implementation plan for Claude Code

The full design brief is in `docs/SPEC.md` (the client's master specification). This file is the
**execution plan**: phases, real content, constraints and acceptance criteria. Where this file
and SPEC.md disagree, this file wins (it reflects real data gathered from Tarek's repos and CV).

---

## 0. Environment constraints (read first, they are hard)

- Network: **only the npm registry is reachable.** No Google Fonts, no CDNs, no unsplash.
  - Do NOT use `next/font/google`. Use `next/font/local` with font files copied from
    `@fontsource-variable/manrope`, `@fontsource-variable/inter` (optional) and
    `@fontsource/ibm-plex-sans-arabic` (weights 300/400/500/600/700) into `src/fonts/`.
  - No remote images. All images are local under `public/`.
- Chrome for visual checks: `/usr/bin/google-chrome`, driven by `playwright-core`
  (already installed in `/home/claude/tools/node_modules`; or add it as a devDependency).
- Node 22. Use current stable: Next.js 15 (App Router), React 19, TypeScript strict,
  Tailwind CSS v4, next-intl v4, framer-motion (or `motion`), lucide-react, react-hook-form, zod.
- No database. Projects live in typed TS data files. (Spec §17: no DB unless needed.)
- Work in `/home/claude/portfolio`. Do not touch other folders except to read assets.
- `git init` and commit at the end of each phase (local only, do not push).

## 1. Assets you are given

`/home/claude/portfolio-assets/` (copy into `public/`, convert PNG → WebP with `sharp`,
quality ~82, keep originals out of `public/`):

```
profile/tarek.jpg                 real portrait (light grey bg). Use it, treated in
                                  monochrome/warm duotone to fit the dark palette.
documents/Tarek-Mukhtar-CV.pdf    real CV → public/documents/, wire to "Download CV"
projects/hm-mall/      01-home, 02-fashion, 03-catalog, 04-offers (1440x900 @1x), 05-mobile (390x844 @3x), 06-admin-login
projects/mazad/        01-home, 02-browse-filters, 03-mobile
projects/amar-cars/    01-home, 02-contact, 03-search   (data area shows loading: use 01 as cover only, crop top)
projects/packagetrack/ 01-dashboard, 02-mobile
projects/salahiyati/   01-mobile (@3x, the real UI), 02-desktop (phone mock on beige; crop to the phone)
projects/tawsil/       home, store, cart, tracking, login  (390-wide mobile design screens @3x)
projects/dawaee/       home, reminder, chat               (390-wide mobile design screens @3x)
```

These are REAL screenshots of Tarek's own work. Never replace them with illustrations.
Mobile screens should be presented inside a minimal, CSS-only device frame (thin #33312E
border, 40px radius, no fake notch brand) grouped 2–3 side by side on a dark surface.

## 2. Real content (use exactly; do not invent anything beyond it)

### Profile (`src/config/profile.ts`)
- name: TAREK MUKHTAR / طارق مختار
- title: Full-Stack Developer / مطوّر Full-Stack
- location: Tripoli, Libya / طرابلس، ليبيا
- email: 11talkomse@gmail.com
- github: https://github.com/TristanAlkomse-maker
- whatsapp: null, linkedin: null  (hide link when null)
- cvUrl: /documents/Tarek-Mukhtar-CV.pdf
- availability: `{ enabled: false, status: 'available' | 'limited' | 'unavailable' }` (hidden by default)
- languages: Arabic (native), English (B2), Russian (B2)
- Differentiator (real, from CV): background in law (LL.M. International Law, Belarusian
  State University) + SQL database administration experience → understands government,
  administrative and legal-office requirements before writing code. Use this in About;
  it is what makes the brand distinctive.

### Stats (`src/config/stats.ts`): every value `null` by default → section hides stats.
Leave comments explaining how to fill them. Do NOT show "Years of experience".

### Verified technologies (`src/data/technologies.ts`), only these:
Frontend: HTML, CSS, JavaScript, TypeScript, React, Tailwind CSS, Vite, PWA
Backend: Node.js, Express, Python, Django + DRF
Mobile: React Native (Expo), Flutter
Databases: Supabase (PostgreSQL), PostgreSQL, SQLite, SQL
APIs & Integrations: REST APIs, JWT auth, Supabase Auth, i18n (i18next)
DevOps & Deployment: Git, GitHub Actions (CI), Netlify, Vercel
Design & Prototyping: Canva, Claude Design (UI prototyping)
No percentage bars. Optional `level` field exists but is undefined for all.

### Projects (`src/data/projects.ts`)
Typed model per SPEC §11 plus: `visibility: 'public'|'private'|'concept'`,
`status: 'live'|'in-progress'|'completed'|'concept'`, `coverType: 'screenshot'|'typographic'`,
`gallery: {src, alt:{en,ar}, device:'desktop'|'mobile'}[]`.
Case study fields per locale; any empty field is not rendered (no "lorem").
Never claim client results except the one Tarek states himself (H.M accounting: errors < 1%).

| # | slug | Title EN / AR | Category | Visibility / status | Stack | Links | Cover |
|---|------|---------------|----------|---------------------|-------|-------|-------|
| 1 | hm-mall-website | H.M Mall Website / موقع إتش إم مول | Web Applications (+E-commerce) | public / live, featured | HTML, CSS, JavaScript | live: https://h-m-mall-website.vercel.app/youth-fashion-v2.html | hm-mall/01 |
| 2 | hm-mall-accounting | H.M Mall Accounting PWA / برنامج محاسبي لإتش إم مول | ERP Systems | private client / completed, featured | HTML, CSS, JS, Supabase (PostgreSQL), PWA | none | typographic |
| 3 | government-admin-system | Government Administrative System / منظومة إدارية لجهة حكومية | ERP Systems | private client / completed, featured | Python, Node.js, Express, SQLite, HTML, CSS, JS | none | typographic |
| 4 | optical-store-erp | Optical Store: Multi-branch ERP & POS / نظام إدارة فروع محلات النظارات | POS Systems | private / in-progress, featured | Django, DRF, JWT, SQLite→PostgreSQL, pytest, GitHub Actions | none | typographic (show module list) |
| 5 | tawsil | Tawsil: Delivery App / توصيل: تطبيق طلبات وتوصيل | Mobile Applications | public repo / in-progress, featured | React Native (Expo), TypeScript, Supabase, i18next | github: https://github.com/TristanAlkomse-maker/tawsil | tawsil screens |
| 6 | barber-co-app | Barber & Co. Store App / تطبيق متجر Barber & Co. | Mobile Applications | private client / completed | TypeScript, React Native (Expo), Supabase | none | typographic |
| 7 | mazad-car-market | Mazad: Car Marketplace / مزاد: سوق بيع وشراء السيارات | E-commerce | private / completed | HTML, CSS, JS, Supabase (Auth + Postgres), AR/EN | none | mazad/01 |
| 8 | amar-cars | Amar Cars Showroom / معرض عمار للسيارات | Web Applications | public / live | React 19, TypeScript, Vite, Tailwind, Supabase | live: https://amar-cars.netlify.app/ , github: https://github.com/TristanAlkomse-maker/amar.cars | amar-cars/01 |
| 9 | dawaee | Dawaee: Remote Pharmaceutical Care / دوائي: تطبيق الرعاية الدوائية عن بُعد | Mobile Applications | concept / in-progress (UI design phase) | Mobile UI/UX, product requirements | none | dawaee screens |
| 10 | salahiyati | Salahiyati: Expiry Tracker / صلاحيتي: تتبّع تواريخ الصلاحية | Other Solutions | public / completed | HTML, CSS, JavaScript | github: https://github.com/TristanAlkomse-maker/salahiyati-expiry-app | salahiyati/01 |
| 11 | packagetrack | PackageTrack: Shipment Tracking Demo / باكدج تراك: تتبّع الشحنات | Other Solutions | concept (demo) / completed | HTML, CSS, JavaScript | github: https://github.com/TristanAlkomse-maker/packagetrack-demo | packagetrack/01 |
| 12 | natura-tourism | Natura Tourism / ناتورا للسياحة | Web Applications | public / live | (fill later) | live: https://natura-tourism.netlify.app/ | **placeholder: needs screenshot** |
| 13 | reka-market | Reka Market / ريقة ماركت | E-commerce | public / live | (fill later) | live: https://reka-market.netlify.app/ | **placeholder: needs screenshot** |

Projects 12–13: a tasteful typographic cover with the project name + "Screenshots coming soon"
(EN) / "الصور قريباً" (AR), driven by a `coverType: 'typographic'` flag, so replacing it later
means only dropping a file and flipping the flag. Add a `TODO-CONTENT.md` listing exactly what
Tarek needs to provide (screenshots for 12, 13, 6; stack for 12, 13; WhatsApp; LinkedIn; stats).

Facts to use in case studies (all verified):
- Optical Store: branches, users & role permissions (admin/manager/cashier/stock) with JWT;
  products with auto-generated EAN-13 barcodes + QR, label printing; per-branch stock with
  atomic movements (no negative balance); customers, eye prescriptions, suppliers, purchase
  orders; POS checkout, invoices and refunds; inter-branch transfers with in-transit tracking;
  test-driven, CI on GitHub Actions. React frontend is the next phase.
- Tawsil: customer app for ordering from Tripoli restaurants and stores: browse stores,
  menus, cart, checkout, address/map picker, live order status steps; Arabic-first RTL,
  IBM Plex Sans Arabic; 43 unit tests passing, TypeScript strict.
- Dawaee: patients get medication reminders, drug-interaction alerts, chat with a pharmacist
  who can request read-only, revocable access to the medical file. Status: requirements doc
  + visual identity + core screens designed.
- Mazad: bilingual (AR/EN) marketplace: browse with filters (type, price, year, colour),
  add listing, user dashboard, auth + password reset, Supabase schema with RLS.
- Amar Cars: showroom site with inventory search & filters, car details, booking modal,
  and an admin dashboard with statistics; Supabase backend.
- H.M Mall Website: multi-page mall site (home, fashion district, product catalog with shop
  filter & search, offers, gallery, about) with an admin control panel login.
- H.M Accounting PWA: revenue & expense tracking, installable PWA; result stated by Tarek:
  "reduced accounting errors to below 1%" / "خفّض الأخطاء المحاسبية إلى أقل من 1%".
- Government system: designed & built for the Development and Operations Office of a
  government entity: frontend, backend, and database. No names, no screenshots (confidential).
- Salahiyati: tracks product expiry dates, sorted by urgency, with alerts. Arabic UI.
- PackageTrack: shipment tracking demo: track by number, status counters, recent shipments table.

## 3. Design direction (Minimal Luxury, see SPEC §3)

Tokens exactly as SPEC §3. Dark is default; light mode supported (`data-theme`).
Principles:
- Editorial, not dashboard. Big type, hairline `#33312E` rules, numbered sections (`01 —`).
- Gold `#C6AE82` only for: active nav indicator, section numbers, small labels, focus ring,
  one hairline accent per section. Never large fills, never gradients.
- Radius: 2–6px max. Shadows: almost none.
- Grid: 12-col, max-width 1320px, generous vertical rhythm (section padding 140–180px desktop).
- Motion: fade/translate 12px on reveal, 600ms, ease-out; image hover scale 1.03; respect
  `prefers-reduced-motion`. One signature element: a thin gold line that draws under the hero name.
- Hero: huge "TAREK MUKHTAR" wordmark + headline (SPEC §7), portrait in duotone on the
  opposite side (mirrors in RTL), TM monogram, availability pill only if enabled.
- TM monogram: an SVG geometric mark (T and M sharing one vertical stroke inside a thin square),
  reused for favicon (`app/icon.svg`), nav and OG image.
- Selected Work: asymmetric grid: first featured project spans 8 cols with a large screenshot,
  others alternate 4/6/6/4; typographic covers for private projects use the project initial
  in huge outlined type + category + "Private client project" label (looks intentional, not empty).
- Arabic: IBM Plex Sans Arabic, line-height 1.7 for body, no letter-spacing on Arabic,
  headlines slightly smaller than EN to balance visual weight. Numbers stay Latin digits.

## 4. Phases & acceptance criteria

**Phase 1: Scaffold.** Next 15 + TS + Tailwind v4 + next-intl (`/en`, `/ar`, default en,
middleware, `localePrefix: 'always'`), local fonts, tokens in CSS vars, theme toggle (no flash:
inline script), `<html lang dir>` per locale. ✅ `npm run build` passes; `/en` LTR, `/ar` RTL.

**Phase 2: Content layer.** `src/config/*`, `src/data/*`, `src/types/*`, `messages/en.json`,
`messages/ar.json` (natural professional Arabic, not literal; keep tech terms in English),
all 13 projects with both locales. Images copied & converted to WebP. ✅ `tsc --noEmit` clean.

**Phase 3: Layout & home sections.** Header (sticky, blurred dark, monogram + wordmark, links,
EN | AR switcher preserving path, theme toggle, mobile fullscreen menu), Hero, About (with
law-background differentiator + CV button), Expertise (6 editorial rows with related techs
and link to filtered projects), Services (9, framed as problems solved), Selected Work (top 6
featured + "All projects" link), Technology Stack, Philosophy, Process (horizontal desktop /
vertical mobile), Contact, Footer. ✅ All sections render in both locales, no overflow at 375px.

**Phase 4: Projects.** `/[locale]/projects` with category filters (URL `?category=`),
animated layout, featured first; `/[locale]/projects/[slug]` with `generateStaticParams`,
case-study sections (skip empty), gallery with lightbox (keyboard + Esc), visibility badge
(Public / Private client / Concept / In progress), live/GitHub buttons only when URLs exist,
prev/next project. ✅ All 13 detail pages statically generated in both locales.

**Phase 5: Contact backend.** `app/api/contact/route.ts`: zod validation (shared schema
with the client), honeypot field + min fill time (3s) + simple in-memory rate limit,
Resend via `fetch` to `https://api.resend.com/emails` using `RESEND_API_KEY`,
`CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`. If the key is missing → return 503 and the UI shows
an honest error with a mailto fallback. Never show success without a 2xx from Resend.
`.env.example` documented. ✅ Invalid payload → 400 with field errors; missing key → 503.

**Phase 6: SEO/a11y/perf.** Per-locale metadata, `alternates.languages` (hreflang), canonical,
`sitemap.ts`, `robots.ts`, `opengraph-image.tsx` (monogram + name, no remote fonts: load
local font file), JSON-LD Person + CreativeWork per project, skip link, focus-visible styles,
alt text everywhere, contrast AA (check #92908B on #101010 for body: if under 4.5:1 use it only
for ≥18px text; adjust secondary text to pass). ✅ build passes, no console errors.

**Phase 7: Visual QA (mandatory).** Run `npm run build && npm start`, then a playwright-core
script (`scripts/qa-shots.mjs`) capturing full-page screenshots of `/en`, `/ar`,
`/en/projects`, `/ar/projects/tawsil`, `/en/projects/optical-store-erp` at 1440 and 390 widths,
dark and light, into `qa/`. Open them, look at them critically, and fix: misalignment,
RTL mirroring errors, overflow, awkward Arabic line breaks, empty-looking areas, weak hierarchy.
Iterate at least twice. ✅ Report lists the screenshots and what was fixed.

## 5. Deliverables
- Working project in `/home/claude/portfolio` with `README.md` (Arabic + English: run, edit
  content, add a project in 3 steps, deploy to Vercel, env vars).
- `TODO-CONTENT.md`.
- `qa/` screenshots from the final iteration.
- Final message: phases done, any deviations, known gaps.
