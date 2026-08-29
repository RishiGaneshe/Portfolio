# Portfolio Build — Complete Working Context

Standalone context for continuing this build. It is written so that an AI with no access to
the originating conversation can pick the work up from here plus the repository itself.

Repository root: `C:\Users\91930\Desktop\Vs_Code\portfolio`
Date of this record: 2026-08-29
Companion document: `PLAN.md` (19,809 B, on disk) — the mandated implementation plan.

**Verification status, stated plainly: nothing has been built, linted, or rendered yet.**
See §9. Every claim in §3 traces to a file in `data/` or `src/data/`. Nothing here is inferred.

---

## 1. The task

### 1.1 Sources of truth

| File | Size | Role |
| --- | --- | --- |
| `data/portfolio_creation_instructions.md` | 39,220 B | The brief and its hard rules |
| `data/Design_instructions.md` | 14,186 B | Design autonomy, mandated process, quality bar |
| `data/abhishek_ganeshe_portfolio_knowledge_base.md` | 36,573 B | Long-form source material |
| `data/portfolio_data.md` | 9,124 B | Structured facts |
| `data/resume_abhishek_ganeshe_nw_updated_26.pdf` | 167,976 B | Résumé (also shipped as `public/abhishek-ganeshe-resume.pdf`) |

### 1.2 The brief

Build a **production-quality single-page React portfolio** for **Abhishek Ganeshe**,
positioned as **Backend Engineer | Node.js | PostgreSQL | AWS**. Communicate engineering
depth through visual storytelling — not a wall of technology logos.

Dual audience, both served by one page:

- **Recruiter** — must understand who this is and what he does in ~10 seconds.
- **Technical interviewer** — must be able to drill into transactions, concurrency,
  row-level locking, idempotency, the transactional outbox, RBAC and RAG through
  progressive disclosure.

Projects are **engineering case studies**, not screenshots:
problem → challenge → architecture → implementation → reliability/security → outcome.

### 1.3 Hard constraints — never violate

- **`data/` is the source of truth.** If a fact is not there, it does not go on the page.
- **NEVER invent:** companies, job titles, projects, clients, users, revenue, traffic,
  performance numbers, latency, uptime, team sizes, certifications, awards, technologies,
  contributions, metrics, GitHub repository URLs, production usage, or responsibilities.
- **No fake metrics.** Not "10K+ users", not "99.99% uptime", not "70% faster".
- **No placeholder or lorem content.** Anything rendered is real or absent.
- **No social links beyond the data** — no Twitter/X, Instagram, Discord, Calendly.
- **Security:** no dangerous HTML injection (no `dangerouslySetInnerHTML`), no unsafe
  external scripts, no third-party tracking, no exposed secrets or hardcoded API keys, no
  client-side credentials, no rendering of untrusted HTML. The site stays static and
  fully client-side.

### 1.4 Explicitly banned clichés

Matrix rain · hacker skull · fake terminals · fake dashboards · fake uptime counters ·
green neon · purple AI gradients · skill percentage bars · spinning logos · glassmorphism
everywhere · fake GitHub contribution graphs.

### 1.5 Also required by the brief

Sticky minimal nav with smooth scroll. Fully responsive — **no horizontal scroll, no broken
diagrams** at any width. Accessible — semantic HTML, correct heading hierarchy, alt text,
keyboard navigation, visible focus states, sufficient contrast, `prefers-reduced-motion`.
Performant. SEO — title, meta description, Open Graph, semantic structure; **canonical only
if the domain is known** (it is not, so no canonical tag).

### 1.6 What `Design_instructions.md` adds

Full design autonomy, including permission to override any suggested design. It mandates:

1. **A written implementation plan before significant code** → delivered as `PLAN.md`.
2. **An image inventory with a per-image use decision** — "Do not use images simply because
   they exist" → §5 below.
3. **An iterative loop:** build → run → inspect the rendered result → evaluate → improve,
   repeated until the result is genuinely polished. This loop has **not** been run yet.

Quality bar, in its own terms: intentional > decorative · elegant > flashy ·
technical > gimmicky · readable > dense · distinctive > template-like ·
fast > effect-heavy · professional > edgy.

---

