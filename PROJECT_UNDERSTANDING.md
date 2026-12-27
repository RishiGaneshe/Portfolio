# PROJECT_UNDERSTANDING.md

> **Analysis Date:** 2026-12-27  
> **Repository:** `abhishek-ganeshe-portfolio` (branch `main`, HEAD `37ba26d`)  
> **Remote Origin:** `https://github.com/RishiGaneshe/Portfolio.git`  
> **Application Type:** Static, client-side single-page React + Vite web application (no backend, no database, no API server)  
> **Analysis Mode:** Read-only source, configuration, asset, PDF, and git-history inspection. No source code modified, no dependencies installed, no build/lint/test commands executed.

> [!IMPORTANT]
> **Critical Boundary — Portfolio Subject vs. Repository Implementation**  
> This repository implements a **static frontend portfolio website**. The backend technologies described inside `src/data/*.js` (Node.js, Express.js, PostgreSQL, Sequelize, MongoDB, MySQL, Redis, Socket.IO, Razorpay, AWS EC2/S3/SES/Lambda, Ollama, Pinecone, JWT, RBAC, transactional outbox, row-level locking) are **biographical content about Abhishek Ganeshe's separate employers and projects**, **not** software components running inside this repository. Every section below explicitly separates verified repository implementation from content rendered by the UI.

---

## 1. Project Overview

`abhishek-ganeshe-portfolio` is a dark-only, zero-backend, single-page React 19 application built with Vite 8 and plain CSS custom properties. It serves as the personal engineering portfolio of **Abhishek Ganeshe** (positioned as *Backend Engineer · Node.js · PostgreSQL · Redis · AWS*, based in Indore, India).

`Source: package.json — name: "abhishek-ganeshe-portfolio"`  
`Source: index.html — <title>, meta[name="description"], JSON-LD Person`  
`Source: src/App.jsx — App`

### Key Architectural Characteristics (Verified)

- **Zero runtime dependencies beyond React:** `package.json` installs only `react` (`^19.2.8`) and `react-dom` (`^19.2.8`). No router, state library, CSS framework, animation library, icon library, HTTP client, or analytics SDK exists.  
  `Source: package.json — dependencies, devDependencies`
- **Data-driven static UI:** All copy, experience entries, case-study tabs, engineering layers, reliability patterns, security defense layers, and capability clusters reside in five ES modules under `src/data/`.  
  `Source: src/data/profile.js, experience.js, projects.js, engineering.js, stack.js`
- **HTML/CSS grid diagrams instead of SVG or charting libraries:** All technical architecture diagrams (`RequestPath`, `Flow`, `TransactionOutbox`, `ConcurrencyLock`, `DataAccess`, `DefenseLayers`) are semantic HTML lists/figures styled with CSS Grid and hairline pseudo-elements so they reflow on narrow screens and remain readable by assistive technology.  
  `Source: src/styles/diagrams.css — header comment (L1–L9)`
- **Zero-rerender scroll tracking:** Scroll progress (`0` → `1`) is written to the `--scroll` CSS custom property on `<html>` via a single passive scroll/resize listener throttled with `requestAnimationFrame`, consumed strictly in CSS via `transform: scaleX/scaleY(var(--scroll, 0))`.  
  `Source: src/hooks/useScrollProgress.js — useScrollProgressVar`
- **Self-hosted Latin-subset fonts:** Inter Tight Variable and IBM Plex Mono (weights 400, 500) are committed as `.woff2` files (~72.7 KiB / 74,468 bytes total) under `src/assets/fonts/` with zero external font requests.  
  `Source: src/styles/fonts.css — @font-face declarations`
- **No third-party runtime scripts or tracking:** Confirmed via static scan across all `src/` files and `index.html`.  
  `Source: src/components/Footer.jsx — Footer` (verified by code scan)
- **Automated AWS deployment pipeline:** Pushes to `main` trigger a GitHub Actions workflow that runs `npm ci`, `npm run build`, syncs `dist/` to Amazon S3 bucket `s3-server-work` in `ap-south-1`, and invalidates CloudFront (`/*`).  
  `Source: .github/workflows/deploy.yml — Deploy to Amazon S3 and CloudFront`

### Verification & Drift Status

| Claim / Fact | Status | Evidence |
| --- | --- | --- |
| Full source, CSS, HTML, config, workflow, script, and PDF inspection | **Verified** | All 54 files under `src/`, root configs, `.github/workflows/deploy.yml`, `scripts/build-assets.py`, both PDFs, and git history inspected. |
| `npm run build` / `npm run lint` passing right now | **Unverified** | `node_modules/` is absent in this workspace; read-only constraints prohibit installing dependencies. Prior snapshot in `conversation_summary.md` §9 predates commits `31f0e8c`, `37ba26d`, asset changes, and uncommitted edits. |
| Live production site / CloudFront configuration | **Unknown** | CloudFront distribution ID, custom domain mapping, S3 bucket policy, TLS certificate, and response headers live outside this repository in AWS. |
| Working-tree state | **Dirty (verified)** | `git status` shows modified `.gitignore` (removes `.vscode/*`), modified `public/abhishek-ganeshe-resume.pdf` (167,976 B → 61,104 B), and untracked `.vscode/` directory. |

---

## 2. Project Purpose and Business Objectives

### Observed Purpose (Verified)

The application presents a dual-audience engineering portfolio on a single scrollable page:

1. **Fast recruiter scan:** Hero displays name, core engineering statement, lead summary, primary stack strip (`Node.js`, `Express`, `PostgreSQL`, `Redis`, `AWS`, `Docker`), current employer link (`HR Vista Soft Solutions Private Limited`), and direct résumé download.  
   `Source: src/sections/Hero.jsx — Hero`
2. **Deep technical evaluation via progressive disclosure:** Three backend case studies (`Business-Agnostic E-Commerce Backend`, `MealEx`, `DocMind`) expose architectural diagrams plus keyboard-accessible tab panels (`Architecture`, `Engineering decisions`, `Reliability & security`, `Infrastructure` / `Retrieval quality`), followed by a seven-layer expandable `LayerExplorer`, a six-card reliability failure-mode matrix, and a six-layer `DefenseLayers` stack.  
   `Source: src/sections/CaseStudies.jsx — CaseStudies; src/sections/Engineering.jsx — Engineering`
3. **Contact conversion using verified channels only:** Direct `mailto:`, `tel:`, LinkedIn, GitHub profile, and résumé download links—no contact form backend or third-party scheduling widgets.  
   `Source: src/sections/Contact.jsx — Contact; src/data/profile.js — profile`

### Stated Editorial & Accuracy Rules (From Repository Specs)

`PLAN.md`, `conversation_summary.md`, `data/portfolio_creation_instructions.md`, and `data/Design_instructions.md` document strict constraints that shaped the implementation:

- **Source-of-truth grounding:** Claims trace to `data/` documents rather than fabricated metrics (no invented user counts, latency percentages, uptime SLAs, team sizes, or unverified repo URLs).  
  `Source: src/data/experience.js — header comment (L1–L5); src/data/projects.js — header comment (L1–L6)`
- **Honest omission of missing data:** The E-Commerce case study has `links: []` (no verified URL), DocMind has 3 tabs instead of 4 (no verified infrastructure facts), and MealEx states `"Row-level lock"` rather than claiming `SELECT ... FOR UPDATE`.  
  `Source: src/data/projects.js — projects`
- **No skill proficiency bars:** Replaced by `where` provenance lines tying each capability cluster back to specific roles or projects.  
  `Source: src/data/stack.js — header comment (L1–L6), clusters`
- **Single dark aesthetic ("brass on ink"):** Warm amber accent (`#e4a853`) over near-black ink (`#08080a`) with steel (`#7fa8b8`) reserved for secondary diagram paths.  
  `Source: src/styles/tokens.css — :root (L1–L34)`

### Inferred Business Objectives (Reasonable Inference)

- Support backend engineering job applications and technical interviews by differentiating on transactional correctness, concurrency control, reliability patterns, security posture, and production operations rather than generic CRUD descriptions.
- Minimize operational cost and maintenance burden by hosting as a static S3 + CloudFront site with zero servers, zero databases, and zero SaaS runtime dependencies.

---

## 3. Technology Stack

Every technology below is verified from repository files. Technologies mentioned only inside portfolio copy (`src/data/*.js`) are intentionally **excluded** from the repository's own stack.

| Technology | Version / Constraint | Where Used | Why Used (Observed vs. Inferred) | Dependent Components | Compatibility / Notes |
| --- | --- | --- | --- | --- | --- |
| **JavaScript (ES Modules, JSX)** | ES module (`"type": "module"`) | All `src/**/*.js`, `src/**/*.jsx`, `vite.config.js` | **Observed:** Project uses plain JS/JSX without TypeScript. | Entire React app and Vite config. | No `tsconfig.json` or runtime type validation; `@types/react` / `@types/react-dom` exist only as Vite starter devDependencies. |
| **React** | `^19.2.8` (locked `19.2.8`) | `src/main.jsx`, `src/App.jsx`, all components/sections/hooks | **Observed:** Component rendering, `StrictMode`, `useState`, `useEffect`, `useRef`, `useId`. | Entire UI layer. | Lockfile `engines`: `>=0.10.0`. React Compiler is explicitly **not** enabled (`README.md`). |
| **React DOM** | `^19.2.8` (locked `19.2.8`) | `src/main.jsx` (`createRoot`) | **Observed:** Mounts `<App />` into `#root`. | `src/main.jsx` | Client-side rendering only (no SSR/SSG). |
| **Vite** | `^8.2.2` (locked `8.2.2`) | `vite.config.js`, `package.json` scripts (`dev`, `build`, `preview`) | **Observed:** Dev server, HMR, static bundling, asset hashing with `assetsInlineLimit: 0`. | Build & local dev pipeline; `.github/workflows/deploy.yml`. | Lockfile `engines`: `^20.19.0 \|\| >=22.12.0`. Uses `rolldown` `1.2.6` internally. |
| **@vitejs/plugin-react** | `^6.1.0` (locked `6.1.1`) | `vite.config.js` | **Observed:** React JSX transform and Fast Refresh (Oxc-based per `README.md`). | Vite build/dev pipeline. | Lockfile `engines`: `^20.19.0 \|\| >=22.12.0`. |
| **oxlint** | `^1.79.0` (locked `1.80.0`) | `.oxlintrc.json`, `npm run lint` | **Observed:** Static linting with `react` and `oxc` plugins (`react/rules-of-hooks: error`, `react/only-export-components: warn`). | Developer workflow (NOT run in CI). | Lockfile `engines`: `^20.19.0 \|\| >=22.12.0`. |
| **Plain CSS + Custom Properties** | Native CSS (PostCSS explicitly disabled) | `src/index.css`, `src/styles/*.css` (8 stylesheets, 2,692 total lines) | **Observed:** `vite.config.js` sets `css: { postcss: {} }` specifically to prevent upward PostCSS config discovery. | All visual styling, layout, transitions, diagrams, reduced-motion. | Uses modern range media query syntax (`width >= 1024px`, `width < 480px`), `svh` units, `aspect-ratio` media queries, `text-wrap: balance/pretty`, `clip-path: inset(50%)`. |
| **Self-hosted Webfonts** | Inter Tight Variable; IBM Plex Mono 400 & 500 (Latin subset, OFL 1.1) | `src/assets/fonts/*.woff2`, `src/styles/fonts.css` | **Observed:** Eliminates third-party Google Fonts requests, DNS lookups, and referrer leakage (`fonts.css` header comment). | Global typography via `--sans` and `--mono`. | Kept external from CSS via `build.assetsInlineLimit: 0` for independent caching. |
| **Inline SVG** | Hand-authored SVGs | `src/components/icons.jsx` (11 exported glyphs), `public/favicon.svg` | **Observed:** Avoids icon-library dependency and extra requests (`icons.jsx` comment). | `Nav`, `NavMenu`, `Hero`, `Work`, `CaseStudies`, `Contact`, `Footer`, `LayerExplorer`. | `ArrowRight` is exported but unused. Comment incorrectly says "nine glyphs". |
| **WebP / JPEG / PNG Assets** | Static binary media | `src/assets/` (2 imported WebP files), `public/og.jpg`, `images/` (sources) | **Observed:** Optimized delivery (`hero-bg-1672.webp`: 36.2 KB; `me-in-suit-2.webp`: 24.6 KB). | `Hero.jsx`, `Portrait.jsx`, `index.html` OG/Twitter tags. | Four files in `src/assets/` (~2.02 MB) are unimported. |
| **Python + Pillow (PIL)** | Local Python (`3.13.17` detected on host; Pillow missing) | `scripts/build-assets.py` | **Observed:** One-off offline script to generate WebP portrait variants and `public/og.jpg`. | Asset generation (stale vs. current `src/assets/`). | Hardcodes Windows font paths `C:/Windows/Fonts/segoeui*.ttf`; fails without `Pillow`. |
| **JSON-LD (`schema.org/Person`)** | Static inline `<script type="application/ld+json">` | `index.html` (L44–L93) | **Observed:** Machine-readable SEO identity metadata. | Search engines / crawlers. | Contains contact email and phone publicly. |
| **GitHub Actions** | Actions v4 tags (`checkout@v4`, `setup-node@v4`, `configure-aws-credentials@v4`) | `.github/workflows/deploy.yml` | **Observed:** Automated CI/CD deployment on push to `main`. | AWS S3 & CloudFront deployment. | Specifies `node-version: '20'` (must resolve to `>=20.19.0` for Vite 8/Rolldown/oxlint). |
| **Amazon S3 & CloudFront** | AWS region `ap-south-1`, bucket `s3-server-work` | `.github/workflows/deploy.yml` (L30–L41) | **Observed:** Static object hosting + CDN cache invalidation (`/*`). | Production hosting. | CloudFront config, bucket policy, DNS, and TLS live outside this repo (**unknown**). |

