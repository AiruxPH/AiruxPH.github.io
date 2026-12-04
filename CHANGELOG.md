# Changelog

All notable changes to this project are documented here with timestamps, reasons for change, and root causes for fixes.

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