## 2. Environment and toolchain

- Windows 11, bash shell, git repository on branch `main`, git user "Abhishek Ganeshe".
- **Vite 8.2.2** + **React 19.2.8** + `@vitejs/plugin-react` 6.1.0 + **oxlint 1.79.0**.
- Scripts: `npm run dev` · `npm run build` · `npm run lint` (= `oxlint`) · `npm run preview`.
- `.oxlintrc.json` — plugins `react` and `oxc`; `react/rules-of-hooks: error`,
  `react/only-export-components: warn` with `allowConstantExport: true`.
- `vite.config.js` — default, plugin only.
- **Plain CSS with custom properties.** No Tailwind, no CSS-in-JS, no animation library,
  no icon package, no stylelint. Because there is no stylelint, the property order used
  throughout (position → box → typography → visual) is a self-imposed convention — keep it
  for consistency, nothing will enforce it.
- `scripts/build-assets.py` (3,314 B) — the one-off script that produced the WebP portraits.

---

## 3. Verified facts — the only facts permitted on the page

These already live in `src/data/*.js`, each module carrying a header comment recording that
its values trace to `data/`. Treat these modules as the rendering contract.

### 3.1 Identity and contact (`src/data/profile.js`)

- Name **Abhishek Ganeshe**; role **Backend Engineer**;
  positioning string `Node.js · PostgreSQL · Redis · AWS`; location **Indore, India**.
- Currently **Backend Developer, HR Vista Soft Solutions**.
- Email `abhishekganeshe33@gmail.com` · phone `+91 9302082006` (`tel:+919302082006`).
- LinkedIn `https://www.linkedin.com/in/abhishek-ganeshe/`.
- GitHub `https://github.com/RishiGaneshe`, handle `RishiGaneshe` — **profile only; no
  repository URLs exist in the sources, so none are rendered anywhere.**
- Résumé `/abhishek-ganeshe-resume.pdf`.
- Statement: *"I build backend systems that stay correct when things go wrong."*
- `metaDescription` is written and ready for `index.html`.
- `about` — three paragraphs. `profileFacts` — four label/value rows.
  `principles` — six titled operating principles. `education` — two entries.

### 3.2 Section anchors (`sections`, in `profile.js`) — six, numbered

`01 profile` · `02 work` · `03 case-studies` · `04 engineering` · `05 capabilities` ·
`06 contact`. Hero is unnumbered and absent from the nav, so `App.jsx` renders
**Hero + these six = seven section components**. The same array drives the nav, the trace
spine and the active-section observer.

### 3.3 Experience (`src/data/experience.js`)

**HR Vista Soft Solutions Private Limited** — Backend Developer, Bhopal, Madhya Pradesh,
**May 2026 — Present** (`current: true`), `https://hrvista.co.in/`, `diagram: 'deploy'`.
Four points, all résumé-verified: production REST APIs across **5+ HRMS modules** on
Node.js/Express/PostgreSQL with Sequelize; **5 core modules architected from scratch**
(authentication, RBAC, employee management, attendance management, administrative
operations); containerised with Docker; production deployments across three layers — AWS,
Nginx as reverse proxy, automated CI/CD pipelines.

**Compunic Pvt. Ltd.** — Node.js Backend Intern, Indore, Madhya Pradesh,
**Jun 2025 — Mar 2026**, `https://compunic.co.in`, `diagram: 'dataAccess'`.
Three points: schemas optimised across **two database systems (MongoDB and PostgreSQL)**
using indexing, pagination and query optimisation; **Redis across three use cases** —
session management, token blacklisting for logout, high-frequency data access; repeated
reads and session state moved out of the database into Redis, reducing database load.

Also exported: `deployPath` (Code → CI/CD pipeline → Docker → Nginx → AWS) and
`dataAccess` (`cache` Redis with three uses, `query` path with three techniques,
`stores: ['PostgreSQL','MongoDB']`).

### 3.4 Case studies (`src/data/projects.js`)