**Technologies explicitly NOT present in this repository:** Backend runtime (Express/Node server), database, ORM/query builder, Redis/cache server, authentication/authorization libraries, message queues, WebSockets, real-time frameworks, logging/monitoring SDKs, test frameworks, Dockerfiles, Terraform/CDK/CloudFormation, Nginx configs, or TypeScript.

---

## 4. Project Directory Structure

### Complete Tracked & Untracked Structure (Excluding `.git/`)

`node_modules/` and `dist/` are **not present** in the current workspace.

```text
Portfolio/
├── .claude/
│   └── launch.json                      # Local preview launcher config (port 5173, strictPort)
├── .github/
│   └── workflows/
│       └── deploy.yml                   # GitHub Actions: build -> S3 sync -> CloudFront invalidation
├── .vscode/                             # UNTRACKED on disk; exposed by unstaged .gitignore edit
│   └── settings.json                    # Personal VS Code editor preferences (220 lines)
├── .gitignore                           # Modified in working tree (`.vscode/*` line removed)
├── .oxlintrc.json                       # oxlint rules (react + oxc plugins)
├── index.html                           # SPA HTML shell, SEO/OG/Twitter meta, JSON-LD Person
├── package.json                         # Manifest: scripts, react/react-dom, vite/oxlint
├── package-lock.json                    # Lockfile v3 (retains scaffold name "temp_vite")
├── vite.config.js                       # Vite 8 config (react plugin, empty postcss, host:true, assetsInlineLimit:0)
├── README.md                            # Default Vite + React template README (stale)
├── PLAN.md                              # Design & implementation plan created before build (out of sync)
├── conversation_summary.md              # Prior AI session handoff snapshot (out of sync)
├── PROJECT_UNDERSTANDING.md             # This analysis document
├── data/                                # Authoritative source docs (262.4 KB, NOT bundled into dist/)
│   ├── abhishek_ganeshe_portfolio_knowledge_base.md   # Long-form profile & accuracy rules (1,529 lines)
│   ├── Design_instructions.md           # Design autonomy prompt addendum (796 lines)
│   ├── portfolio_creation_instructions.md             # Master portfolio creation prompt (2,233 lines)
│   ├── portfolio_data.md                # Structured factual profile (139 lines)
│   └── resume_abhishek_ganeshe_nw_updated_26.pdf      # Committed Enhancv-style résumé PDF (167,976 B)
├── images/                              # Source photography & graphics (11.50 MB, NOT bundled)
│   ├── file_00000000476082119e8530f6bf60ad73.png      # 1024x1536 (3.96 MB) — unused infographic
│   ├── file_00000000c7d88207b27de72cb5f18d21.png      # 1192x1319 (1.98 MB) — unused mirror selfie
│   ├── full-backround.png               # 1672x941  (1.78 MB) — likely source for hero-bg-1672.webp
│   ├── IMG_20260823_015931.jpg.jpeg     # 3072x4096 (1.85 MB) — unused selfie
│   ├── IMG-20260819-WA0013.jpg.jpeg     # 1254x1254 (128.8 KB) — unused line-art avatar
│   ├── me-black-t-gpt_1.png             # 799x874   (715.0 KB) — used by scripts/build-assets.py (OG)
│   ├── me-in-suit-2.png                 # 800x811   (576.4 KB) — identical SHA-256 copy in src/assets/
│   ├── me-in-suit-2.webp                # 800x811   (24.6 KB)  — identical SHA-256 copy in src/assets/
│   └── me-in-suit-gpt-2.png             # 687x1024  (1.04 MB)  — used by scripts/build-assets.py
├── public/                              # Copied verbatim into dist/ root by Vite (126.0 KB)
│   ├── abhishek-ganeshe-resume.pdf      # MODIFIED in working tree (61,104 B, newer than data/ PDF)
│   ├── favicon.svg                      # 32x32 brass-on-ink stacked-plates + trace monogram (576 B)
│   └── og.jpg                           # 1200x630 progressive JPEG social card (67,374 B)
├── scripts/
│   └── build-assets.py                  # One-off PIL asset pipeline (stale relative to current hero/profile)
└── src/                                 # Application source (54 files, 2.31 MB incl. unused assets)
    ├── main.jsx                         # Entry point: StrictMode + App + index.css
    ├── App.jsx                          # Page shell, skip link, scroll hook, section order
    ├── index.css                        # Ordered CSS @import manifest (8 sheets)
    ├── assets/                          # 6 files (2.13 MB; only 2 imported = 60.8 KB)
    │   ├── hero-bg-1672.webp            # USED — 1672x941 (36,216 B) imported by Hero.jsx
    │   ├── me-in-suit-2.webp            # USED — 800x811  (24,584 B) imported by Portrait.jsx
    │   ├── me-in-suit-2.png             # UNUSED — 800x811 (576,385 B), duplicate of images/
    │   ├── only-background.png          # UNUSED — 1672x941 (1,409,491 B)
    │   ├── portrait-suit-400.webp       # UNUSED — 400x596 (19,774 B)
    │   ├── portrait-suit-687.webp       # UNUSED — 687x1024 (62,484 B)
    │   └── fonts/                       # 5 files (84,442 B)
    │       ├── ibm-plex-mono-latin-400.woff2   # 14,708 B
    │       ├── ibm-plex-mono-latin-500.woff2   # 14,888 B
    │       ├── inter-tight-latin-variable.woff2 # 44,872 B
    │       ├── LICENSE-ibm-plex-mono.txt       # 5,392 B (OFL 1.1)
    │       └── LICENSE-inter-tight.txt         # 4,582 B (OFL 1.1)
    ├── data/                            # Static content modules (5 files, 34,578 B)
    │   ├── profile.js                   # Identity, contact, about, facts, principles, education, sections
    │   ├── experience.js                # HR Vista & Compunic roles, deployPath, dataAccess
    │   ├── projects.js                  # 3 case studies, outboxDiagram, lockDiagram, ragPipeline
    │   ├── engineering.js               # requestPath, requestBranches, layers, reliability, defenseLayers
    │   └── stack.js                     # clusters (9), integrations (5), focusNow
    ├── hooks/                           # Custom React hooks (3 files, 4,460 B)
    │   ├── useActiveSection.js          # IntersectionObserver active-section band tracker
    │   ├── useInView.js                 # One-shot IntersectionObserver reveal hook
    │   └── useScrollProgress.js         # Passive scroll/resize listener -> --scroll CSS var
    ├── components/                      # Reusable UI primitives (10 files, 16,957 B)
    │   ├── Chips.jsx                    # <ul> tech tag list
    │   ├── Footer.jsx                   # Page footer + dynamic load-time year
    │   ├── icons.jsx                    # 11 inline SVG icon components
    │   ├── Nav.jsx                      # Fixed top bar, sentinel IO, mobile toggle, progress hairline
    │   ├── NavMenu.jsx                  # Mobile full-screen overlay menu (sibling to <header>)
    │   ├── Portrait.jsx                 # Profile portrait wrapper (single WebP, missing srcSet/dims)
    │   ├── Reveal.jsx                   # Scroll-reveal wrapper element
    │   ├── SectionHeader.jsx            # Numbered section header (num, kicker, h2, lede)
    │   ├── Tabs.jsx                     # Accessible ARIA tablist + DefList helper
    │   └── TraceSpine.jsx               # Decorative left-gutter scroll progress rail (>=1200px)
    ├── components/diagrams/             # Domain-specific HTML/CSS diagrams (7 files, 10,884 B)
    │   ├── ConcurrencyLock.jsx          # MealEx parallel -> lock gate -> serial -> broadcast schematic
    │   ├── DataAccess.jsx               # Compunic Redis vs. Query path -> PG / MongoDB schematic
    │   ├── DefenseLayers.jsx            # 6 stepped security-layer bands
    │   ├── Flow.jsx                     # Reusable ordered-list linear flow diagram
    │   ├── LayerExplorer.jsx            # Accessible 7-layer accordion explorer
    │   ├── RequestPath.jsx              # Vertical 5-step request slice with 2 side branches
    │   └── TransactionOutbox.jsx        # E-Commerce atomic txn + outbox worker + fan-out schematic
    ├── sections/                        # Top-level page bands (7 files, 19,306 B)
    │   ├── Hero.jsx                     # Full-bleed hero stage + core stack strip
    │   ├── Profile.jsx                  # Narrative, portrait, facts, education
    │   ├── Work.jsx                     # Experience timeline with DeployPath / DataAccess diagrams
    │   ├── CaseStudies.jsx              # 3 engineering case studies with diagrams & tabs
    │   ├── Engineering.jsx              # Principles, RequestPath, LayerExplorer, failures, DefenseLayers
    │   ├── Capabilities.jsx             # 9 capability clusters, integrations, focusNow
    │   └── Contact.jsx                  # CTA buttons + verified contact channels
    └── styles/                          # Cascade-ordered plain CSS (8 files, 59,539 B, 2,692 lines)
        ├── fonts.css                    # 43 lines — @font-face declarations
        ├── tokens.css                   # 103 lines — CSS custom property design tokens
        ├── base.css                     # 223 lines — reset, typography, a11y, container, reveal, reduced-motion
        ├── ui.css                       # 234 lines — labels, sec-head, buttons, icon-link, chips, card, links
        ├── nav.css                      # 422 lines — nav bar, mobile menu, trace spine, breakpoints
        ├── hero.css                     # 292 lines — hero stage, backdrop scrims, aspect-ratio breakpoints
        ├── sections.css                 # 626 lines — styles for sections 01–06 and footer
        └── diagrams.css                 # 749 lines — tabs, deflist, flow, rpath, schematics, layers, shield
```

### Unused, Duplicate, or Stale Artifacts

- **Unimported assets in `src/assets/` (2,068,134 B / 97.1% of `src/assets/`):** `only-background.png` (1.41 MB), `me-in-suit-2.png` (576 KB), `portrait-suit-400.webp` (19.8 KB), `portrait-suit-687.webp` (62.5 KB). Because Vite only emits imported ES module assets, these are **not** shipped in `dist/` (verified by code structure, not build execution), but they bloat the git repository.
- **Duplicate binaries (identical SHA-256):**
  - `images/me-in-suit-2.png` ≡ `src/assets/me-in-suit-2.png` (`E8616DD1...`)
  - `images/me-in-suit-2.webp` ≡ `src/assets/me-in-suit-2.webp` (`A884F884...`)
- **Divergent résumé PDFs:** `data/resume_abhishek_ganeshe_nw_updated_26.pdf` (167,976 B, SHA-256 `A946B821...`) differs materially from the working-tree `public/abhishek-ganeshe-resume.pdf` (61,104 B, SHA-256 `975C0BAA...`). See Section 22.
- **Unused JS/JSX exports & props:**
  - `src/components/icons.jsx`: `ArrowRight` is never imported anywhere.
  - `src/data/profile.js`: `profile.metaDescription`, `profile.location`, `profile.currentRole`, `profile.currentCompany`, and `profile.role` are never read by JSX (`metaDescription` is duplicated inline in `index.html`).
  - `src/components/Chips.jsx`: `accent` prop defaults to `false` and is never passed `true` by any caller.
- **Unused CSS tokens & selectors:**
  - `src/styles/tokens.css`: `--grid-gap`, `--plate`, `--r-3`, `--shadow-1`, `--shadow-2`, `--sp-11`, `--sp-12`, `--surface-3`.
  - `src/styles/base.css`: `.rule`.
  - `src/styles/ui.css`: `.card`, `.card__title`, `.card__body`, `.term`, and `.chip--accent` (referenced only on an unreached branch of `Chips.jsx`).
- **Stale documentation/scripts:** `README.md` (untouched Vite template), `PLAN.md` (describes pre-pivot hero layout with `portrait-primary-*`, `useReducedMotion.js`, `DeployPath.jsx`, `RagPipeline.jsx`, Fontsource packages), `conversation_summary.md` (predates `hero-bg-1672.webp`, `me-in-suit-2.webp`, `vite.config.js` options, `deploy.yml` commit `31f0e8c`, `37ba26d`, and PDF update), and `scripts/build-assets.py` (emits `portrait-primary-*` and `portrait-suit-*` rather than current assets).

---

## 5. High-Level Architecture

The application follows a **static JAMstack / client-side SPA architecture** with zero runtime server tier, zero database, and zero runtime API integrations.

```mermaid
flowchart LR
    subgraph Dev["Development & Source Control"]
        SRC["React 19 + Vite 8 Source\n(src/, public/, index.html)"]
        PY["scripts/build-assets.py\n(Offline PIL pipeline — stale)"]
        GH["GitHub Repo\nRishiGaneshe/Portfolio (main)"]
    end

    subgraph CI["CI/CD (.github/workflows/deploy.yml)"]
        GHA["GitHub Actions\nubuntu-latest · Node 20"]
        BUILD["npm ci && npm run build\n-> dist/"]
    end

    subgraph AWS["AWS Hosting (ap-south-1)"]
        S3["Amazon S3\ns3://s3-server-work"]
        CF["Amazon CloudFront\n(inferred CDN; ID via secret)"]
    end

    subgraph Client["Visitor Browser"]
        SPA["Static SPA Runtime\nHTML + JS + CSS + WOFF2 + WebP"]
        DL["Static Downloads\n/abhishek-ganeshe-resume.pdf"]
    end

    subgraph Ext["External Destinations (User Click Only)"]
        MAIL["mailto: / tel: handlers"]
        SITES["LinkedIn · GitHub · HR Vista\nCompunic · MealEx · DocMind"]
    end

    PY -. "manual, offline" .-> SRC
    SRC --> GH
    GH -- "push to main" --> GHA
    GHA --> BUILD
    BUILD -- "aws s3 sync dist/" --> S3
    BUILD -- "create-invalidation /*" --> CF
    S3 -. "origin (inferred)" .-> CF
    CF -- "HTTPS static assets" --> SPA
    CF -- "HTTPS PDF" --> DL
    SPA -- "anchor navigation" --> MAIL
    SPA -- "target=_blank noreferrer noopener" --> SITES
```

**Verified vs. Inferred:**
- **Verified:** GitHub Actions workflow steps, region (`ap-south-1`), bucket name (`s3-server-work`), CloudFront invalidation call (`/*`), SPA structure, external link URLs.
- **Inferred:** S3 acting as the origin behind the CloudFront distribution (standard pairing; exact distribution origin config, OAC/OAI, domain name, and TLS cert are not stored in the repository).

---

## 6. Application Architecture

### 6.1 Architectural Style

A **layered, unidirectional, static data-driven component architecture** inside a single-page shell:

1. **Document Shell Layer (`index.html`, `src/main.jsx`):** Bootstraps React 19 `StrictMode`, attaches metadata/JSON-LD, mounts `<App />`, and imports the ordered CSS cascade (`src/index.css`).
2. **Page Shell & Cross-Cutting Chrome (`src/App.jsx`, `Nav`, `NavMenu`, `TraceSpine`, `Footer`):** Manages skip link, fixed navigation, left-gutter scroll spine, and the global `--scroll` CSS custom property hook.
3. **Section Composition Layer (`src/sections/*`):** Seven vertical semantic sections composing the narrative flow (`Hero` → `Profile` → `Work` → `CaseStudies` → `Engineering` → `Capabilities` → `Contact`).
4. **Presentation & Diagram Layer (`src/components/*`, `src/components/diagrams/*`):** Stateless UI primitives (`SectionHeader`, `Chips`, `Portrait`, `Reveal`, `Footer`, `icons`), interactive disclosure widgets (`Tabs`, `LayerExplorer`, `NavMenu`), and CSS-grid technical schematics (`Flow`, `DataAccess`, `TransactionOutbox`, `ConcurrencyLock`, `RequestPath`, `DefenseLayers`).
5. **Behavior / Browser-API Layer (`src/hooks/*`):** Encapsulates `IntersectionObserver` (`useActiveSection`, `useInView`) and passive scroll/resize measurement (`useScrollProgressVar`).
6. **Static Content Data Layer (`src/data/*`):** Five pure ES modules exporting immutable content objects/arrays; zero side effects, zero imports, zero network calls.
7. **Design System / Styling Layer (`src/styles/*`):** Eight cascade-ordered CSS files separating `@font-face`, tokens, base resets/a11y, reusable atoms, navigation/spine, hero art-direction, section layouts, and diagram geometry.

```mermaid
flowchart TD
    HTML["index.html"] --> MAIN["src/main.jsx"]
    MAIN --> APP["src/App.jsx"]
    MAIN --> INDEXCSS["src/index.css (8 CSS sheets)"]

    APP --> HOOK_S["hooks/useScrollProgress.js"]
    APP --> NAV["components/Nav.jsx"]
    APP --> SPINE["components/TraceSpine.jsx"]
    APP --> FOOT["components/Footer.jsx"]
    APP --> SEC["src/sections/ (7 sections)"]

    NAV --> NAVMENU["components/NavMenu.jsx"]
    NAV --> HOOK_A["hooks/useActiveSection.js"]
    SPINE --> HOOK_A

    SEC --> UI["components/: SectionHeader, Reveal, Chips, Portrait, Tabs, icons"]
    SEC --> DGM["components/diagrams/: Flow, DataAccess, TransactionOutbox, ConcurrencyLock, RequestPath, LayerExplorer, DefenseLayers"]

    UI --> HOOK_V["hooks/useInView.js"]
    UI --> ASSETS["src/assets/: hero-bg-1672.webp, me-in-suit-2.webp"]

    NAV --> DATA["src/data/: profile, experience, projects, engineering, stack"]
    SPINE --> DATA
    FOOT --> DATA
    SEC --> DATA
    DGM --> DATA
```

### 6.2 Dependency Flow & Circular Dependency Check

Module imports form a **strict directed acyclic graph (DAG)** with **zero circular dependencies** (verified by inspecting every `import` statement in all 34 `.js`/`.jsx` files under `src/`):

```mermaid
flowchart LR
    DATA["src/data/*\n(0 internal imports)"]
    HOOKS["src/hooks/*\n(React only)"]
    ICONS["components/icons.jsx\n(0 imports)"]
    ASSETS["src/assets/*.webp"]

    UI_BASE["Chips, Portrait, Reveal,\nSectionHeader, Tabs, Footer"]
    DGM["components/diagrams/*"]
    CHROME["Nav, NavMenu, TraceSpine"]
    SECTIONS["src/sections/*"]
    APP["src/App.jsx"]
    MAIN["src/main.jsx"]

    DATA --> UI_BASE
    DATA --> DGM
    DATA --> CHROME
    DATA --> SECTIONS

    HOOKS --> UI_BASE
    HOOKS --> CHROME
    HOOKS --> APP

    ICONS --> UI_BASE
    ICONS --> DGM
    ICONS --> CHROME
    ICONS --> SECTIONS

    ASSETS --> UI_BASE
    ASSETS --> SECTIONS

    UI_BASE --> SECTIONS
    DGM --> SECTIONS
    CHROME --> APP
    SECTIONS --> APP
    UI_BASE --> APP
    APP --> MAIN
```

### 6.3 Cross-Cutting Concerns

- **Accessibility:** Skip link (`:focus`, not `:focus-visible`, per comment in `base.css`), semantic landmarks (`header`, `nav`, `main`, `section`, `article`, `footer`, `figure`/`figcaption`, `dl`), `aria-labelledby` on every section, `aria-current="true"` on active nav links, ARIA roving-tabindex tabs, `aria-expanded` accordion, `hidden` attribute on collapsed panels and closed mobile menu, global `prefers-reduced-motion: reduce` reset.  
  `Source: src/styles/base.css — .skip-link, prefers-reduced-motion`
- **Responsiveness:** Mobile-first CSS Grid/Flexbox with explicit breakpoints at `400px`, `480px`, `560px`, `680px`, `760px`, `900px`, `940px`, `1000px`, `1024px`, `1080px`, `1100px`, `1200px`, `1240px`, plus aspect-ratio media queries (`aspect-ratio < 5/4`, `aspect-ratio < 3/4`) for the hero photograph.  
  `Source: src/styles/hero.css, nav.css, sections.css, diagrams.css`
- **State management:** Minimal local `useState` in only four components: `Nav` (`open`, `solid`), `useActiveSection` (`active`), `useInView` (`inView`), `Tabs` (`active`), `LayerExplorer` (`open`). No global store or React Context exists.

---

## 7. Module-by-Module Analysis

> Note: Because this is a static frontend SPA, every module below has **no backend routes, no controllers, no database models, no server middleware/permissions, and no background jobs**. Those fields are noted collectively here rather than repeated verbatim as "N/A".

### 7.1 Bootstrap & Shell Module

- **Purpose:** HTML document shell, SEO metadata, React mount, ordered CSS cascade, page landmark structure.
- **Files:** `index.html`, `src/main.jsx`, `src/App.jsx`, `src/index.css`.
- **Internal behavior:**
  - `index.html` sets dark `color-scheme`, `#08080a` `theme-color`, favicon `/favicon.svg`, Open Graph and Twitter card metadata referencing `/og.jpg` (1200×630), and a `schema.org/Person` JSON-LD script. Deliberately omits `og:url` and `rel="canonical"` per inline comment (L21–L23).  
    `Source: index.html — <head>`
  - `src/main.jsx` calls `createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>)`.  
    `Source: src/main.jsx — root render`
  - `src/App.jsx` invokes `useScrollProgressVar()` once at the shell root and renders `.skip-link`, `<Nav />`, `<TraceSpine />`, `<main id="main">` containing all 7 sections in narrative order, and `<Footer />`. Contains a stray `* new push` JSDoc line introduced in commit `37ba26d`.  
    `Source: src/App.jsx — App`
  - `src/index.css` imports all 8 stylesheets in strict cascade order: `fonts` → `tokens` → `base` → `ui` → `nav` → `hero` → `sections` → `diagrams`.  
    `Source: src/index.css — @import rules`
- **Status:** Complete (stray comment in `App.jsx`; stale canonical omission comment relative to updated PDF).

### 7.2 Static Content Data Module (`src/data/`)

- **Purpose:** Single source of truth for rendered portfolio content.
- **Files & exports:**
  - `src/data/profile.js`: exports `profile` (18 keys; 5 unused in JSX), `about` (3 prose paragraphs), `profileFacts` (4 rows), `principles` (6 items), `education` (2 entries), `sections` (6 anchor descriptors driving `Nav`, `NavMenu`, `TraceSpine`, and `useActiveSection`).
  - `src/data/experience.js`: exports `experience` (2 roles: HR Vista `May 2026 — Present`, Compunic `Jun 2025 — Mar 2026`), `deployPath` (5 nodes), `dataAccess` (`cache`, `query`, `stores`).
  - `src/data/projects.js`: exports `projects` (3 case studies with `diagram` discriminator keys `'outbox' | 'lock' | 'rag'`), `outboxDiagram`, `lockDiagram`, `ragPipeline` (7 linear steps).
  - `src/data/engineering.js`: exports `requestPath` (5 steps), `requestBranches` (2 side nodes indexed via `at: 3` and `at: 4`), `layers` (7 expandable layers), `reliability` (6 failure → pattern mappings), `defenseLayers` (6 security layers ordered outermost first).
  - `src/data/stack.js`: exports `clusters` (9 capability groups, each with `where` provenance text), `integrations` (5 third-party systems), `focusNow` (`System design`, `Application security`).
- **Business rules enforced in data:** No fabricated metrics, no invented repo URLs (`links: []` on E-Commerce), 3 tabs on DocMind instead of 4, `where` provenance line per stack cluster, explicit separation of `integrations` from skills.
- **Important coupling:** `requestBranches[].at` uses **0-based array indices** (`3` = `Service layer`, `4` = `PostgreSQL`) pointing into `requestPath`. Reordering `requestPath` without updating `at` silently attaches branches to the wrong step.  
  `Source: src/data/engineering.js — requestPath, requestBranches; src/components/diagrams/RequestPath.jsx — RequestPath`
- **Status:** Complete, but drifted from the uncommitted `public/abhishek-ganeshe-resume.pdf` (see Section 22).

### 7.3 Browser-API Hooks Module (`src/hooks/`)

- **Purpose:** Encapsulate DOM observation and scroll-progress side effects with graceful degradation when `IntersectionObserver` is unavailable.
- **Internal behavior:**
  - `useScrollProgressVar(name = '--scroll')` (`src/hooks/useScrollProgress.js`): measures `scrollY / (scrollHeight - innerHeight)`, clamps to `[0, 1]`, writes `value.toFixed(4)` onto `document.documentElement.style` inside a single `requestAnimationFrame` slot via passive `scroll` and `resize` listeners. Cleans up listeners, pending rAF, and custom property on unmount.
  - `useActiveSection(ids, { offset = 0 } = {})` (`src/hooks/useActiveSection.js`): creates an `IntersectionObserver` with `rootMargin: "-${offset + 45}% 0px -50% 0px"` and `threshold: 0`, maintaining a `Map` of intersecting section IDs → `boundingClientRect.top`. Picks the topmost intersecting section. When no section intersects and `scrollY < nodes[0].offsetTop`, resets to `ids[0]`; otherwise holds the previous active ID to avoid flicker in inter-section gaps. Returns `ids[0] ?? null` if `IntersectionObserver` is undefined.
  - `useInView({ threshold = 0.15, rootMargin = '0px 0px -10% 0px' } = {})` (`src/hooks/useInView.js`): initializes `inView` to `typeof IntersectionObserver === 'undefined'` so content never stalls hidden in environments lacking IO; unobserves each element after first intersection (one-shot reveal).
- **Subtle dependency / risk:** `Nav.jsx` and `TraceSpine.jsx` each invoke `useActiveSection(ids)` independently, creating **two duplicate `IntersectionObserver` instances** watching the exact same 6 DOM sections.
- **Status:** Complete.

### 7.4 Navigation & Chrome Module (`Nav`, `NavMenu`, `TraceSpine`, `Footer`)

- **Purpose:** Persistent navigation, active-section indication, scroll progress indicator, mobile drawer menu, and footer.
- **Files:** `src/components/Nav.jsx`, `src/components/NavMenu.jsx`, `src/components/TraceSpine.jsx`, `src/components/Footer.jsx`.
- **Internal behavior:**
  - `Nav`: places a 1×1 px `.nav-sentinel` at document origin (`threshold: 1`) observed by `IntersectionObserver` so toggling `.is-solid` (blur + translucent background + hairline border) stays off the scroll event path. Renders brand mark (CSS-recreated favicon), 6 desktop anchor links, résumé download link, mobile hamburger toggle (`aria-expanded`, `aria-controls="nav-menu"`), and `.nav__progress-fill` consuming `--scroll`.
  - When `open === true`, `Nav` adds `body.is-locked`, registers `Escape` keydown listener (closes menu and restores focus to toggle), listens to `matchMedia('(width >= 1024px)')` to auto-close & unlock scroll on desktop resize, and focuses the first anchor inside `NavMenu`.
  - **Key layout invariant:** `<NavMenu />` is rendered as a **sibling** of `<header className="nav">`, not a child, because `<header>.is-solid` applies `backdrop-filter: blur(14px)`, which creates a new CSS containing block for `position: fixed` descendants and would trap the overlay inside the 62px bar.  
    `Source: src/components/Nav.jsx (L119–L121); src/styles/nav.css (L171–L177)`
  - `NavMenu`: renders with `hidden={!open}` (paired with `.navmenu[hidden] { display: none; }` to override `display: grid`), removing it from the accessibility tree when closed. Includes section links, primary résumé download CTA, `mailto:`, GitHub, and LinkedIn icon links.
  - `TraceSpine`: purely decorative (`aria-hidden="true"`), visible only at `>=1200px` inside the reserved left gutter (`--spine-w: 76px`), displaying a `--scroll`-scaled rail fill and 6 section nodes highlighting the active section.
  - `Footer`: computes `const year = new Date().getFullYear()` once at module evaluation time, shows identity, no-tracker statement, and `#top` back-to-top link (rotated `ArrowDown` icon).
- **Gaps identified:** No Tab focus trap / `inert` on `<main>` when `NavMenu` is open (keyboard focus can tab behind the modal overlay). Duplicate `ids` mapping and `useActiveSection` call between `Nav` and `TraceSpine`.
- **Status:** Complete.

### 7.5 Shared UI Primitives Module

- **Files:** `Chips.jsx`, `Portrait.jsx`, `Reveal.jsx`, `SectionHeader.jsx`, `Tabs.jsx`, `icons.jsx`.
- **Internal behavior:**
  - `Chips`: semantic `<ul>` of monospace tags (`chip` / unused `chip--accent`).
  - `Portrait`: wraps `src/assets/me-in-suit-2.webp` (800×811) with configurable `loading`, `decoding`, `fetchPriority`, and `sizes` — **but omits `srcSet`, `width`, and `height`** (so `sizes` has no effect and layout box isn't reserved before decode).
  - `Reveal`: polymorphic wrapper (`as: Tag = 'div'`), applies `.reveal` + `.is-in` and optional `--reveal-delay`. Never gates rendering on JS.
  - `SectionHeader`: renders `<Reveal as="header">` with index number, kicker label, `<h2 id={titleId}>`, and optional lede.
  - `Tabs` & `DefList`: full WAI-ARIA tabs pattern (`role="tablist"`, `role="tab"`, `role="tabpanel"`, `useId()` unique IDs, roving `tabIndex`, `ArrowRight`/`ArrowDown`/`ArrowLeft`/`ArrowUp` wrapping, `Home`/`End`, focus moves with selection, panel `tabIndex={0}`, `hidden={index !== active}`). `DefList` renders term/detail pairs as semantic `<dl>`.
  - `icons.jsx`: 11 decorative inline 16×16/18×18 SVG components (`aria-hidden="true"`, `focusable="false"`). `ArrowRight` is unused.
- **Status:** Complete (minor `Portrait` and unused `ArrowRight` cleanup opportunities).

### 7.6 Diagram Components Module (`src/components/diagrams/`)

- **Purpose:** Responsive, text-selectable, screen-reader-friendly architectural schematics built strictly with HTML/CSS Grid.
- **Components:**
  - `Flow.jsx`: generic `<ol>` vertical flow with CSS `counter-reset: flow` numbering and optional `tone` (`'accent'` | `'steel'`). Used by `Work.jsx` (`deployPath`) and `CaseStudies.jsx` (`ragPipeline`).
  - `DataAccess.jsx`: 2-column split (`Redis` in steel tone vs. `Query path`) connected via a 50%-wide horizontal merge/fan bus (`--bus-w: 50%`) to `PostgreSQL` and `MongoDB`.
  - `TransactionOutbox.jsx`: 3-band schematic (`POST /orders` edge pill → atomic transaction box with `orders`, `inventory`, `outbox` → dashed `Outbox worker` pill → 3-up fan-out bus to `AWS SES`, `Razorpay`, `AWS S3`). Collapses to 1 column below `480px`.
  - `ConcurrencyLock.jsx`: 3 parallel request leaves → merge bus → `Row-level lock` gate → ordered `<ol>` serial commits (`1–3`) → `One consistent order state` → `Socket.IO` steel pill. Collapses to 1 column below `480px`.
  - `RequestPath.jsx`: 5-step vertical slice; builds a `Map` from `requestBranches` keyed by `branch.at` so side branches (`Redis`, `Outbox`) attach structurally inside their parent `<li>` while main-spine connectors remain aligned.
  - `LayerExplorer.jsx`: single-open accordion (`useState(layers[0].id)`). Clicking an open layer collapses it to `null`. Uses `<h3><button aria-expanded aria-controls>` and `<div hidden={!isOpen}>`.
  - `DefenseLayers.jsx`: stepped-indent list (`style={{ '--depth': index }}`), scaling indent responsively with `clamp(4px, 1.1vw, 14px)` so nesting remains readable at 360px.
- **Status:** Complete.

### 7.7 Page Sections Module (`src/sections/`)

| Section | Anchor ID | Surface | Key Components Consumed | Data Sources |
| --- | --- | --- | --- | --- |
| `Hero` | `#top` | Base (`--bg`) + strip (`--bg-raise`) | `hero-bg-1672.webp`, `ArrowUpRight`, `Download`, `ArrowDown` | `profile`, `experience[0]`, local `stackStrip` |
| `Profile` | `#profile` | Base (`--bg`) | `SectionHeader`, `Reveal`, `Portrait` | `about`, `education`, `profile`, `profileFacts` |
| `Work` | `#work` | Raised (`--bg-raise`) | `SectionHeader`, `Reveal`, `Chips`, `Flow`, `DataAccess` | `experience`, `deployPath` |
| `CaseStudies` | `#case-studies` | Base (`--bg`) | `SectionHeader`, `Reveal`, `Chips`, `Tabs`, `TransactionOutbox`, `ConcurrencyLock`, `Flow` | `projects`, `ragPipeline` |
| `Engineering` | `#engineering` | Raised (`--bg-raise`) | `SectionHeader`, `Reveal`, `RequestPath`, `LayerExplorer`, `DefenseLayers` | `principles`, `reliability` |
| `Capabilities` | `#capabilities` | Base (`--bg`) | `SectionHeader`, `Reveal` | `clusters`, `integrations`, `focusNow` |
| `Contact` | `#contact` | Raised (`--bg-raise`) | `SectionHeader`, `Reveal`, channel icons | `profile` |

Notice the alternating `--bg` / `--bg-raise` visual cadence across sections `01` through `06` (and the Hero strip acts as `--bg-raise` separating Hero from Profile).  
`Source: src/sections/*.jsx; src/styles/base.css — .section--raise`

### 7.8 Styling System Module (`src/styles/`)

- **Cascade order:** `fonts.css` → `tokens.css` → `base.css` → `ui.css` → `nav.css` → `hero.css` → `sections.css` → `diagrams.css` (2,692 total lines).
- **Color contrast (documented in `tokens.css` comments):** `--text` 16.4:1, `--text-dim` 7.3:1, `--text-mute` 5.2:1, `--accent` 9.8:1, `--steel` 6.8:1 on `--bg`. (Not re-computed in a live browser during this static analysis.)
- **Hero art direction (`hero.css`):** Pins `.hero__backdrop` to `height: 100svh` (not the growing stage) so tall phone viewports don't zoom the image via `object-fit: cover`. Uses dual linear-gradient scrims and a `calc(100svh + 2px)` overshoot on `.hero__scrim` to prevent fractional-pixel edge bleed. Re-tunes `object-position` and scrim stops under `(width < 760px), (aspect-ratio < 5/4)` and `(aspect-ratio < 3/4)`.  
  `Source: src/styles/hero.css — .hero__backdrop, .hero__scrim, @media blocks`
- **Mobile diagram reflow (`diagrams.css`):** Below `480px`, `.dgm--outbox` and `.dgm--lock` switch 3-up grids to 1 column and flatten horizontal bus connectors into 1px vertical drops, while `.dgm--access` stays 2-up (`--bus-w: 50%`).  
  `Source: src/styles/diagrams.css (L687–L742)`
- **Typography scale discrepancy:** `base.css` sets `h1 { font-size: var(--fs-display); }` (`clamp(2.75rem, 8.4vw, 6.25rem)`), which `hero.css` overrides via `.hero__name { font-size: clamp(2.75rem, 8.4vw, 7rem); }`.

### 7.9 Asset Build Script (`scripts/build-assets.py`)

- **Purpose:** Offline Python/Pillow generator originally used to resize hero/profile portraits to WebP (`portrait-primary-{480,800}.webp`, `portrait-suit-{400,687}.webp`) and composite `public/og.jpg` (1200×630 progressive JPEG with feathered portrait edge).
- **Current status:** **Stale / non-runnable as-is.** Emits `portrait-primary-*` (deleted/unused) instead of `hero-bg-1672.webp` and `me-in-suit-2.webp`; depends on `Pillow` (not installed in current Python 3.13 environment); hardcodes Windows font paths `C:/Windows/Fonts/segoeuib.ttf`, `seguisb.ttf`, `segoeui.ttf` (breaks on Linux/macOS).  
  `Source: scripts/build-assets.py — FONT_BOLD, variants, og_image, __main__`

---

## 8. API Architecture

**This repository implements NO backend HTTP/REST/GraphQL/gRPC/WebSocket API.**

Verified facts:
- No server framework (`express`, `fastify`, `koa`, `http`), no route definitions, no controllers, no middleware, no validation library, no pagination/filtering/sorting endpoints, no file-upload handlers, no API versioning, and no rate limiting exist in `package.json` or `src/`.
- No outbound `fetch()`, `XMLHttpRequest`, `WebSocket`, or `EventSource` calls exist anywhere in `src/` (confirmed via pattern scan).

### Static HTTP Resource Surface Served by S3 / CloudFront

| Resource Path | Method | Auth | Source File | Purpose |
| --- | --- | --- | --- | --- |
| `/` (`index.html`) | `GET` | Public | `index.html` (built to `dist/index.html`) | SPA HTML shell |
| `/assets/*` | `GET` | Public | Vite-emitted hashed JS, CSS, WOFF2, WebP | Application bundle, styles, fonts, images (`assetsInlineLimit: 0` keeps assets separate) |
| `/favicon.svg` | `GET` | Public | `public/favicon.svg` | Site icon |
| `/og.jpg` | `GET` | Public | `public/og.jpg` | Open Graph / Twitter preview card (1200×630 JPEG) |
| `/abhishek-ganeshe-resume.pdf` | `GET` | Public | `public/abhishek-ganeshe-resume.pdf` | Downloadable résumé (`download` attribute on anchors) |

> **Note:** CloudFront/S3 SPA fallback routing (e.g., mapping unknown paths `404` → `/index.html`) and response headers are **not** defined in this repository (**unknown**).

### Outbound Navigation Links (No Programmatic API Calls)

| Kind | Target | Source |
| --- | --- | --- |
| Email protocol | `mailto:abhishekganeshe33@gmail.com` | `src/components/NavMenu.jsx`, `src/sections/Contact.jsx`, `index.html` |
| Phone protocol | `tel:+919302082006` | `src/data/profile.js`, `src/sections/Contact.jsx` |
| External websites | `hrvista.co.in`, `compunic.co.in`, `mealex.in`, `rag.docmind.codewithrishi.fun`, `github.com/RishiGaneshe`, `linkedin.com/in/abhishek-ganeshe/` | `src/data/experience.js`, `src/data/projects.js`, `src/data/profile.js` |

*(Reminder: Endpoints shown in `TransactionOutbox`, such as `POST /orders`, are illustrative labels inside portfolio case-study diagrams — they do NOT exist in this project.)*

---

## 9. Request Lifecycle

Because there is no backend server, the two meaningful lifecycles are **(a) initial static page load** and **(b) client-side interactive UI flow**.

### 9.1 Initial Page Load & Asset Request Lifecycle

```mermaid
sequenceDiagram
    actor User
    participant Browser
    participant CF as CloudFront CDN (inferred)
    participant S3 as S3 (s3-server-work)
    participant DOM as React 19 Runtime & DOM

    User->>Browser: Navigate to site URL
    Browser->>CF: GET /
    CF->>S3: Origin fetch (on cache miss)
    S3-->>CF: dist/index.html
    CF-->>Browser: 200 OK (HTML, SEO meta, JSON-LD)
    Browser->>CF: GET /assets/index-*.js, /assets/index-*.css
    CF-->>Browser: 200 OK (JS bundle + CSS)
    Browser->>DOM: Execute src/main.jsx -> createRoot(#root).render(App)
    DOM->>Browser: Attach useScrollProgressVar() passive scroll/resize listeners
    DOM->>Browser: Create IntersectionObservers (Nav sentinel, 2x useActiveSection, Reveal)
    Browser->>CF: GET hero-bg-1672.webp (fetchPriority=high, sync)
    Browser->>CF: GET 3 Latin .woff2 fonts (font-display: swap)
    Note over Browser,DOM: me-in-suit-2.webp loads lazily when Profile approaches viewport
    CF-->>Browser: 200 OK (WebP + WOFF2)
    DOM-->>User: Painted single-page portfolio
```

`Source: index.html; src/main.jsx; src/App.jsx; src/sections/Hero.jsx; src/components/Portrait.jsx; src/styles/fonts.css; vite.config.js`

### 9.2 Client-Side Scroll & Interactive Event Lifecycle

```mermaid
sequenceDiagram
    actor User
    participant Win as Window / Input
    participant Scroll as useScrollProgressVar
    participant IO as IntersectionObserver
    participant Nav as Nav / TraceSpine
    participant UI as Tabs / LayerExplorer

    User->>Win: Scroll page
    Win->>Scroll: Passive scroll event
    Scroll->>Scroll: requestAnimationFrame -> measure()
    Scroll-->>Win: documentElement.style.setProperty('--scroll', '0.xxxx')
    Note over Win,Scroll: Zero React re-renders; CSS scaleX/scaleY updates rail & bar

    Win->>IO: Sentinel exits top / section enters -45%..-50% band
    IO->>Nav: Update solid / active state (only Nav & TraceSpine re-render)

    User->>UI: Click tab or press ArrowRight/Home/End
    UI->>UI: Update active index, move DOM focus, toggle hidden/aria-selected
```

`Source: src/hooks/useScrollProgress.js; src/hooks/useActiveSection.js; src/components/Nav.jsx; src/components/TraceSpine.jsx; src/components/Tabs.jsx; src/components/diagrams/LayerExplorer.jsx`

---

## 10. Database Architecture

**This repository has NO database.**

Verified facts:
- Zero database drivers (`pg`, `mongoose`, `mysql2`, `better-sqlite3`, `redis`, `@pinecone-database/pinecone`), zero ORMs (`sequelize`, `prisma`, `drizzle`), zero schema files, zero migrations, zero seed scripts, and zero SQL/NoSQL queries exist in the project.
- All runtime data is compiled directly into the JavaScript bundle as static constants exported from `src/data/*.js`.
- **Persistence behavior:** Strictly read-only at runtime. No data is created, updated, or deleted. No browser persistence (`localStorage`, `sessionStorage`, `IndexedDB`, or cookies) is used (confirmed via pattern scan).

### In-Memory Static Content Modules Overview

| Module | Records / Shapes | Integrity Rules | Concurrency / Transactions |
| --- | --- | --- | --- |
| `src/data/profile.js` | 1 `profile` object, 3 `about` strings, 4 `profileFacts`, 6 `principles`, 2 `education`, 6 `sections` | Static JS literals; `sections[].id` must match DOM `id` attributes in `src/sections/*.jsx`. | Immutable at runtime (no mutations). |
| `src/data/experience.js` | 2 `experience` objects, 5 `deployPath` nodes, 1 `dataAccess` object | `experience[].diagram` must match `'deploy'` or `'dataAccess'` in `Work.jsx`. | Immutable at runtime. |
| `src/data/projects.js` | 3 `projects`, 1 `outboxDiagram`, 1 `lockDiagram`, 7 `ragPipeline` nodes | `projects[].diagram` must match `'outbox'`, `'lock'`, or `'rag'` in `CaseStudies.jsx`. | Immutable at runtime. |
| `src/data/engineering.js` | 5 `requestPath`, 2 `requestBranches`, 7 `layers`, 6 `reliability`, 6 `defenseLayers` | `requestBranches[].at` is a 0-based index into `requestPath`. | Immutable at runtime. |
| `src/data/stack.js` | 9 `clusters`, 5 `integrations`, 1 `focusNow` | Static JS literals; `id` keys must stay unique for React reconciliation. | Immutable at runtime. |

> **Data-Integrity Risk Observed:** No TypeScript interfaces, JSON Schema, or automated tests validate cross-module references (e.g., `sections[].id` vs. section DOM IDs, `diagram` discriminators vs. `if` switches, or `requestBranches[].at` array bounds). Mismatched `diagram` values silently render `null` (`Work.jsx:20`, `CaseStudies.jsx:23`).

---

## 11. Entity Relationship Diagram

> **Important:** There is **no database**. The `erDiagram` below documents the **logical structure and reference relationships of the static client-side JS modules** under `src/data/` so a developer understands the exact data contract consumed by React components.

```mermaid
erDiagram
    PROFILE {
        string name
        string firstName
        string lastName
        string positioning
        string email
        string phone
        string phoneHref
        string linkedin
        string github
        string githubHandle
        string resume
        string statement
        string lead
        string role "unused in JSX"
        string location "unused in JSX"
        string currentRole "unused in JSX"
        string currentCompany "unused in JSX"
        string metaDescription "unused in JSX"
    }
    SECTION_ANCHOR {
        string id PK "matches DOM section id"
        string num
        string label
    }
    PRINCIPLE {
        string title PK
        string body
    }
    EDUCATION {
        string degree PK "React key"
        string institution
        string location
        string period
        string result
    }
    EXPERIENCE {
        string company PK "React key"
        string shortName
        string role
        string location
        string period
        boolean current
        string url
        string summary
        string_array points
        string_array stack
        string diagram FK "deploy | dataAccess"
    }
    FLOW_NODE {
        string label PK "React key"
        string meta
    }
    PROJECT {
        string num PK "React key"
        string name
        string shortName
        string focus
        string diagram FK "outbox | lock | rag"
        object_array links "label, href, kind"
        string problem
        string challenge
        string_array stack
    }
    PROJECT_TAB {
        string id
        string label
    }
    TAB_ITEM {
        string term PK "React key"
        string detail
    }
    REQUEST_STEP {
        int index PK "implicit array index"
        string label
        string meta
    }
    REQUEST_BRANCH {
        int at FK "0-based index into requestPath"
        string label
        string meta
    }
    ENG_LAYER {
        string id PK
        string num
        string name
        string summary
        string_array points
    }
    RELIABILITY_RULE {
        string failure PK
        string pattern
        string detail
    }
    DEFENSE_LAYER {
        string id PK
        string name
        string mechanism
        string detail
    }
    CAPABILITY_CLUSTER {
        string id PK
        string name
        string_array items
        string where
    }

    PROJECT ||--o{ PROJECT_TAB : "has tabs"
    PROJECT_TAB ||--|{ TAB_ITEM : "contains items"
    REQUEST_STEP ||--o| REQUEST_BRANCH : "optional branch at index"
    EXPERIENCE }o--o| FLOW_NODE : "deployPath (when diagram=deploy)"
    PROJECT }o--o| FLOW_NODE : "ragPipeline (when diagram=rag)"
```

`Source: src/data/profile.js, experience.js, projects.js, engineering.js, stack.js`

*(Separate static singleton objects also exported for diagram rendering: `dataAccess` in `experience.js`, `outboxDiagram` and `lockDiagram` in `projects.js`, `profileFacts` and `about` in `profile.js`, `integrations` and `focusNow` in `stack.js`.)*

---

## 12. Authentication and Authorization

**None exists in this repository.**

- No login, registration, logout, password hashing, JWT generation/validation, refresh tokens, sessions, cookies, RBAC, PBAC, or resource-level authorization exist in the application code.
- All served routes/assets (`/`, `/assets/*`, `/favicon.svg`, `/og.jpg`, `/abhishek-ganeshe-resume.pdf`) are intended to be publicly readable static files.
- **CI/CD authentication (separate from app auth):** `.github/workflows/deploy.yml` authenticates to AWS via `aws-actions/configure-aws-credentials@v4` using **long-lived IAM access keys** stored as GitHub repository secrets: `AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY`, plus `CLOUDFRONT_DISTRIBUTION_ID` (values never exposed or present in the repo).  
  `Source: .github/workflows/deploy.yml — Configure AWS Credentials, Invalidate CloudFront Cache`

---

## 13. Application Security

### Verified Security Controls (Client-Side App)

- **No DOM XSS sinks:** Static scan of all `src/` files and `index.html` confirmed **zero** uses of `dangerouslySetInnerHTML`, `innerHTML`, `outerHTML`, `document.write`, `eval`, or `new Function`. All dynamic copy is rendered through standard React JSX escaping.
- **No third-party scripts or trackers:** Fonts are self-hosted; icons are inline SVG; zero analytics or external `<script>` tags exist.
- **Safe external links:** Every `target="_blank"` anchor (`NavMenu.jsx`, `Hero.jsx`, `Work.jsx`, `CaseStudies.jsx`, `Contact.jsx`) sets `rel="noreferrer noopener"`.
- **Zero hardcoded secrets/credentials:** No API keys, tokens, passwords, or `.env` files exist in the repository. (Only GitHub secret *names* appear in `.github/workflows/deploy.yml`.)
- **No backend attack surface:** Zero server endpoints, SQL/NoSQL databases, file uploads, forms, or user-input parsing exist, eliminating SQLi, NoSQLi, SSRF, IDOR, CSRF, and upload-exploit surfaces from the app itself.
- **No client-side storage:** Zero `localStorage`, `sessionStorage`, or cookie reads/writes.

### Security Findings & Risk Classification

| Severity | Finding | Evidence / Location | Impact | Recommended Mitigation |
| --- | --- | --- | --- | --- |
| **High** *(Operational / CI/CD)* | Long-lived static AWS IAM credentials used in GitHub Actions without `permissions:` scoping or environment protection | `.github/workflows/deploy.yml` (L28–L33) | If credentials leak or a compromised dependency/workflow runs, attacker retains persistent IAM access until manual rotation. | Migrate to GitHub Actions OIDC (`permissions: id-token: write, contents: read`) with a least-privilege IAM role scoped strictly to `s3-server-work` and the specific CloudFront distribution ARN. |
| **Medium** *(Deployment Safety)* | Historical bucket-deletion incident (`s3://dakshifoundation --delete`) and lack of bucket-isolation / cache-control / approval guardrails | Git commit `31f0e8c`; `.github/workflows/deploy.yml` (L35–L37) | Commit `31f0e8c` explicitly documents: *"And A Blunder Made. Deleted AES Bucket Data Entirely"* from running `aws s3 sync dist/ s3://dakshifoundation --delete`. Currently `--delete` is removed, preventing accidental wipes, but bucket name `s3-server-work` is hardcoded and sounds shared/generic rather than portfolio-dedicated; stale assets also accumulate indefinitely. | Dedicate a versioned S3 bucket (with Object Lock or Versioning + MFA/lifecycle rules) specifically for this site, store bucket name in repo variable/environment, and add explicit `Cache-Control` headers. |
| **Medium** *(HTTP Security Headers)* | No security headers defined in repository (CSP, HSTS, `X-Content-Type-Options`, `X-Frame-Options` / `frame-ancestors`, `Referrer-Policy`, `Permissions-Policy`) | Entire repository (no CloudFront/IaC config present) | Cannot verify whether production responses protect against clickjacking, MIME sniffing, or injected scripts. Status at CloudFront edge is **unknown**. | Configure a CloudFront Response Headers Policy (HSTS, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`, and a strict static CSP allowing `'self'` + `'unsafe-inline'` only if needed for JSON-LD—note JSON-LD is non-executable data, so `script-src 'self'` works). |
| **Low** *(Supply Chain)* | GitHub Actions steps pinned to mutable major tags (`@v4`), not full commit SHAs; no `npm run lint` or dependency-audit gate in CI | `.github/workflows/deploy.yml` (L14, L17, L29) | Upstream tag hijacking or unlinted/broken changes could deploy directly on push to `main`. | Pin actions to immutable commit SHAs, add `concurrency:` group, run `npm run lint` before `npm run build`, and enable Dependabot/Renovate. |
| **Low** *(Working-Tree / Git Hygiene)* | Unstaged `.gitignore` edit removes `.vscode/*`, exposing `.vscode/settings.json` to accidental commit | `git diff .gitignore`; `.vscode/settings.json` | Risk of leaking local IDE paths, extension settings, or workspace-specific metadata in future commits. | Restore `.vscode/*` in `.gitignore` (note: do not modify during this read-only analysis). |
| **Low** *(Dev Server Exposure)* | `vite.config.js` binds dev server to all interfaces (`server: { host: true }`) | `vite.config.js` (L15–L18) | When running `npm run dev` on untrusted Wi-Fi/LANs, the dev server is reachable by other devices on the network. | Remove `host: true` or pass `--host` only via CLI when mobile LAN testing is intentionally needed. |
| **Informational** *(Public PII Exposure)* | Personal email (`abhishekganeshe33@gmail.com`) and phone number (`+91 9302082006`) published in plaintext HTML, JS bundle, JSON-LD, and PDF | `index.html` (L51–L52); `src/data/profile.js` (L17–L19); `public/abhishek-ganeshe-resume.pdf` | Subject to automated scraping, spam, and robocalls. Intentional per source data (`PLAN.md` §23 notes phone as a known risk). | Confirm owner preference; consider removing direct phone number from JSON-LD/HTML or obfuscating contact channels if spam becomes an issue. |
| **Informational** *(Repository Privacy)* | Unused personal photographs (`images/`, 11.50 MB) and planning/prompt docs (`PLAN.md`, `conversation_summary.md`, `data/`) committed to git | `images/`, `data/`, `PLAN.md`, `conversation_summary.md` | If the GitHub repo is public, unused personal selfies (e.g., `IMG_20260823_015931.jpg.jpeg`, `file_...c7d88207...png`), Enhancv PDF, and internal AI prompt logs are publicly accessible. | Verify repo visibility; consider removing unused personal photos and internal scratch files from git tracking if unintended for public viewing. |

---

## 14. External Integrations

### Runtime External Integrations

**None.** The application executes zero runtime API calls, webhooks, background workers, queues, or WebSocket connections.

- **Self-contained fonts & media:** No Google Fonts, CDN scripts, or external image hosts.
- **Availability behavior:** Once HTML/JS/CSS/assets are served from CloudFront/S3, the site continues rendering fully even if all linked external sites (`hrvista.co.in`, `compunic.co.in`, `mealex.in`, `rag.docmind.codewithrishi.fun`, GitHub, LinkedIn) are offline.

### Build / Deployment External Integrations

| Service | Purpose | Integration Location | Auth Mechanism | Protocol | Data Exchanged | Error / Retry / Timeout Handling | Env Vars / Secrets |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **GitHub Actions** | Runs CI/CD build & deploy on `push` to `main` | `.github/workflows/deploy.yml` | GitHub runner context | HTTPS | Repo checkout, npm packages, workflow logs | Default runner timeouts; no explicit `timeout-minutes` or `concurrency` | `GITHUB_TOKEN` (implicit default permissions) |
| **npm Registry** | Installs locked dependencies during `npm ci` | `.github/workflows/deploy.yml` (L23) | Public registry (no token) | HTTPS | `react`, `react-dom`, `vite`, `@vitejs/plugin-react`, `oxlint`, transitive deps | Default npm retry/timeout | None |
| **Amazon S3 (`s3-server-work`)** | Stores static `dist/` artifacts (`ap-south-1`) | `.github/workflows/deploy.yml` (L35–L37) | IAM keys (`aws-actions/configure-aws-credentials@v4`) | HTTPS (AWS CLI) | Compiled HTML/JS/CSS/fonts/WebP + `public/*` | Default AWS CLI behavior; no `--delete`, no custom retry/timeout, fails step on non-zero exit | `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY` |
| **Amazon CloudFront** | Invalidates CDN edge cache (`--paths "/*"`) | `.github/workflows/deploy.yml` (L39–L41) | Same IAM session | HTTPS (AWS CLI) | Invalidation request for `/*` | Fire-and-forget invalidation creation (does not wait for completion); fails step on non-zero exit | `CLOUDFRONT_DISTRIBUTION_ID` + AWS credentials |

### Internal Communication Mechanisms

- Pure React props and unidirectional data flow (`src/data/*` → sections → primitives/diagrams).
- DOM custom property `--scroll` written on `<html>` to communicate scroll fraction to CSS without React state updates.
- Browser `IntersectionObserver` API for section tracking, nav surface state, and one-shot reveal animations.
- Native browser hash-anchor navigation (`#top`, `#profile`, `#work`, `#case-studies`, `#engineering`, `#capabilities`, `#contact`) with CSS `scroll-behavior: smooth` and `scroll-margin-top: calc(var(--nav-h) + 8px)`.

---

## 15. Infrastructure and Deployment

### Verified Infrastructure Files

- **CI/CD pipeline:** `.github/workflows/deploy.yml` (41 lines).
- **Local dev launcher:** `.claude/launch.json` (starts `npm run dev -- --port 5173 --strictPort`).
- **Build configuration:** `vite.config.js` (26 lines).
- **Not present in repo (explicitly absent):** `Dockerfile`, `docker-compose.yml`, `nginx.conf`, Terraform/CDK/CloudFormation/SAM templates, monitoring/alerting configs, backup policies, SSL/TLS certs, DNS configs, health-check endpoints, `.env` / `.env.example`, `.nvmrc`, `engines` in `package.json`.

### Deployment Pipeline Diagram

```mermaid
flowchart TD
    PUSH["git push origin main"] --> TRIG["GitHub Actions: ubuntu-latest"]
    TRIG --> CO["actions/checkout@v4"]
    CO --> NODE["actions/setup-node@v4\nnode-version: '20' · cache: 'npm'"]
    NODE --> CI["npm ci"]
    CI --> BUILD["npm run build\n(vite build -> dist/)"]
    BUILD --> AUTH["aws-actions/configure-aws-credentials@v4\nregion: ap-south-1"]
    AUTH --> SYNC["aws s3 sync dist/ s3://s3-server-work\n(no --delete; no Cache-Control flags)"]
    SYNC --> INV["aws cloudfront create-invalidation\n--paths '/*'"]
    INV -. "historical change in 31f0e8c" .-> NOTE["Previously synced to:\ns3://dakshifoundation --delete\n(deleted bucket data!)"]
```

`Source: .github/workflows/deploy.yml; git log -p .github/workflows/deploy.yml`

### Operational Lifecycle (Verified vs. Unknown)

1. **How it starts locally:** `npm ci` (or `npm install`) followed by `npm run dev` (or via `.claude/launch.json` on port `5173`). Note: on this Windows host, PowerShell execution policy blocks `npm.ps1`; use `npm.cmd` or adjust policy. Also `vite.config.js` sets `server.host: true` (binds LAN interfaces).
2. **How it is built:** `npm run build` invokes `vite build`, emitting static files into `dist/` with `assetsInlineLimit: 0` (keeping fonts and images as discrete cacheable files).
3. **How it is deployed:** Pushing to `main` triggers `.github/workflows/deploy.yml` automatically. No manual approval gate, staging environment, or PR preview deployment exists in the workflow.
4. **How environment variables are supplied:** Zero runtime environment variables exist. Deployment secrets (`AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `CLOUDFRONT_DISTRIBUTION_ID`) come from GitHub Actions secrets.
5. **How services communicate:** CloudFront fronts S3 (inferred); exact origin protocol, OAC/OAI, and bucket permissions are **unknown**.
6. **How the application is restarted / rolled back:** Stateless static site — no process to restart. Rollback requires reverting a commit on `main` and pushing (or restoring prior S3 object versions if S3 Versioning is enabled — **unknown**).
7. **How failures are detected:** GitHub Actions marks the job failed if any step returns non-zero. **No runtime uptime checks, synthetic monitoring, or error alerting exist in this repository.**
8. **How logs are accessed:** CI/CD build/deploy logs are in GitHub Actions. CloudFront/S3 access logging configuration is **unknown**.

---

## 16. Core Business Workflows

### 16.1 Visitor Reading & Progressive Disclosure Workflow

- **Business purpose:** Allow a recruiter to grasp Abhishek's identity and production credibility within seconds while letting a technical interviewer inspect architecture decisions, reliability patterns, and security posture on demand.
- **Entry point:** `index.html` → `src/main.jsx` → `src/App.jsx`.
- **Execution flow:** Visitor lands on `Hero` → scrolls via native anchors (`Nav` / `Hero` CTAs) or mouse wheel → `useScrollProgressVar` updates `--scroll` CSS bar & `TraceSpine` → `useInView` triggers one-shot `.reveal` fade-ups → `useActiveSection` highlights current section in `Nav` and `TraceSpine` → visitor expands case-study `Tabs` (mouse or arrow/Home/End keys) and `LayerExplorer` accordion rows → visitor clicks résumé download (`/abhishek-ganeshe-resume.pdf`) or contact channel (`mailto:` / `tel:` / LinkedIn / GitHub).
- **Validations / Auth:** None required (public read-only page).
- **Error scenarios:** If `IntersectionObserver` is unavailable, `useInView` defaults to `true` (content stays visible), `useActiveSection` holds `ids[0]`, and `Nav` stays transparent (never stuck hidden). If JavaScript fails completely, `<div id="root"></div>` renders empty (no `<noscript>` fallback exists!).
- **Final outcome:** Visitor reviews experience/projects and downloads résumé or initiates contact externally.

```mermaid
flowchart TD
    LAND["Land on Hero (#top)\nName, statement, stack strip, HR Vista"] --> SCAN{"Visitor intent?"}
    SCAN -- "Recruiter quick scan" --> CV["Download résumé\n/abhishek-ganeshe-resume.pdf"]
    SCAN -- "Explore experience" --> WORK["Scroll to Work (#work)\nHR Vista + Compunic"]
    SCAN -- "Technical deep dive" --> CS["Case Studies (#case-studies)\nE-Commerce · MealEx · DocMind"]
    CS --> TABS["Interact with ARIA Tabs\nArchitecture / Decisions / Reliability / Infra"]
    SCAN -- "Engineering mindset" --> ENG["Engineering (#engineering)\nRequestPath + LayerExplorer + DefenseLayers"]
    WORK --> CAP["Capabilities (#capabilities)\n9 clusters + provenance"]
    TABS --> CAP
    ENG --> CAP
    CAP --> CONTACT["Contact (#contact)\nmailto: / tel: / LinkedIn / GitHub"]
```

### 16.2 Mobile Navigation Menu Workflow (`< 1024px`)

- **Entry point:** Hamburger button `.nav__toggle` inside `src/components/Nav.jsx`.
- **Execution flow:** Click toggles `open` → `NavMenu` loses `hidden` attribute and fills viewport below `var(--nav-h)` → `document.body.classList.add('is-locked')` disables background scrolling → focus moves to first `<a>` inside `NavMenu` → clicking any link or pressing `Escape` closes menu, removes `is-locked`, and returns focus to `.nav__toggle`. Crossing `(width >= 1024px)` auto-closes menu so scroll is never stuck locked.
- **Error/Edge case:** No Tab focus trap / `inert` attribute prevents keyboard users from tabbing out of `NavMenu` into obscured `<main>` links.

### 16.3 Offline Asset Generation Workflow (`scripts/build-assets.py`)

- **Business purpose:** Resize source portraits in `images/` to WebP derivatives and render `public/og.jpg`.
- **Current status:** **Out of sync** with current `src/assets/` (`Hero.jsx` uses `hero-bg-1672.webp`; `Portrait.jsx` uses `me-in-suit-2.webp`, neither produced by this script). Running `python scripts/build-assets.py` currently fails locally with `ModuleNotFoundError: No module named 'PIL'` and would generate unused `portrait-primary-*` / `portrait-suit-*` files if run on Windows with Pillow installed.

### 16.4 Automated Release Workflow (`.github/workflows/deploy.yml`)

- **Entry point:** Push to `main` on GitHub.
- **Execution flow:** Checkout → Node 20 setup → `npm ci` → `npm run build` → AWS creds (`ap-south-1`) → `aws s3 sync dist/ s3://s3-server-work` → `aws cloudfront create-invalidation --paths "/*"`.
- **Error scenarios:** Build failure halts before AWS steps. Note that `npm run lint` is **not** executed, so lint errors (even `react/rules-of-hooks`) would not block deployment.

---

## 17. Error Handling

There is **no global error handler, no React ErrorBoundary, no custom error classes, and no `<noscript>` fallback**.

- **Runtime JS errors:** Any uncaught render error unmounts the entire React tree to a blank `#08080a` screen (`src/main.jsx`, `src/App.jsx`). No `ErrorBoundary` component exists.
- **Feature-detection guards (implemented):**
  - `useActiveSection.js` (L12, L18): safely returns early if `IntersectionObserver` is undefined or no target DOM nodes exist.
  - `useInView.js` (L14, L18): defaults `inView` to `true` when `IntersectionObserver` is absent so content never stays at `opacity: 0`.
  - `Nav.jsx` (L21): guards sentinel observer when `IntersectionObserver` is absent.
  - `useScrollProgress.js` (L17, L32): prevents division by zero (`scrollable > 0 ? ... : 0`) and cancels pending `requestAnimationFrame` on unmount.
- **Defensive null returns:** `WorkDiagram` (`src/sections/Work.jsx:20`) and `CaseDiagram` (`src/sections/CaseStudies.jsx:23`) return `null` on unknown `diagram` keys — silent degradation rather than explicit warning.
- **Broken asset / PDF download handling:** No fallback image `onError` handler or missing-PDF check exists.

---

## 18. Logging and Monitoring

**None exists in this repository.**

- Zero `console.log`/`console.error` calls, zero structured logging libraries, zero correlation/request IDs, zero error-reporting SDKs (Sentry, Bugsnag, etc.), zero Real User Monitoring (Web Vitals / RUM), zero analytics, zero health-check/readiness/liveness endpoints, and zero audit trails.
- **Deliberate tradeoff (verified):** `Footer.jsx` and `PLAN.md` explicitly choose zero tracking and zero third-party scripts for privacy and performance.
- **Production observability gap:** If a JS bundle fails to load, CloudFront returns 4xx/5xx, `public/abhishek-ganeshe-resume.pdf` serves a broken file, or a mobile layout/rendering bug occurs in production, the repository provides no mechanism to detect or diagnose it (external AWS CloudWatch/CloudFront logging status is **unknown**).

---

## 19. Performance and Scalability

### Verified Strengths

- **Tiny runtime footprint:** Only `react` + `react-dom` in production dependencies; zero CSS/animation/icon libraries.
- **Zero-rerender scrolling:** `useScrollProgressVar` updates `--scroll` directly on `<html>` via one passive listener and one `rAF` per frame.
- **Font payload optimization:** Latin-subset self-hosted `.woff2` fonts total **74,468 bytes (72.7 KB)** with `font-display: swap` and `build.assetsInlineLimit: 0` so fonts cache independently of CSS.
- **Image optimization (partial):** `hero-bg-1672.webp` is 36,216 B (35.4 KB) with `fetchPriority="high"` and `decoding="sync"`; `me-in-suit-2.webp` is 24,584 B (24.0 KB) with `loading="lazy"` and `decoding="async"`.
- **One-shot reveal observers:** `useInView` calls `observer.unobserve(entry.target)` immediately after intersecting.
- **CDN-scalable architecture:** Completely stateless static assets served from S3/CloudFront scale horizontally with zero origin compute bottlenecks.
- **Reduced motion compliance:** Disables smooth scroll, transitions, and animations globally under `@media (prefers-reduced-motion: reduce)`.

### Verified Weaknesses & Bottlenecks

- **Missing responsive `srcSet` and intrinsic dimensions on `Portrait.jsx`:** `src/components/Portrait.jsx` passes `sizes={sizes}` without `srcSet` (making `sizes` a no-op) and omits `width="800" height="811"`, so browsers cannot reserve the aspect ratio before lazy decode — potential minor CLS inside `#profile`.  
  `Source: src/components/Portrait.jsx (L14–L24)`
- **Single hero resolution (no `srcSet`):** `Hero.jsx` serves the 1672×941 `hero-bg-1672.webp` (36.2 KB) to all screens including 320px phones (small byte cost, minor memory/decode overhead).  
  `Source: src/sections/Hero.jsx (L20–L28)`
- **No explicit S3 `Cache-Control` headers in CI/CD:** `.github/workflows/deploy.yml` runs `aws s3 sync dist/ s3://s3-server-work` with default metadata, missing `immutable, max-age=31536000` on hashed `/assets/*` and `no-cache` / short TTL on `index.html`, `/abhishek-ganeshe-resume.pdf`, and `/og.jpg`. Also CloudFront invalidates `/*` on every push instead of only non-hashed files.
- **Duplicate `IntersectionObserver`:** `Nav.jsx` and `TraceSpine.jsx` each call `useActiveSection(ids)`, observing the same 6 elements twice (negligible cost, avoidable duplication).
- **Large unimported assets in git (not in bundle):** `images/` (11.50 MB) and unused `src/assets/` files (2.02 MB) slow `git clone` and CI checkout (`actions/checkout@v4`).
- **Potential edge-case visibility bugs (code-geometry analysis, not browser-measured):**
  - `useInView` uses `threshold: 0.15` + `rootMargin: '0px 0px -10% 0px'`. On a short mobile viewport, if a tall `<article class="case">` exceeds ~6× the clipped viewport height, 15% might never fit simultaneously, potentially leaving the article at `opacity: 0`.
  - `useActiveSection` uses a narrow 5% band (`-45%` to `-50%` from top). On very tall monitors, if `#contact` + `<footer>` are shorter than half the viewport height, `#contact` may never light up when scrolled to the bottom.
- **No `preload` / `rel="preload"` for hero background or display variable font** (minor LCP tuning opportunity; note `<img fetchPriority="high">` already prioritizes hero image discovery once HTML/JS mounts — wait: because this is a CSR SPA, hero `<img>` is only discovered *after* React JS executes!).
- **Non-hashed résumé/OG updates:** Because `public/abhishek-ganeshe-resume.pdf` keeps a fixed URL, replacing it relies on CloudFront `/*` invalidation rather than versioned filenames.

---

## 20. Testing Strategy

**Zero automated tests exist in this repository.**

Verified facts:
- No `test` script in `package.json`.
- No unit, integration, API, E2E, visual-regression, or accessibility test frameworks (`vitest`, `jest`, `playwright`, `cypress`, `@testing-library/react`) installed.
- No test files (`*.test.*`, `*.spec.*`) anywhere in the repo.
- No formatter config (`.prettierrc`, `biome.json`), no TypeScript (`tsconfig.json`), no CSS linter (`stylelint`), no CI lint gate.
- Only static check configured: `npm run lint` (`oxlint`) with two rules: `react/rules-of-hooks: error` and `react/only-export-components: warn` (plus default `react` and `oxc` plugin rules).  
  `Source: .oxlintrc.json`

### Execution Status in This Analysis

- `npm run lint` and `npm run build` were **NOT executed** because `node_modules/` is absent and read-only rules forbid installing packages.
- Local toolchain observed: `Node v26.13.0`, `npm.cmd 11.20.0` (`npm.ps1` blocked by PowerShell execution policy), `Python 3.13.17` (without `Pillow`).
- `conversation_summary.md` §9 records an earlier manual verification pass (zero lint warnings, `vite build` 52 modules, overflow checks at 8 widths, keyboard tablist/menu/layer-explorer checks, contrast check, `--scroll` check), explicitly noting that `:focus` / `:focus-visible` could **not** be verified in that harness. **Important:** That record predates commit `31f0e8c`, commit `37ba26d`, the swap to `hero-bg-1672.webp` / `me-in-suit-2.webp`, `vite.config.js` edits, and the modified `public/abhishek-ganeshe-resume.pdf`.

### Critical Untested Workflows

1. `Tabs.jsx` keyboard navigation (wrapping Arrow keys, Home/End, ARIA attribute synchronization).
2. `LayerExplorer.jsx` expand/collapse (`aria-expanded`, `aria-controls`, `hidden` toggling).
3. `Nav.jsx` + `NavMenu.jsx` mobile open/close, Escape focus return, desktop resize unlock (`body.is-locked`), and keyboard focus containment.
4. `src/data/*.js` cross-reference integrity (`sections[].id` ↔ DOM IDs, `diagram` discriminators, `requestBranches[].at` bounds, unique React keys).
5. Production build smoke test + broken-link/asset check (incl. `public/abhishek-ganeshe-resume.pdf` HTTP 200 and content match).
6. Visual/overflow verification at 320px–1600px, especially after the uncommitted hero/portrait changes (not covered by `conversation_summary.md` §9).
7. Real-browser `:focus` / `:focus-visible` ring and `.skip-link` visibility checks.

---

## 21. Dependencies and Environment Configuration

### Production Dependencies (`package.json` & `package-lock.json`)

| Package | Manifest Range | Lockfile Version | Node Engines | Purpose |
| --- | --- | --- | --- | --- |
| `react` | `^19.2.8` | `19.2.8` | `>=0.10.0` | UI library |
| `react-dom` | `^19.2.8` | `19.2.8` | unspecified | Browser DOM renderer |

### Development Dependencies (`package.json` & `package-lock.json`)

| Package | Manifest Range | Lockfile Version | Node Engines | Purpose |
| --- | --- | --- | --- | --- |
| `@types/react` | `^19.2.18` | `19.2.18` | unspecified | React type definitions (unused without TS) |
| `@types/react-dom` | `^19.2.4` | `19.2.5` | unspecified | React DOM type definitions (unused without TS) |
| `@vitejs/plugin-react` | `^6.1.0` | `6.1.1` | `^20.19.0 \|\| >=22.12.0` | JSX transform & Fast Refresh |
| `oxlint` | `^1.79.0` | `1.80.0` | `^20.19.0 \|\| >=22.12.0` | Linter |
| `vite` | `^8.2.2` | `8.2.2` | `^20.19.0 \|\| >=22.12.0` | Build tool & dev server |
| `rolldown` *(transitive)* | — | `1.2.6` | `^20.19.0 \|\| >=22.12.0` | Vite 8 bundler engine |

### Scripts (`package.json`)

| Script | Command | Purpose |
| --- | --- | --- |
| `dev` | `vite` | Start HMR dev server (binds `0.0.0.0` due to `server.host: true`) |
| `build` | `vite build` | Production build to `dist/` (`assetsInlineLimit: 0`) |
| `lint` | `oxlint` | Run oxlint across workspace |
| `preview` | `vite preview` | Serve `dist/` locally for verification |

### Runtime & Configuration Notes

- **Missing Node version pin:** `package.json` lacks an `engines` field and no `.nvmrc` / `.node-version` exists. Yet Vite 8.2.2, Rolldown 1.2.6, `@vitejs/plugin-react` 6.1.1, and oxlint 1.80.0 all require `^20.19.0 || >=22.12.0`. CI pins `node-version: '20'` (relies on runner resolving latest `20.x`).
- **Lockfile metadata mismatch:** `package-lock.json` line 2 retains `"name": "temp_vite"` while `package.json` is `"abhishek-ganeshe-portfolio"`.

### Environment Variable Reference

Zero runtime/application environment variables (`import.meta.env.*` / `process.env.*`) exist in the source code. Only GitHub Actions secrets are referenced:

| Variable | Purpose | Required | Used By |
| --- | --- | --- | --- |
| `AWS_ACCESS_KEY_ID` | IAM access key ID for S3 sync and CloudFront invalidation (secret value not in repo) | Yes (CI/CD only) | `.github/workflows/deploy.yml` (L31) |
| `AWS_SECRET_ACCESS_KEY` | IAM secret access key paired with `AWS_ACCESS_KEY_ID` (secret value not in repo) | Yes (CI/CD only) | `.github/workflows/deploy.yml` (L32) |
| `CLOUDFRONT_DISTRIBUTION_ID` | Target CloudFront distribution ID for `/*` invalidation (secret value not in repo) | Yes (CI/CD only) | `.github/workflows/deploy.yml` (L41) |

*(Note: `aws-region: ap-south-1` and bucket `s3://s3-server-work` are hardcoded in `.github/workflows/deploy.yml`, not parameterized via env vars.)*

---

## 22. Technical Debt and Known Risks

### Critical Issues

*None in client-side runtime execution.* The highest-severity operational finding is under **Security / Operational** below (historical accidental S3 deletion + long-lived IAM keys).

### Security Issues

1. **Long-lived AWS IAM credentials & missing least-privilege workflow `permissions:`** — `.github/workflows/deploy.yml` (L28–L33). **Severity: High.** Migrate to OIDC (`id-token: write`) + scoped IAM role + immutable action commit SHAs.
2. **No repository-managed HTTP security headers (CSP, HSTS, X-Frame-Options, etc.)** — missing CloudFront policy config. **Severity: Medium.** Define and document a CloudFront Response Headers Policy.
3. **Unstaged `.gitignore` edit exposing `.vscode/settings.json`** — `git diff .gitignore`. **Severity: Low.** Restore `.vscode/*` line so local editor config isn't accidentally committed.
4. **`vite.config.js` `server: { host: true }`** — `vite.config.js` (L15–L18). **Severity: Low.** Exposes local dev server to LAN interfaces; prefer opt-in CLI `--host`.

### Operational Issues

5. **Historical S3 bucket wipe & unisolated bucket name without `--delete` or `Cache-Control`** — git commit `31f0e8c`; `.github/workflows/deploy.yml` (L35–L37). **Severity: Medium.** Commit `31f0e8c` deleted bucket `dakshifoundation` via `aws s3 sync --delete`. Removing `--delete` prevents catastrophic wipes, but leaves stale hashed bundles forever, mixes unknown bucket semantics (`s3-server-work`), and lacks `Cache-Control` headers, `concurrency:`, `timeout-minutes`, staging environment, and CI `npm run lint` gate.
6. **Zero observability / ErrorBoundary / `<noscript>` fallback** — `src/main.jsx`, `src/App.jsx`, `index.html`. **Severity: Low–Medium.** A JS load or runtime failure produces a blank dark screen with no diagnostic signal.
7. **Node version requirement unpinned in `package.json` / `.nvmrc`** — Vite 8 / oxlint / Rolldown require `^20.19.0 || >=22.12.0` while CI asks for `'20'`. **Severity: Low.** Add `"engines"` and pin Node `'22'` (or exact LTS) in CI.

### Maintainability & Data-Consistency Issues

8. **Factual drift between modified `public/abhishek-ganeshe-resume.pdf` and site source data (`src/data/`, `data/`, `index.html`)** — **Severity: Medium.** Verified diffs:

   | Field | `public/abhishek-ganeshe-resume.pdf` (working tree, 61,104 B) | `src/data/*.js` / `index.html` / `data/resume_...pdf` (committed, 167,976 B) |
   | --- | --- | --- |
   | **Compunic end date** | `Jun 2025 – Apr 2026` | `Jun 2025 — Mar 2026` (`src/data/experience.js:44`) |
   | **Portfolio domain** | `codewithrishi.fun` | Omitted; `index.html:21–23` claims *"no deployment domain is known yet"* |
   | **B.Tech major** | `Bachelor of Technology (B.Tech) in Computer Science` | `Bachelor of Technology` (no major, `src/data/profile.js:103`) |
   | **DocMind stack** | `Node.js \| Express.js \| Ollama \| nomic-embed-text \| Pinecone` | Matches `src/data/projects.js`, differs from `data/portfolio_data.md` (omits `Express.js`) |

   Visitors downloading the résumé see contradictory facts vs. the webpage. Confirm which date/major/domain are authoritative and reconcile `data/`, `src/data/`, and `index.html` (`og:url`, `canonical`, absolute `og:image`).

9. **Documentation & script drift (`PLAN.md`, `conversation_summary.md`, `README.md`, `scripts/build-assets.py`)** — **Severity: Medium.** All four files describe outdated asset filenames (`portrait-primary-*`), outdated config (`vite.config.js`), missing files (`useReducedMotion.js`), or unverified verification snapshots.
10. **Dead assets & duplicate binaries** — **Severity: Low.** `src/assets/` contains ~2.02 MB of unimported assets (`only-background.png`, `me-in-suit-2.png`, `portrait-suit-400.webp`, `portrait-suit-687.webp`), `images/` holds 11.50 MB of source/unused photos (two duplicated byte-for-byte in `src/assets/`).
11. **Dead code & unused CSS/exports** — **Severity: Low.**
    - `ArrowRight` unused in `src/components/icons.jsx` (header comment says "nine glyphs" for 11 exports).
    - `profile.metaDescription`, `profile.location`, `profile.currentRole`, `profile.currentCompany`, `profile.role` unused in JSX (`metaDescription` duplicated statically in `index.html`).
    - Unused CSS tokens in `tokens.css` (`--grid-gap`, `--plate`, `--r-3`, `--shadow-1`, `--shadow-2`, `--sp-11`, `--sp-12`, `--surface-3`) and unused classes (`.rule`, `.card`, `.card__title`, `.card__body`, `.term`, uncalled `.chip--accent`).
    - Stray `* new push` comment in `src/App.jsx:20`.
    - Minor naming inconsistency: `Hero.jsx:8` lists `'Express'` while other modules list `'Express.js'`.
    - `package-lock.json:2` retains `"name": "temp_vite"`.
12. **Fragile React keys & unvalidated cross-module links** — **Severity: Low.** `key={paragraph.slice(0, 32)}` and `key={entry.degree}` in `src/sections/Profile.jsx`, index-coupled `requestBranches[].at` in `src/data/engineering.js`, and silent `return null` fallbacks in `Work.jsx` / `CaseStudies.jsx`.
13. **Minor diagram semantic nuance** — **Severity: Informational.** `outboxDiagram.effects` (`src/data/projects.js:368–372`) depicts `Outbox worker` fanning out to `Razorpay` alongside `AWS SES` and `AWS S3`. Razorpay payment webhooks are typically *inbound* asynchronous events rather than purely outbound worker deliveries (though outbound payment/refund API calls exist). Worth clarifying in future copy edits.

### Performance & Accessibility Issues

14. **`Portrait.jsx` omits `srcSet`, `width`, and `height` while passing `sizes`** — `src/components/Portrait.jsx` (L14–L24). **Severity: Low.** `sizes` is ignored without `srcSet`; missing dimensions allow subtle CLS during lazy decode.
15. **No Tab focus trap / `inert` on `<main>` while mobile `NavMenu` is open** — `src/components/Nav.jsx`, `src/components/NavMenu.jsx`. **Severity: Low–Medium (a11y).** Keyboard users can tab past the open overlay into obscured page content.
16. **Duplicate `IntersectionObserver` instances** — `Nav.jsx` and `TraceSpine.jsx` both call `useActiveSection(ids)`. **Severity: Low.**
17. **Potential tall-element reveal / short-footer active-section edge cases** — `useInView` (`threshold: 0.15`) and `useActiveSection` (`-45% 0px -50% 0px`). **Severity: Low** (theoretical edge cases on extreme viewport aspect ratios; verify visually).
18. **CSR image discovery latency** — Because `index.html` has an empty `#root`, the hero image (`hero-bg-1672.webp`) is discovered only after JS parses and mounts. **Severity: Low.**

### Architectural Issues

*No circular dependencies or tangled module boundaries exist.* Coupling is minimal and clean. The only structural weakness is lack of shared schema validation between `src/data/*.js` and section/diagram lookup tables.

---

## 23. Architecture Limitations

1. **Client-Side Rendering (CSR) without pre-rendering/SSG:** Search crawlers or link preview bots that do not execute JavaScript see metadata and JSON-LD in `index.html`, **but an empty `<div id="root"></div>`** with no readable portfolio text. (`<noscript>` is absent.)
2. **Static-only content model:** Updating any text, employer, project, or résumé requires a code edit, commit, push to `main`, CI build, S3 sync, and CloudFront invalidation.
3. **No interactive backend capabilities:** Cannot process contact forms, track résumé downloads, store guestbook/analytics data, or fetch live GitHub/deployment status dynamically without introducing external APIs or serverless infrastructure.
4. **Hardcoded single-theme, English-only presentation:** Dark-only (`color-scheme: dark`), Latin-only font subsets (`fonts.css`), no i18n or theme switcher (intentional design decisions, not accidental bugs).
5. **Infrastructure-as-Code absent:** AWS S3 bucket settings, CloudFront distribution, DNS records, TLS certificate, and response headers are managed manually outside version control, making environments non-reproducible from the repo alone.

---

## 24. Future Development Guidelines

Follow the existing architecture rather than introducing frameworks, state stores, or CSS toolchains unless requirements genuinely outgrow static JSX:

- **Adding/editing content (copy, roles, projects, skills):** Edit only the relevant module under `src/data/`. Preserve existing object shapes, unique `id`/`num` keys, and the no-fabrication accuracy rule.
- **Adding a new page section:**
  1. Create `src/sections/<SectionName>.jsx` with `<section className="section" id="<id>" aria-labelledby="<id>-title">` and `<SectionHeader />`. (Alternate `section--raise` for surface contrast.)
  2. Add `{ id, num, label }` to `sections` in `src/data/profile.js` — `Nav`, `NavMenu`, `TraceSpine`, and `useActiveSection` update automatically.
  3. Update `.spine__nodes` `grid-template-rows: repeat(6, 1fr)` in `src/styles/nav.css` (currently hardcoded to `6`!) and `.spine__rail` `top/bottom: calc(100% / 12)` (`1 / (2N)`).
  4. Import and render `<SectionName />` inside `<main id="main">` in `src/App.jsx`, and add styles to `src/styles/sections.css`.
- **Adding a new diagram:** Build with semantic HTML/CSS Grid inside `src/components/diagrams/<Name>.jsx`, add data to the corresponding `src/data/*.js` module, style in `src/styles/diagrams.css` (verifying `320px`–`480px` reflow), and wire its discriminator key in `Work.jsx` or `CaseStudies.jsx`.
- **Adding icons:** Export a new `16×16` inline SVG helper in `src/components/icons.jsx` reusing `base` (with `aria-hidden="true"` and `focusable="false"`).
- **Updating images or fonts:** Place optimized WebP derivatives in `src/assets/` and ES-`import` them (Vite hashes & emits separate files via `assetsInlineLimit: 0`). Supply explicit `width`, `height`, and responsive `srcSet` when sizes differ. Update `scripts/build-assets.py` or replace it with a cross-platform script if automating optimization.
- **Updating the résumé PDF:** Replace **both** `data/` source record and `public/abhishek-ganeshe-resume.pdf` together, then verify `src/data/experience.js`, `src/data/profile.js`, `src/data/projects.js`, and `index.html` stay consistent.
- **Introducing APIs / backend / auth / database (if ever needed):** Do **not** embed credentials or database calls in this frontend. Stand up a separate backend service (or AWS API Gateway + Lambda / serverless API), keep CORS and CSP strict, validate inputs server-side, and never store secrets in `VITE_*` variables (which Vite embeds publicly into client JS).
- **Adding tests & CI checks:** Start with `npm run lint` in `.github/workflows/deploy.yml`, plus lightweight Vitest + React Testing Library tests for `Tabs`, `LayerExplorer`, `NavMenu`, and `src/data/*` cross-references, and optional Playwright visual/a11y smoke checks.
- **Deploying changes:** Verify `npm run lint` and `npm run build` locally, open a PR (recommended rather than direct push to `main`), ensure CI passes, and verify production assets & PDF after CloudFront invalidation. Never add `--delete` to `aws s3 sync` without confirming bucket exclusivity and enabling S3 Versioning.

---

## 25. Developer Onboarding Guide

### Prerequisites

- **Node.js:** `^20.19.0` or `>=22.12.0` (required by Vite 8.2.2, Rolldown 1.2.6, oxlint 1.80.0).
- **npm:** Bundled with Node (`11.20.0` observed locally). *On Windows PowerShell with restricted script execution, use `npm.cmd` instead of `npm`.*
- **Python 3 + Pillow** *(optional)*: Only needed if running `scripts/build-assets.py` (requires fixing hardcoded Windows font paths on Linux/macOS and reconciling stale output names).

### First-Time Setup

```powershell
# 1. Clone repository
git clone https://github.com/RishiGaneshe/Portfolio.git
cd Portfolio

# 2. Install locked dependencies (zero secrets or .env required)
npm ci

# 3. Verify lint and production build
npm run lint
npm run build

# 4. Run dev server (binds LAN interfaces because vite.config.js sets server.host: true)
npm run dev
# Or preview production dist/ locally:
npm run preview
```

### First Things to Read (In Order)

1. `package.json`, `vite.config.js`, `.oxlintrc.json` — toolchain & invariants.
2. `index.html` and `src/App.jsx` — page shell, SEO metadata, section order.
3. `src/data/*.js` — complete content model (note current drift vs. `public/abhishek-ganeshe-resume.pdf`).
4. `src/styles/tokens.css`, `src/styles/base.css`, `src/styles/diagrams.css` — design tokens, reduced-motion, and CSS-grid diagram mechanics.
5. `src/hooks/*.js` and `src/components/Nav.jsx` + `src/components/Tabs.jsx` — scroll/IO/accessibility behavior.
6. `.github/workflows/deploy.yml` and `git log -p .github/workflows/deploy.yml` — deployment flow & historical `s3://dakshifoundation` incident context.

*(Do **not** treat `README.md`, `PLAN.md`, or `conversation_summary.md` as authoritative over the actual code.)*

### Immediate Next Cleanup Tasks to Consider

1. Resolve factual discrepancies between `public/abhishek-ganeshe-resume.pdf` and `src/data/*` + `index.html`.
2. Restore `.vscode/*` in `.gitignore` before committing.
3. Delete unimported `src/assets/` files (saves ~2.02 MB) and unused `ArrowRight` icon / dead CSS tokens.
4. Add `width`, `height`, and `srcSet` (or remove unused `sizes`) in `src/components/Portrait.jsx`.
5. Add `npm run lint`, `concurrency:`, `permissions:`, OIDC IAM, SHA-pinned actions, and `Cache-Control` headers to `.github/workflows/deploy.yml`.

---

## 26. Important Source Code Reference

| File | Key Symbols / Responsibility | Lines |
| --- | --- | --- |
| `package.json` | Manifest, scripts (`dev`, `build`, `lint`, `preview`), React 19 + Vite 8 + oxlint | 23 |
| `vite.config.js` | `defineConfig`: React plugin, `css.postcss: {}`, `server.host: true`, `build.assetsInlineLimit: 0` | 26 |
| `.oxlintrc.json` | Linter config (`react`, `oxc`, `rules-of-hooks`, `only-export-components`) | 8 |
| `.github/workflows/deploy.yml` | CI/CD build, S3 sync (`s3-server-work`), CloudFront invalidation (`/*`) | 41 |
| `.claude/launch.json` | Dev server launcher (`5173`, `--strictPort`) | 11 |
| `index.html` | Document metadata, OG/Twitter tags, `schema.org/Person` JSON-LD, `#root` | 99 |
| `src/main.jsx` | React `createRoot` mount + `StrictMode` + `index.css` import | 10 |
| `src/App.jsx` | `App`: `useScrollProgressVar()`, skip link, chrome, 7 sections | 47 |
| `src/index.css` | Cascade-ordered imports for 8 stylesheets | 15 |
| `src/hooks/useScrollProgress.js` | `useScrollProgressVar`: passive scroll/resize → rAF → `--scroll` | 36 |
| `src/hooks/useActiveSection.js` | `useActiveSection`: `IntersectionObserver` viewport band active ID | 52 |
| `src/hooks/useInView.js` | `useInView`: one-shot reveal observer with safe fallback | 38 |
| `src/data/profile.js` | `profile`, `about`, `profileFacts`, `principles`, `education`, `sections` | 129 |
| `src/data/experience.js` | `experience`, `deployPath`, `dataAccess` | 88 |
| `src/data/projects.js` | `projects`, `outboxDiagram`, `lockDiagram`, `ragPipeline` | 421 |
| `src/data/engineering.js` | `requestPath`, `requestBranches`, `layers`, `reliability`, `defenseLayers` | 203 |
| `src/data/stack.js` | `clusters`, `integrations`, `focusNow` | 78 |
| `src/components/Nav.jsx` | `Nav`: sentinel observer, desktop links, mobile toggle, Escape/resize cleanup | 125 |
| `src/components/NavMenu.jsx` | `NavMenu`: fixed overlay drawer (sibling to `<header>`) | 67 |
| `src/components/TraceSpine.jsx` | `TraceSpine`: decorative left-gutter scroll rail | 37 |
| `src/components/Portrait.jsx` | `Portrait`: Profile portrait wrapper (imports `me-in-suit-2.webp`) | 26 |
| `src/components/Tabs.jsx` | `Tabs`, `DefList`: WAI-ARIA tabs pattern with roving tabindex & keyboard nav | 89 |
| `src/components/Reveal.jsx` | `Reveal`: CSS reveal wrapper using `useInView` | 21 |
| `src/components/SectionHeader.jsx` | `SectionHeader`: numbered section header primitive | 22 |
| `src/components/Chips.jsx` | `Chips`: tag list primitive | 15 |
| `src/components/Footer.jsx` | `Footer`: copyright, no-tracker note, back-to-top anchor | 26 |
| `src/components/icons.jsx` | 11 inline SVG icons (`ArrowRight` unused) | 129 |
| `src/components/diagrams/Flow.jsx` | `Flow`: reusable ordered-list flow diagram | 20 |
| `src/components/diagrams/DataAccess.jsx` | `DataAccess`: Compunic Redis vs. query path schematic | 46 |
| `src/components/diagrams/TransactionOutbox.jsx` | `TransactionOutbox`: E-Commerce atomic txn + outbox fan-out | 58 |
| `src/components/diagrams/ConcurrencyLock.jsx` | `ConcurrencyLock`: MealEx concurrent lock serialization | 61 |
| `src/components/diagrams/RequestPath.jsx` | `RequestPath`: 5-step request slice with indexed branches | 47 |
| `src/components/diagrams/LayerExplorer.jsx` | `LayerExplorer`: accessible 7-layer accordion | 49 |
| `src/components/diagrams/DefenseLayers.jsx` | `DefenseLayers`: stepped security defense stack | 32 |
| `src/sections/Hero.jsx` | `Hero`: full-bleed backdrop, title, CTAs, stack strip | 84 |
| `src/sections/Profile.jsx` | `Profile`: narrative, portrait, facts, education | 64 |
| `src/sections/Work.jsx` | `Work`: HR Vista & Compunic timeline + `WorkDiagram` | 73 |
| `src/sections/CaseStudies.jsx` | `CaseStudies`: 3 case studies + `CaseDiagram` + `Tabs` | 95 |
| `src/sections/Engineering.jsx` | `Engineering`: principles, request path, layers, failures, defense | 77 |
| `src/sections/Capabilities.jsx` | `Capabilities`: 9 clusters, integrations, `focusNow` | 50 |
| `src/sections/Contact.jsx` | `Contact`: CTA buttons + 4 contact channels | 76 |
| `src/styles/fonts.css` | Self-hosted `@font-face` declarations | 43 |
| `src/styles/tokens.css` | Palette, typography, spacing, radii, motion, layout tokens | 103 |
| `src/styles/base.css` | Resets, a11y helpers, containers, reveal, reduced-motion | 223 |
| `src/styles/ui.css` | Shared UI atom styles | 234 |
| `src/styles/nav.css` | Fixed nav, mobile drawer, trace spine, responsive rules | 422 |
| `src/styles/hero.css` | Hero stage, dual scrims, aspect-ratio breakpoints | 292 |
| `src/styles/sections.css` | Layout styles for sections 01–06 and footer | 626 |
| `src/styles/diagrams.css` | Tabs, deflist, flows, schematics, accordion, shield | 749 |
| `scripts/build-assets.py` | Offline PIL image/OG generator (stale) | 87 |

---

## 27. Final Project Understanding and Assessment

### Overall Assessment

This is a **disciplined, unusually clean, dependency-minimal static React portfolio**. The codebase reflects strong frontend engineering fundamentals despite representing a backend engineer:

- **Architectural clarity:** Strict acyclic module graph, zero runtime bloat (`react` + `react-dom` only), cleanly separated static data layer, and well-crafted CSS custom-property cascade with zero framework overhead.
- **Accessibility & polish:** Genuine WAI-ARIA tabs, accordion semantics, skip-link `:focus` fix, `backdrop-filter` containing-block bug avoided on `NavMenu`, global reduced-motion support, and graceful `IntersectionObserver` degradation.
- **Performance engineering:** Zero-rerender `--scroll` CSS custom property, self-hosted ~72.7 KB Latin webfonts, `assetsInlineLimit: 0`, and HTML/CSS-grid diagrams that reflow natively.

### Main Areas Requiring Ownership Attention

1. **Content accuracy drift (most urgent user-facing issue):** Reconcile the modified `public/abhishek-ganeshe-resume.pdf` (`Jun 2025 – Apr 2026`, `B.Tech in Computer Science`, `codewithrishi.fun`) against `src/data/experience.js`, `src/data/profile.js`, `data/`, and `index.html`.
2. **CI/CD hardening (highest operational/security priority):** Following the documented `s3://dakshifoundation` deletion incident (`31f0e8c`), replace long-lived IAM keys with OIDC, pin actions by SHA, add `permissions:`, `concurrency:`, `npm run lint`, `Cache-Control` headers, dedicated bucket versioning, and CloudFront security response headers (IaC-managed if possible).
3. **Repository hygiene & verification:** Restore `.vscode/*` in `.gitignore`, prune ~2 MB of unimported `src/assets/` and stale docs/scripts (`PLAN.md`, `conversation_summary.md`, `README.md`, `scripts/build-assets.py`), fix `Portrait.jsx` (`srcSet`, `width`, `height`), add a lightweight Tab focus trap to `NavMenu`, and run a fresh `npm ci && npm run lint && npm run build` + multi-viewport visual/focus pass on the current commit state.

No rewrite is warranted; the existing architecture is well-matched to its problem and easy for any engineer to take over, clean up, and maintain.
