# AiruxPH Portfolio

Personal IT portfolio of **Anecito Randy E. Calunod Jr.** (`AiruxPH`), rebuilt from scratch with **Astro**, **TypeScript**, and scoped CSS.

Live site: <https://airuxph.github.io>

## Features

- **Multi-page static architecture:** `/`, `/about`, `/projects`, `/projects/[slug]`, `/gallery`, `/contact`, and `/404`.
- **Typed Content Collections:** Project case studies in `src/content/projects/*.md` validated with Zod.
- **Dark & Light Themes:** Near-black cyan-accented default with a light mode toggle, system-preference detection, and zero-flash inline hydration.
- **Optimized Assets:** Images processed via `astro:assets`, self-hosted variable fonts (`Inter`, `JetBrains Mono`), and self-hosted SVG icons via `astro-icon`.
- **Accessible Interactive Controls:** Keyboard-navigable project category filter (`?category=` synced) and native `<dialog>` gallery lightbox with arrow keys, Escape, swipe, and focus restoration.
- **SEO Ready:** Canonical URLs, Open Graph / Twitter metadata, JSON-LD `Person` schema, `robots.txt`, and `sitemap-index.xml`.

## Local Development

Requires **Node.js 22+**.

```bash
npm install          # Install dependencies
npm run dev          # Start local dev server at http://localhost:4321
npm run check        # Run Astro & TypeScript type-checking
npm run build        # Type-check and build static site into dist/
npm run preview      # Preview the production build locally
npm run screenshots  # Capture 1280x800 previews for live project URLs
```

## Adding a Project

1. Create a new Markdown file in `src/content/projects/<slug>.md`:

```markdown
---
title: My Project
summary: One-line summary of the project.
category: Web # Web | Games | AI
stack: [TypeScript, Astro]
role: Solo Developer
live: https://example.com
source: https://github.com/AiruxPH/repo
cover: ../../assets/project-previews/my-project.png
featured: false
order: 8
status: live # live | in-progress | archived
---

## Problem
...
```

2. Optionally run the **Capture project previews** GitHub Action (`workflow_dispatch`) or `npm run screenshots` locally to generate `src/assets/project-previews/<slug>.png`.

## GitHub Pages Deployment

Deployment is handled by `.github/workflows/deploy.yml` on every push to `main`.

> **Important:** In your repository **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**.