**01 · Business-Agnostic E-Commerce Backend** — focus *Transactional correctness & reliable
events*, `diagram: 'outbox'`, **`links: []`**. Four tabs: Architecture · Engineering
decisions · Reliability & security · Infrastructure. Facts: PostgreSQL transactions around
multi-table workflows, indexing to access patterns, idempotency keys, Transactional Outbox,
JWT + RBAC, Razorpay webhook verification, audit logging, Docker, AWS S3 + SES.

**02 · MealEx — Real-Time Food Ordering Platform** — focus *Concurrency & real-time state*,
`diagram: 'lock'`, live link `https://mealex.in`. Four tabs. Facts: transactions +
**row-level locking** for concurrent order processing, DB constraints, lifecycle-driven
indexing, Socket.IO push instead of polling, SSL/TLS terminated at Nginx, payments delegated
to Razorpay, AWS EC2 + Docker + Nginx + CI/CD, S3 and SES.

**03 · DocMind — RAG Document Intelligence** — focus *Retrieval-augmented generation*,
`diagram: 'rag'`, live link `https://rag.docmind.codewithrishi.fun/`.
**Three tabs, not four** — Architecture · Engineering decisions · Retrieval quality — a
deliberate choice: there are no infrastructure facts in the sources for this project and
inventing them was not an option. Facts: Ollama running `nomic-embed-text` locally,
768-dimensional vectors in Pinecone, overlapping chunking, cosine-similarity top-k,
PDF parse/normalise before embedding.

Diagram content lives beside the projects: `outboxDiagram` (edge `POST /orders` with
idempotency key → one PostgreSQL transaction writing `orders` insert, `inventory` decrement,
`outbox` event row → outbox worker → SES/Razorpay/S3), `lockDiagram` (three concurrent
requests → **`gate: 'Row-level lock'`, phrased that way rather than asserting
`SELECT … FOR UPDATE`, which the sources do not state** → three serial commits → one
consistent order state → Socket.IO broadcast), and `ragPipeline` (seven linear nodes).

### 3.5 Capabilities (`src/data/stack.js`)

Nine clusters grouped by purpose rather than dumped as logos — `runtime`, `databases`,
`dataaccess`, `caching`, `correctness`, `security`, `realtime`, `infra`, `ai`. Each cluster
carries a **`where` line naming the work it comes from**, so a reader can check the claim
instead of taking it on faith. **No proficiency percentages** — they measure nothing, and
skill bars are on the banned list. `integrations` is kept separate (Razorpay, AWS SES,
AWS S3, Pinecone, Ollama) because third parties are not skills. `focusNow` states direction,
not expertise: "Currently going deeper into" System design · Application security.

### 3.6 Engineering section (`src/data/engineering.js`)

- `requestPath` — Client (HTTPS) → Nginx (TLS · reverse proxy) → Express (JWT · RBAC ·
  validation) → Service layer (transaction boundary) → PostgreSQL (locks · constraints).
- `requestBranches` — Redis at step 3, Outbox at step 4.
- `layers` — seven: `api`, `application`, `data`, `caching`, `events`, `realtime`,
  `infrastructure`.
- `reliability` — six failure → pattern rows.
- `defenseLayers` — six: transport, identity, authorization, session, input, audit.

### 3.7 Education

- **Bachelor of Technology** — Institute of Engineering and Science, IPS Academy, Indore,
  Madhya Pradesh, 08/2021 – 05/2025, **CGPA 7.6 / 10**.
- **Class 12 (CBSE)** — Jawahar Navodaya Vidyalaya, Prabhat Pattan, Betul, Madhya Pradesh,
  04/2019 – 05/2020, **87.2%**.

---

## 4. Design decisions (all made; all already expressed in CSS)

**Concept — "The Request Path."** The thing separating this engineer from a Node.js CRUD
developer is designing for what happens *when things go wrong*. So the site is built on the
metaphor every backend engineer lives in: a request travelling down through layers, each
layer designed for failure. Sections are layers. Diagrams are the primary illustration
language, not decoration.

**The trace spine.** A hairline down a reserved left rail that fills as you scroll, one node
per section — a scroll indicator that is simultaneously the metaphor. From 1200px up, the
left gutter widens by `--spine-w` (76px) and containers take matching left padding, so the
spine never overlaps text. The asymmetry is deliberate editorial margin, not a bug.

