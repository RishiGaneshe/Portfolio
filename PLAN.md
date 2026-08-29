# Portfolio Implementation Plan — Abhishek Ganeshe

## 1. Project Analysis

**State:** Untouched `create-vite` React starter. `App.jsx` / `App.css` / `index.css` are
template demo code (counter + Vite links). No routing, no design system, no components.

| Item | Finding | Decision |
| --- | --- | --- |
| Build | Vite 8 + `@vitejs/plugin-react` | Keep |
| Framework | React 19.2 | Keep |
| Lint | oxlint (`react/rules-of-hooks`) | Keep, must pass |
| Styling | Plain CSS, no framework | Keep — plain CSS + custom properties. No Tailwind/CSS-in-JS |
| Deps | react, react-dom only | Add only self-hosted fonts (`@fontsource*`). No animation/UI libs |
| Template files | `App.css`, `index.css`, `assets/hero.png`, `react.svg`, `vite.svg`, `public/icons.svg`, `public/favicon.svg` | Delete / replace — zero useful work to preserve |

**Sources of truth cross-referenced:** `data/portfolio_data.md`,
`data/abhishek_ganeshe_portfolio_knowledge_base.md`, and the résumé PDF (text extracted).
All three agree. Every factual claim on the site traces to one of them.

## 2. Image Inventory & Selection

| File | Dimensions | Reading | Decision |
| --- | --- | --- | --- |
| `me-black-t-gpt_1.png` | 799×874 | Studio portrait, black tee, warm amber key light halo, near-black background, strong subject separation, direct calm gaze | **PRIMARY — hero portrait.** Defines the palette |
| `me-in-suit-gpt-2.png` | 687×1024 | Formal navy suit headshot, light grey studio background, clean crop | **SECONDARY — About portrait.** Establishes professional credibility |
| `file_...c7d88207....png` | 1192×1319 | Real mirror selfie, navy shirt — phone in frame, cluttered domestic background | Unused: phone occludes torso, background noise |
| `IMG_20260823_015931.jpg.jpeg` | 3072×4096 | Mirror selfie, face hidden behind phone | Unused: face not visible |
| `IMG-20260819-WA0013.jpg.jpeg` | 1254×1254 | Circular line-art avatar illustration | Unused: illustrated style clashes with photographic direction |
| `file_...476082119....png` | 1024×1536 | Hand-drawn infographic poster (skills/goals/routine) | Unused: text-heavy, illegible at web scale, duplicates site content |

**Why the black-tee portrait leads:** its warm amber rim light against near-black is
*already* the design system — it hands me a one-accent palette (brass on ink) that no other
developer portfolio uses, and it needs no background removal or synthetic treatment. The
suit headshot then carries the "recruiter-credible" register in About, on a light plate.

Processing: both re-encoded to WebP at 1x/2x widths with `srcset`; no faces cropped or
stretched; `object-fit: cover` with tuned `object-position`. Target < 220 KB total.

## 3. Creative Direction

**Concept: "The Request Path."**

The one thing that separates Abhishek from a Node.js CRUD developer is that he designs for
what happens *when things go wrong* — transactions, row-level locking, idempotency,
transactional outbox, audit logs, token blacklisting. The site is therefore built on the
metaphor every backend engineer lives in: **a request travelling down through layers**, with
each layer designed for failure.

Expressed as: a hairline **trace spine** down the left gutter that fills as you scroll, with
a node per section — a scroll indicator that is also the metaphor. Sections are layers.
Diagrams are the primary illustration language, not decoration.

**Register:** engineering-instrument editorial. Swiss type discipline, hairline rules,
numbered sections, monospace metadata, deep ink surfaces, one brass accent. Calm, precise,
expensive. Explicitly rejected: matrix rain, fake terminals, fake dashboards, neon,
glassmorphism everywhere, purple AI gradients, skill percentage bars, spinning logos.

**Theme:** single sophisticated dark theme (dark-only, deliberately — the primary portrait
is lit for it and one well-tuned theme beats two compromised ones).

## 4. Design System

### Color (dark, warm-neutral ink + brass accent)

