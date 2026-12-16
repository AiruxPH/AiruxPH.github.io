# Changelog

All notable changes to this project are documented here with timestamps, reasons for change, and root causes for fixes.

## [2.3.0] — Published FreshKeep Paper, Publications Section & ORCID (`remake/astro`)

### 2026-12-16T21:10:00+08:00 — Published Research Paper Integration & ORCID
- **Change:** Created `src/data/publications.ts` with the published IJETRM FreshKeep paper metadata (Vol. 10, Issue 12, Dec 2026, Article 11, pp. 125–137, DOI `10.5281/zenodo.25202454`, external article/PDF/issue links—no local PDF stored); added ORCID (`0009-0003-7811-0429`) to `src/data/socials.ts`; added `paperUrl` to `src/content.config.ts`; updated `src/content/projects/freshkeep.md` with the real stack (`Flutter`, `Dart`, `SQLite`, `Drift`, `ML Kit`), GitHub link, 55 physical checks, ISO/IEC 25010 (`n = 31`, `4.58 / 5.00`) evaluation, and published paper links; updated `ProjectCard.astro`, `ProjectLinks.astro`, `ProjectMeta.astro`, and `src/pages/projects/[slug].astro`; added `src/components/about/PublicationCard.astro` and `#publications` to `src/pages/about.astro`; added `pubs` / `papers` to the Home interactive terminal.
- **Reason:** Replace the "Paper forthcoming" placeholder with the published IJETRM paper details, external links, evaluation findings, and ORCID profile across `/projects/freshkeep`, `/about`, `/contact`, SEO JSON-LD, and the Home terminal.

---

## [2.2.0] — Terminal Boot Splash Opening Animation (`remake/astro`)

### 2026-12-16T20:58:00+08:00 — Session-Scoped Opening Boot Animation
- **Change:** Added `src/components/layout/IntroScript.astro`, `src/components/layout/IntroSplash.astro`, and modular client helpers under `src/lib/client/intro/` (`introConstants.ts`, `dismissIntroSplash.ts`, `playIntroSplash.ts`, `initIntroSplash.ts`); wired both into `src/layouts/BaseLayout.astro`; added the `intro` command to `src/lib/client/terminal/runTerminalCommand.ts` and `initTerminal.ts`.
- **Reason:** Give first-time session visitors a fast (~1.3s), skippable `>_ AiruxPH` terminal boot sequence with an upward curtain reveal while respecting `prefers-reduced-motion` and allowing replay via the Home terminal.

---

## [2.1.0] — On-Site Certificates, Interactivity & FreshKeep (`remake/astro`)

### 2026-12-04T22:22:00+08:00 — On-Site Cisco CCNA Certificate Viewer (`/about`)
- **Change:** Added both Cisco CCNA PDFs to `public/certificates/` and high-resolution PNG renders to `src/assets/certifications/`; updated `src/data/certifications.ts` and `src/components/about/CertCard.astro`; created `src/components/about/CertModal.astro` and `src/lib/client/certs/` (`certModalTypes.ts`, `openCertModal.ts`, `toggleCertZoom.ts`, `initCertModal.ts`).
- **Reason:** Allow visitors to inspect both CCNA certificates (**Introduction to Networks** and **Switching, Routing, and Wireless Essentials**) directly on-site with zoom and PDF download instead of leaving for Credly.

### 2026-12-04T22:24:00+08:00 — FreshKeep Project & `Mobile` Category
- **Change:** Added `'Mobile'` to `src/content.config.ts` and `src/lib/projects/getCategoryIcon.ts`, plus optional `website` and `publication` schema fields; created `src/content/projects/freshkeep.md` (featured, Flutter/Dart/Firebase, website + web app demo + forthcoming paper badge); unfeatured `flutter-pickleball-game.md` to keep 3 featured projects on Home; updated `ProjectCard.astro`, `ProjectLinks.astro`, `ProjectMeta.astro`, and `src/pages/projects/[slug].astro`.
- **Reason:** Showcase the new FreshKeep mobile project, its Firebase testing demo, and its forthcoming research paper.