**Palette — "brass on ink."** Derived from the primary portrait's warm amber key light:
one accent `#E4A853`, plus a steel `#7FA8B8` used *only* to separate diagram paths.
Single sophisticated dark theme, dark-only on purpose — the portrait is lit for it, and one
well-tuned theme beats two compromised ones.

**Register.** Engineering-instrument editorial: Swiss type discipline, hairline rules,
numbered sections, monospace metadata, deep ink surfaces, one brass accent. Calm, precise.

**Type.** Inter Tight Variable + IBM Plex Mono (400, 500), **self-hosted, Latin subset only**
(~74 KB total), extracted from Fontsource into `src/assets/fonts/` with their OFL licences;
the Fontsource packages were then uninstalled. `fonts.css` holds hand-written `@font-face`
rules — the all-subsets Fontsource CSS was deliberately replaced.

**Diagrams are HTML and CSS grid, never fixed-viewBox SVG.** One reason, recorded in the
`diagrams.css` header: *a fixed viewBox cannot reflow*. The HTML versions collapse to a
single column, keep their text selectable and screen-reader-readable, and scale with the
type. This is what satisfies "no broken diagrams / no horizontal scroll".

**Connector language.** Hairline drops between bands; a horizontal **bus** whose width comes
from `--bus-w` so it lands on the outer columns' centres (`66.666%` for a 3-up band, `50%`
for 2-up); each leaf grows its own short stub up or down to meet the bus; dashed outlines
mark work that happens *beside* the request rather than inside it (the outbox worker, the
request-path branches).

**Progressive disclosure.** An ARIA tablist per case study (roving tabindex, arrow keys,
Home/End) and a layer explorer built from `aria-expanded` buttons — the `<h3>` exists for the
document outline while the button carries the appearance.

**Performance.** Scroll progress is written to a CSS custom property (`--scroll` on `<html>`)
instead of React state, so scrolling causes **zero re-renders**; the spine and progress bar
read it via `transform: scaleX/scaleY(var(--scroll, 0))`. Reveal, active section and nav
solidity all use IntersectionObserver — nav solidity via a 1px sentinel, so there is no
scroll listener anywhere. `useActiveSection` is called separately in `Nav` and `TraceSpine`,
so a section change re-renders only those two small trees.

**Contrast.** Verified numerically in `PLAN.md`: `--text` 16.4:1, `--text-dim` 7.3:1,
`--text-mute` 5.2:1, `--accent` 9.8:1, `--steel` 6.8:1 — all WCAG AA or better.

---

## 5. Image inventory and per-image decisions

Source images live in `images/` (six files) and are **not** shipped; the processed WebP
derivatives in `src/assets/` are.

| File | Dimensions | Reading | Decision |
| --- | --- | --- | --- |
| `me-black-t-gpt_1.png` | 799×874 | Studio portrait, black tee, warm amber key light halo, near-black background, strong subject separation, direct calm gaze | **PRIMARY — hero portrait.** Defines the palette |
| `me-in-suit-gpt-2.png` | 687×1024 | Formal navy suit headshot, light grey studio background, clean crop | **SECONDARY — profile portrait.** Carries recruiter-credible register on a light plate |
| `file_00000000c7d88207b27de72cb5f18d21.png` | 1192×1319 | Mirror selfie, navy shirt — phone in frame, cluttered domestic background | **Unused** — phone occludes torso, background noise |
| `IMG_20260823_015931.jpg.jpeg` | 3072×4096 | Mirror selfie, face hidden behind phone | **Unused** — face not visible |
| `IMG-20260819-WA0013.jpg.jpeg` | 1254×1254 | Circular line-art avatar illustration | **Unused** — illustrated style clashes with the photographic direction |
| `file_00000000476082119e8530f6bf60ad73.png` | 1024×1536 | Hand-drawn infographic poster (skills/goals/routine) | **Unused** — text-heavy, illegible at web scale, duplicates site content |

Why the black-tee portrait leads: its warm amber rim light against near-black *is already the
design system*, handing over a one-accent palette with no background removal or synthetic
treatment required.