| Token | Value | Use | Contrast on `--bg` |
| --- | --- | --- | --- |
| `--bg` | `#08080A` | Page base | — |
| `--bg-raise` | `#0D0D10` | Alternating section plate | — |
| `--surface` | `#121215` | Cards, panels | — |
| `--surface-2` | `#17171B` | Nested/active panels | — |
| `--line` | `rgba(255,255,255,.08)` | Hairline borders | — |
| `--line-strong` | `rgba(255,255,255,.15)` | Emphasis borders | — |
| `--text` | `#EDEDEF` | Body / headings | 16.4:1 |
| `--text-dim` | `#A1A1A8` | Secondary prose | 7.3:1 |
| `--text-mute` | `#8A8A93` | Mono labels, meta | 5.2:1 |
| `--accent` | `#E4A853` | Interaction, active state, key terms | 9.8:1 |
| `--accent-hi` | `#F2BC70` | Hover | 12.0:1 |
| `--accent-soft` | `rgba(228,168,83,.10)` | Accent fills | — |
| `--steel` | `#7FA8B8` | Second path in diagrams only | 6.8:1 |

Every text token clears WCAG AA at its intended size; verified numerically, not by eye.

### Typography

- **Sans (display + body):** Inter Tight, variable, self-hosted. Tight negative tracking at
  display sizes gives the editorial-Swiss voice.
- **Mono (metadata, diagram nodes, technical terms):** IBM Plex Mono 400/500, self-hosted.
- Two families, no more. Fluid scale with `clamp()`:
  `--fs-display 2.75→6.5rem` (0.95 lh, -0.035em) · `--fs-h2 2→3.4rem` · `--fs-h3 1.4→2rem` ·
  `--fs-lead 1.05→1.25rem` (1.6 lh) · `--fs-body 1rem/1.7` · `--fs-sm .875rem` ·
  `--fs-label .75rem` (uppercase, +0.14em).

### Spacing / grid / motion

- 4px base scale: `--sp-1..-12` = 4 8 12 16 24 32 40 48 64 96 128 160.
- Container `max-width: 1200px`, inline padding `clamp(20px, 5vw, 56px)`; `--wide: 1440px`.
- 12-col desktop / 6-col tablet / 1-col mobile. Gap `clamp(16px, 2.5vw, 32px)`.
- Radii 4 / 8 / 12 / 999 — mostly small, technical.
- Breakpoints: 480 · 768 · 1024 · 1280 · 1600.
- Easing `cubic-bezier(.22,.61,.36,1)`; durations 180ms (UI) / 500–700ms (reveal).

## 5. Information Architecture

```text
HERO           Who + what + the request path, in 5 seconds
01 PROFILE     The person, the principles, the credentials
02 WORK        Production experience — HR Vista, Compunic
03 CASE STUDIES  E-Commerce · MealEx · DocMind   ← visual centre of the site
04 ENGINEERING System layers · reliability patterns · security by design
05 CAPABILITIES  Grouped stack, with where each group was used
06 CONTACT     Closing CTA + verified channels
FOOTER
```

Nav = 6 items. Deliberate merges: engineering philosophy folded into **01 Profile**
(it *is* identity, not a separate topic); infrastructure folded into **02 Work** and **04
Engineering** (it is how things ship, shown in context); security and reliability are bands
inside **04** (dedicated visual weight, no extra nav noise); AI/RAG appears as the DocMind
case study + one capability cluster + one honest sentence in Profile — never as the headline.

**Journey:** land → *he builds backend systems that stay correct under failure* → he does it
in production today → here are three systems, at whatever depth you want → here is how he
thinks about the whole stack → here is the breadth → talk to him.

## 6. Hero

- H1 `Abhishek Ganeshe`; mono eyebrow `BACKEND ENGINEER · INDORE, INDIA`.
- Statement: *"I build backend systems that stay correct when things go wrong."* — earned by
  transactions / locking / idempotency / outbox / audit logging in the source data.
- Lead: Node.js · PostgreSQL · Redis · AWS; REST APIs, real-time systems, transactional
  workflows, and the infrastructure that runs them.