### 2026-12-04T22:27:00+08:00 — Interactive Home Terminal Widget
- **Change:** Removed the static `$ whoami` badge from `src/components/home/Hero.astro`; created `src/components/home/InteractiveTerminal.astro` and `src/lib/client/terminal/` (`terminalTypes.ts`, `autocompleteCommand.ts`, `runTerminalCommand.ts`, `initTerminal.ts`); wired it into `src/pages/index.astro`.
- **Reason:** Give visitors an interactive CLI experience on the Home page with clickable command chips, Tab autocomplete, command history, live theme switching, and route navigation.

### 2026-12-04T22:30:00+08:00 — Astro View Transitions & Micro-Interactions
- **Change:** Enabled `<ClientRouter />` in `src/layouts/BaseLayout.astro`, updated `ThemeScript.astro` with `astro:after-swap` handling, created `src/lib/client/effects/` (`initCardGlow.ts`, `initScrollReveal.ts`), added spotlight/tilt and reveal CSS in `src/styles/global.css`, and updated all existing client scripts (`initThemeToggle`, `initMobileNav`, `initProjectFilter`, `initLightbox`, `initCopyButtons`) for `astro:page-load` safety.
- **Reason:** Provide smooth page transitions, tactile card hover spotlight/tilt, and scroll-reveal animations while preventing theme flicker or duplicate event listeners.
- **Cause & Fix (CSS selector):** Used `html.js-reveal [data-reveal]` instead of `:global(html.js-reveal)` in `src/styles/global.css` because `:global()` is only valid inside Astro component `<style>` blocks, not standalone stylesheets.

---

## [2.0.0] — Astro + TypeScript Rewrite (`remake/astro`)

### 2026-12-04T21:24:00+08:00 — Tooling, Assets & Content Layer
- **Change:** Initialized Astro 7 + strict TypeScript project (`package.json`, `astro.config.mjs`, `tsconfig.json`, `.gitignore`), moved all portfolio images into `src/assets/`, created `src/content.config.ts` (Zod-validated `projects` collection), 7 project case-study Markdown files (`src/content/projects/*.md`), and typed data files (`src/data/site.ts`, `skills.ts`, `certifications.ts`, `socials.ts`, `hobbies.ts`, `gallery.ts`).
- **Reason:** Replace the unbundled vanilla JS Web Components and 10 layered CSS patch files with a maintainable, type-safe static site architecture.

### 2026-12-04T21:26:30+08:00 — Modular Library Helpers (One Method Per File)
- **Change:** Created single-responsibility helper modules under `src/lib/projects/`, `src/lib/seo/`, `src/lib/utils/`, and `src/lib/client/` (`theme/`, `nav/`, `projects/`, `lightbox/`, `clipboard/`).
- **Reason:** Keep each method in its own standalone file for clarity and maintainability.

### 2026-12-04T21:29:00+08:00 — Design Tokens, Base Layout & Pages
- **Change:** Added `src/styles/tokens.css`, `src/styles/global.css`, `src/layouts/BaseLayout.astro`, layout/UI/section components, and routes `/`, `/about`, `/projects`, `/projects/[slug]`, `/gallery`, `/contact`, and `/404`.
- **Reason:** Deliver a multi-page portfolio with a unified dark/light theme system, accessible `<dialog>` gallery lightbox, and case-study project pages.

### 2026-12-04T21:35:00+08:00 — Public Assets, Workflows & Documentation
- **Change:** Added `public/favicon.svg`, `public/robots.txt`, generated `public/og-default.png`, added `.github/workflows/deploy.yml`, rewrote `.github/workflows/project-previews.yml` and `scripts/capture-project-previews.mjs` (with `scripts/lib/readProjectTargets.mjs` and `scripts/lib/captureScreenshot.mjs`), and updated `README.md`.
- **Reason:** Automate GitHub Pages deployment via `withastro/action@v3`, preserve manual project screenshot capture reading directly from project frontmatter, and document local/CI usage.

---

## Legacy History (Pre-Rewrite, from `changelog.txt`)

- **Phase 1:** SPA Conversion completed.
- **Phase 2:** Professional Refinement (Glassmorphism, Typography, Hash Routing) completed.
- **Phase 3:** Web Components Re-Architecture (Option 3) completed.
- **Phase 4:** Data Population from `My_details.md` and CCNA Certification component added.