Processing: both re-encoded to WebP at 1×/2× widths and served with `srcset` and intrinsic
`width`/`height`; no faces cropped or stretched; `object-fit: cover` with tuned
`object-position`. Shipped derivatives — `portrait-primary-480.webp`,
`portrait-primary-800.webp`, `portrait-suit-400.webp`, `portrait-suit-687.webp`.

`public/og.jpg` was verified with `file` as a genuine **JPEG, progressive, 1200×630**
(67,374 B), so the Open Graph and Twitter tags can legitimately point at `/og.jpg`.

---

## 6. File inventory and status

### 6.1 Complete — written and self-consistent

```
PLAN.md                    19,809 B   the mandated implementation plan
README.md                   1,009 B
.oxlintrc.json / vite.config.js / .gitignore
scripts/build-assets.py     3,314 B

public/  abhishek-ganeshe-resume.pdf (167,976 B)  favicon.svg (565 B)  og.jpg (67,374 B)

src/assets/       portrait-primary-480.webp   portrait-primary-800.webp
                  portrait-suit-400.webp      portrait-suit-687.webp
src/assets/fonts/ inter-tight-latin-variable.woff2
                  ibm-plex-mono-latin-400.woff2  ibm-plex-mono-latin-500.woff2
                  LICENSE-inter-tight.txt        LICENSE-ibm-plex-mono.txt

src/data/         profile.js  experience.js  projects.js  engineering.js  stack.js
src/hooks/        useScrollProgress.js  useActiveSection.js  useInView.js
                  useReducedMotion.js
src/components/   Nav  NavMenu  TraceSpine  Portrait  Reveal  SectionHeader  Tabs
                  Chips  Footer  icons.jsx
src/components/diagrams/  RequestPath  Flow  TransactionOutbox  ConcurrencyLock
                          DataAccess  LayerExplorer  DefenseLayers
src/sections/     Hero  Profile  Work  CaseStudies  Engineering  Capabilities  Contact
src/styles/       fonts.css (1,833)   tokens.css (3,145)   base.css (3,948)
                  ui.css (4,780)      nav.css (7,236)      hero.css (4,740)
                  sections.css (10,548)  diagrams.css (14,880)
```

`src/styles/diagrams.css` was the last file finished. Its `/* DIAGRAMS_PLACEHOLDER */` anchor
is gone, and every selector in it was checked against the actual JSX before being written —
which is why it contains no dead rules. The one gap that check exposed was
`.dgm__pill--worker`, which had markup but no rule; it now has one.

### 6.2 Design tokens (`src/styles/tokens.css`) — the vocabulary everything else uses

Surfaces `--bg #08080a`, `--bg-raise`, `--surface`, `--surface-2`, `--surface-3`,
`--plate #e8e6e1`. Lines `--line` 8%, `--line-strong` 15%,
`--line-accent rgb(228 168 83 / 35%)`. Text `--text #ededef`, `--text-dim #a1a1a8`,
`--text-mute #8a8a93`. Accent `--accent #e4a853`, `--accent-hi`, `--accent-soft` 10%,
`--accent-softer` 5%; `--steel #7fa8b8`, `--steel-soft` 12%. Type scale `--fs-display` down
to `--fs-label: 0.75rem`. Spacing `--sp-1: 4px` … `--sp-12: 160px`.
`--section-y: clamp(72px, 9vw, 132px)`, `--gutter: clamp(20px, 5vw, 56px)`,
`--container: 1200px`, `--container-wide: 1440px`. Radii `--r-1: 4px`, `--r-2: 8px`,
`--r-3: 14px`, `--r-full`. Motion `--ease`, `--ease-out`, `--t-fast/ui/slow`.
Layout `--nav-h: 62px` (72px at ≥1024px), `--spine-w: 76px`.

### 6.3 Wiring files — all done (was: Vite template leftovers)

| File | State |
| --- | --- |
| `index.html` | Rewritten. Real `<title>`, meta description from `profile.metaDescription`, OG + Twitter card, `theme-color`, `color-scheme: dark`, favicon, JSON-LD `Person`. No `og:url`, no canonical — domain unknown, reason left in an HTML comment |
| `src/App.jsx` | Rewritten. Skip link → `Nav` → `TraceSpine` → `<main id="main">` with `Hero` + six sections → `Footer`; calls `useScrollProgressVar()` |
| `src/index.css` | Rewritten. The eight sheets imported in cascade order |
| `src/main.jsx` | StrictMode + `./index.css` + `App` |
| `package.json` | `"name": "abhishek-ganeshe-portfolio"` |