- CTAs: **View case studies** (primary) · **Get in touch** (secondary) · icon links GitHub /
  LinkedIn / Résumé (PDF copied from `data/` to `public/`).
- Portrait: primary image, hairline frame, brass corner ticks, subtle key-light vignette.
- Visual: compact **request path** — Client → Nginx/TLS → API (auth · RBAC · idempotency) →
  Service (transaction boundary) → PostgreSQL, with branch chips to Redis and Outbox/Events.
  Labelled as a composite of systems built, not a single deployment. One slow pulse travels
  the path; that is the site's only looping motion, and it *is* the metaphor.
- Status row: current role · focus areas · scroll cue.

## 7. 01 Profile

Two-column: narrative prose (three tight paragraphs — who/now, what he finds interesting
below the endpoint, where he is heading incl. AI-as-accelerator framing) + suit portrait on a
light plate with a metadata card (Currently / Based in / Education / Focus / Résumé).

**Operating principles** — 6 compact numbered cards, each one sentence, all traceable to the
knowledge base's stated priorities: Correctness first · Security is architecture · Failure is
the normal case · The database is part of the application · Simple over clever · Production
is the real test.

Education as a two-row hairline strip (B.Tech, IPS Academy, 2021–2025, CGPA 7.6/10; Class 12
CBSE, JNV Prabhat Pattan, 87.2%) — present, never dominant.

## 8. 02 Work

Timeline rail with two entries, each an engineering brief: role · company (linked) ·
location · dates · what he owned (résumé bullets, rewritten as ownership statements) · stack
chips · one purpose-built diagram.

- **HR Vista (05/2026 – present):** 5+ HRMS module APIs, 5 core modules built from scratch
  (auth, RBAC, employee, attendance, admin ops), Docker containerisation, production
  deployment across 3 layers. Diagram: `Code → GitHub Actions → Docker → Nginx → AWS → Production`.
- **Compunic (06/2025 – 03/2026):** schema optimisation across MongoDB + PostgreSQL
  (indexing, pagination, query optimisation); Redis across 3 named use cases. Diagram:
  request → Redis (sessions · token blacklist · hot reads) → indexed/paginated query → DBs.

No invented throughput, uptime, team size, or percentage improvements.

## 9. 03 Case Studies

Full-width editorial blocks, never generic cards. Each: index number, name, focus line,
verified links, problem statement, engineering challenge, bespoke diagram, and progressive
disclosure via an accessible tablist — **Architecture · Engineering decisions · Reliability &
security · Infrastructure** (only tabs with real content render). Recruiter reads the top;
engineer opens the tabs.

| # | Project | Focus | Bespoke diagram |
| --- | --- | --- | --- |
| 01 | Business-Agnostic E-Commerce Backend | Transactional correctness + reliable events | Transaction boundary (order + inventory + outbox row, one commit) → outbox drain → Razorpay webhook / SES / S3, with idempotency key at the edge |
| 02 | MealEx (mealex.in) | Real-time ordering + concurrency | Three concurrent requests → `SELECT … FOR UPDATE` gate → serialized commits → one consistent state; Socket.IO fan-out to clients |
| 03 | DocMind (rag.docmind.codewithrishi.fun) | RAG + semantic retrieval | PDF → extract → overlapping chunks → nomic-embed-text (768-d) → Pinecone → cosine top-k → context → answer |

E-Commerce has no verified public URL or repo, so it renders with no link row. No repository
URLs are invented anywhere; GitHub profile is the only source link.

## 10. 04 Engineering

- **Layer explorer:** 7 rows — Edge/TLS · API · Application · Data · Cache · Events &
  reliability · Infrastructure. Selecting a row (button, keyboard-operable, first open by
  default) reveals the concepts, the technologies actually used, and *where* they were used.
  Honest separation of "used in production", "used in projects", and "concepts I work with".
- **Reliability patterns:** 6 cards — idempotency, transactional outbox, row-level locking,
  database constraints, audit logging, webhook processing — each explaining *why*, not what.
- **Security by design:** stacked defense-layer visual — Transport (SSL/TLS) → Identity (JWT)
  → Authorization (RBAC) → Session invalidation (Redis token blacklisting) → Data integrity
  (constraints, transactions, audit trail) → Secure storage (S3). Plus one line on the
  application-security / ethical-hacking direction. No fake alerts, counters, or scan output.