`src/hooks/useReducedMotion.js` was **deleted**: reduced motion is handled entirely in
`base.css` (`scroll-behavior: auto`, near-zero transition/animation durations, `.reveal`
forced visible), so nothing imported the hook. Three hooks remain:
`useActiveSection`, `useInView`, `useScrollProgress`.

---

## 7. Errors encountered and how they were resolved

**Fan/merge connector geometry was undrawable.** The first attempt tried to produce a
horizontal bus *and* three aligned legs from two pseudo-elements, with a hard-coded
`width: 70%` that did not line up with column centres. Resolved by rewriting the primitives:
bus width from `--bus-w`, one centred `::before` vertical, `border-bottom`/`border-top` as the
bus itself, and each leaf drawing its own stub.

**Narrow-screen overflow risk in three-up bands.** Between 320–479px each cell gets ~70px,
too narrow for "transactional mail" — the words would push the page sideways and break the
no-horizontal-scroll rule. Resolved with an `@media (width < 480px)` block that collapses the
band to one column, hides the stubs and reverts the bus to a plain drop. The overrides are
deliberately scoped to `.dgm--outbox` / `.dgm--lock` (specificity 0,2,0) so `.dgm--access`
keeps its centre vertical and both border edges — it stays legibly 2-up, since its longest
word "High-frequency" is ≈101px inside ≈110px.

**Self-inflicted fabrication risk, caught and fixed.** `deployPath` originally named
**GitHub Actions**, which the sources do not establish. Changed to `CI/CD pipeline` /
`automated`. This is the pattern to keep watching for: plausible-sounding specifics that no
source supports.

**Other fixes:** an Edit anchor that failed in `diagrams.css` (re-anchored on the
placeholder comment); `requestBranches` Redis moved from `at: 2` to `at: 3` to match its
caption; the request-path connector moved from `.rpath__main` to `.rpath__step` so a step
carrying a branch still joins the next one at the same x position; Fontsource all-subsets CSS
replaced with hand-written Latin-only `@font-face` rules.

**`conversation_summary.md` itself was requested earlier and not written until now.** Seven
`/compact` attempts failed on the provider side with
`API Error: 403 预扣费额度失败` (credit hold), and the summary content was produced as
conversation text rather than as this file. No project file was affected by those failures.

**No user critique of the design or code has been received at any point** — so nothing in
§4 has been revised in response to feedback.

---

## 8. Outstanding work

**None of the build-out remains.** Items 1–5 of the original list (index.css, App.jsx,
main.jsx, index.html, package.json) are done, and the mandated verification loop has run —
see §9 for what was measured and what could not be.

Left for whoever picks this up next, all of it blocked on facts this project does not have:

1. **`og:url` + `rel=canonical`** and an absolute OG image URL — needs a deployment domain.
2. **A real-browser focus pass** — `:focus` styling cannot be observed in this harness
   (see §9).

`public/` is complete and serving: `abhishek-ganeshe-resume.pdf` (167,976 B, `application/pdf`),
`favicon.svg` (565 B), `og.jpg` (67,374 B) — all verified `200` over HTTP, not just present
on disk.

---

## 9. Verification status — measured, not assumed

**Build and lint: clean.** `oxlint` produces no output. `vite build` transforms 52 modules:
`index.html` 4.04 kB (gzip 1.43), CSS 33.82 kB (gzip 6.83), JS 245.99 kB (gzip 76.29),
fonts 74.45 kB, portraits 123.27 kB.

**Layout — no horizontal overflow at any tested width.** A whole-document walk for
self-overflow (`scrollWidth > clientWidth` with `overflow-x: visible`) and for right edges
past `documentElement.clientWidth`, run at **320 / 375 / 390 / 768 / 1024 / 1200 / 1440 /
1600**: zero offenders, `scrollWidth === clientWidth` at every width.

**Semantics.** Exactly one `h1`; 39 headings with **zero level jumps**; both images have alt
text and intrinsic `width`/`height` (hero `eager`, profile `lazy`); zero empty links, zero
`target="_blank"` without `rel=noopener`, zero buttons without an accessible name; zero
positive `tabindex`.

**Keyboard, measured on the running app.** Case-study tablist: roving tabindex correct
(`0,-1,-1,-1` following selection), ArrowRight/ArrowLeft wrap at both ends, Home/End jump,
and selection follows focus with the matching panel unhidden. Layer explorer: `aria-expanded`
flips, `aria-controls` targets all exist and unhide. Mobile menu at 375px: opening sets
`aria-expanded=true`, adds `body.is-locked`, moves focus into the panel and relabels the
toggle "Close menu"; **Escape** closes it, releases the lock and returns focus to the toggle.

**Contrast, measured in-browser** (WCAG formula over computed colours, alpha composited
against the resolved ancestor background): **zero failures** across every text-bearing
element on the page, at both desktop and 375px with the menu open. The one flag raised by a
first pass — `.btn--primary` "Download résumé" — was a false positive from comparing against
the panel background instead of the button's own; against its own accent background it is
**9.55:1**.

**Scroll instrumentation, measured.** At `scrollY 5200` of `12410`: `--scroll` = `0.4190`,
nav progress fill `matrix(0.419, …)` = 41.9% of its track, spine fill 119px of 283px = 42%,
active nav link and active spine node both "03 Case studies". The value is written to a CSS
custom property, so none of this costs a React render.

**Reduced motion** is verified by inspection of the compiled CSS: one
`@media (prefers-reduced-motion: reduce)` block survives into `dist`, setting
`scroll-behavior: auto`, near-zero transition/animation durations, `animation-iteration-count: 1`
and `.reveal { opacity: 1; transform: none }`. Nothing gates on JS.

**Content audit against `data/`.** All eight external links (`mailto:`, `tel:`,
GitHub profile, LinkedIn, hrvista.co.in, compunic.co.in, mealex.in,
rag.docmind.codewithrishi.fun) were grepped and found in `data/portfolio_data.md` /
`data/abhishek_ganeshe_portfolio_knowledge_base.md`. Every number rendered anywhere on the
page resolves to a source or to page furniture: section numbers `01`–`07`, employment and
education dates, `CGPA 7.6 / 10`, `87.2%`, `768-dimensional`, `5+ HRMS modules` (verbatim),
`768px` in a caption. A grep for `uptime`, `99.9`, `10k`, `N% faster/less/more/reduction`,
`lorem`, `placeholder`, `coming soon`, `TODO`, `FIXME` across all JS/JSX/CSS returns one hit:
the comment in `experience.js` that documents the prohibition. **No invented metric, no
invented repository URL, no placeholder text.** All internal anchors resolve.

**What could not be verified here.** The preview harness never produces animation frames
during evaluation — `requestAnimationFrame`, `scroll` events and IntersectionObserver
callbacks all fail to fire until a screenshot forces a render — and `document.hasFocus()` is
`false`, so **`:focus` and `:focus-visible` never match**. Focus-ring appearance and the
skip-link reveal are therefore correct by construction but unobserved. The skip link was
moved from `:focus-visible` to `:focus` for exactly this class of reason: focus that lands on
an element still translated off-screen is a hole in the tab order.

---

## 10. Judgement calls worth preserving

These were resolved in favour of the constraints, and re-deciding them the other way would
break the brief:

- **DocMind gets three tabs, not four.** No infrastructure facts exist for it. An empty
  fourth tab or an invented one both fail the no-fabrication rule.
- **The E-Commerce case study renders no link row.** No public URL and no repository URL
  exist in the sources, and `links: []` is the honest representation.
- **`lockDiagram.gate` says "Row-level lock", not `SELECT … FOR UPDATE`.** The sources
  establish row-level locking; they do not name the statement.
- **No repository URLs anywhere.** Only the GitHub *profile* link is verified.
- **No canonical tag** until a deployment domain is known.
- **Dark-only theme**, deliberately — not an unfinished light theme.
- **No skill percentages**, replaced by each cluster's `where` line, which is falsifiable in
  a way a percentage is not.