## 11. 05 Capabilities

Bento clusters, no percentages, no badge soup: Backend · Data & storage · Performance &
caching · Reliability · Security · Cloud & infrastructure · DevOps · Integrations · AI &
retrieval. Each cluster carries a one-line "where this came from" note grounded in the data,
so breadth never reads as an unsupported claim.

## 12. 06 Contact

*"Let's build systems that survive production."* Primary `mailto:`, then LinkedIn, GitHub,
phone, location, résumé. Verified channels only — no Twitter/X, Instagram, Discord, Calendly.
No availability claim (unsupported by the data). Footer: name, role, links, build credit.

## 13. Navigation

Fixed slim header: `AG` monogram wordmark → hero; 6 numbered section links with
IntersectionObserver-driven active state; `Résumé` ghost button. Transparent at rest, hairline
border + backdrop blur after 24px scroll. Mobile: hamburger → full-screen overlay (Esc to
close, scroll lock, focus moved to panel, `aria-expanded`). Smooth scroll via CSS
`scroll-behavior` + `scroll-margin-top`, disabled under reduced motion.
Trace spine in the left gutter ≥1280px; 2px progress bar under the header below that.

## 14. Responsive Strategy

| | ≥1600 | 1280–1599 | 1024–1279 | 768–1023 | <768 |
| --- | --- | --- | --- | --- | --- |
| Hero | 2-col, portrait right, diagram beside statement | same, tighter | diagram below statement | 1-col, portrait after text at 56vh | 1-col, portrait 4:5, diagram vertical |
| Profile | prose + portrait 7/5 | 7/5 | 7/5 | stacked | stacked, portrait 3:4 |
| Work | rail + content | rail + content | rail + content | rail collapses to left ticks | no rail, hairline cards |
| Case study | diagram + tabs side-by-side | same | tabs under diagram | stacked | stacked; tabs scroll horizontally with snap |
| Diagrams | horizontal flow | horizontal | horizontal | 2-up wrap | vertical column |
| Capabilities | 3-col | 3-col | 2-col | 2-col | 1-col |
| Trace spine | shown | shown | hidden | hidden | hidden |

Diagrams are HTML/CSS grid + hairline connectors (not fixed-viewBox SVG) precisely so they
reflow to a single column instead of shrinking into illegibility. Guarantees: no horizontal
scroll at 320px, no clipped text, no distorted faces, touch targets ≥44px.

## 15. Accessibility

Semantic `header/nav/main/section/article/footer`; one `h1` (name), `h2` per section, `h3` per
case study. Skip link. Visible `:focus-visible` brass ring with offset, never suppressed.
ARIA tablist with arrow/Home/End keys for case studies; layer explorer as buttons with
`aria-expanded`; mobile menu with `aria-expanded` + Esc + scroll lock. Descriptive alt text on
both portraits; decorative diagram connectors `aria-hidden`, with every node label as real
text so no information is image-only. AA contrast verified. Full
`@media (prefers-reduced-motion: reduce)` path: no transforms, no pulse, no scroll animation,
final states rendered immediately.

## 16. Performance

No animation or UI libraries — CSS transitions/keyframes + IntersectionObserver + one
rAF-throttled passive scroll listener. Fonts self-hosted via `@fontsource` (no third-party
request, `font-display: swap`, latin subset only). Portraits → WebP `srcset` 1x/2x, explicit
`width`/`height` to reserve layout, hero `fetchpriority="high"`, About portrait
`loading="lazy"`. Animations restricted to `transform`/`opacity`; the hero pulse pauses when
off-screen. Reveal observers unobserve after firing. Target: single JS chunk well under
200 KB gzipped, no layout shift.

## 17. SEO

`<title>Abhishek Ganeshe — Backend Engineer</title>`, meta description, Open Graph +
Twitter card with a generated 1200×630 OG image, `theme-color`, `color-scheme: dark`, authored
monogram favicon, `lang="en"`. JSON-LD `Person` (name, jobTitle, address, email, sameAs
LinkedIn/GitHub, alumniOf, worksFor, knowsAbout) — accurate fields only. No canonical URL
(domain unknown). No fabricated social preview or ratings.

## 18. Security of the site

Static client-only build. No `dangerouslySetInnerHTML`, no third-party scripts, no analytics,
no secrets, no forms posting anywhere (contact is `mailto:`). External links get
`rel="noopener noreferrer"`.

## 19. Component Architecture

```text
src/
  main.jsx  App.jsx
  styles/    tokens.css  base.css
  data/      profile.js  experience.js  projects.js  engineering.js  stack.js
  hooks/     useReducedMotion.js  useActiveSection.js  useScrollProgress.js  useInView.js
  components/
    Nav.jsx  TraceSpine.jsx  SectionHeader.jsx  Reveal.jsx  Tabs.jsx  Chips.jsx
    Portrait.jsx  Footer.jsx  icons.jsx
    diagrams/ Flow.jsx  RequestPath.jsx  DeployPath.jsx  DataAccess.jsx
              TransactionOutbox.jsx  ConcurrencyLock.jsx  RagPipeline.jsx
              LayerExplorer.jsx  DefenseLayers.jsx
  sections/  Hero.jsx  Profile.jsx  Work.jsx  CaseStudies.jsx  Engineering.jsx
             Capabilities.jsx  Contact.jsx
  assets/    generated WebP portraits
```

Content lives in `src/data/*.js` so copy is editable in one place; `Flow.jsx` is the shared
node/connector primitive every diagram composes, so there is one layout engine, not nine.

## 20. Dependencies

Added: `@fontsource-variable/inter-tight`, `@fontsource/ibm-plex-mono` (self-hosted fonts
only). Nothing else — no framer-motion, GSAP, Tailwind, icon package, or scroll library.
Icons are hand-authored inline SVG. Justification: every one of those libraries would add
weight for behaviour that ~150 lines of CSS and three small hooks already cover.

## 21. Implementation Phases

1. Tokens + base CSS; delete template files; SEO shell in `index.html`; favicon + OG image.
2. Image pipeline (WebP variants), résumé copied to `public/`.
3. Data modules — every string checked against `data/` before it is written.
4. Primitives: hooks, `Reveal`, `SectionHeader`, `Chips`, `Tabs`, `Flow`, `Nav`, `TraceSpine`.
5. Sections in narrative order: Hero → Profile → Work → CaseStudies → Engineering →
   Capabilities → Contact → Footer.
6. `npm run build` + `npm run lint` clean.
7. Render at 1600 / 1280 / 1024 / 768 / 390 and iterate on hierarchy, spacing, density.
8. A11y + accuracy pass: contrast maths, keyboard walk, reduced-motion, claim-by-claim audit.

## 22. Validation & Testing

- Build and lint must pass with zero errors.
- Screenshot-driven review at five widths; fix overflow, clipping, and density issues.
- Keyboard-only walkthrough: skip link → nav → mobile menu → tabs → layer explorer → links.
- `prefers-reduced-motion` and no-JS-observer fallbacks verified.
- Contrast ratios computed for every text/background pair in use.
- Final content audit: every claim mapped to résumé / data file, or removed.

## 23. Self-Review of This Plan

- *Distinctive?* Brass-on-ink with a trace spine and purpose-built flow diagrams is not a
  template look, and the palette is derived from his own portrait.
- *Right for a backend engineer?* The illustration language is architecture, not decoration.
- *Recruiter-fast?* Name, role, statement, stack, and CTA above the fold; depth is opt-in
  behind tabs.
- *Maintainable?* Content in five data files, one diagram primitive, two font packages.
- *Cheap to run?* One looping animation, transform/opacity only, self-hosted fonts, WebP.
- *Mobile-safe?* Diagrams are CSS grids that stack; the spine degrades to a progress bar.
- *Honest?* No metrics, users, uptime, repo URLs, or availability claims are invented; the
  hero diagram is explicitly labelled a composite.

**Known risk:** the phone number from the résumé is published on the contact section. It is
in the source data, but it is one line in `src/data/profile.js` if he prefers to remove it.
