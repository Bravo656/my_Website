# Ignacio Serrano — Engineering & Architecture Portfolio

Personal portfolio website for **Ignacio Serrano** — Enterprise Data Engineer, Microsoft 365 / Power Platform Architect, and Applied AI Systems Builder.

Built with **Astro 5**, **TypeScript (strict)**, **Tailwind CSS v4**, and **MDX**, designed for zero-ops static deployment on **Cloudflare Pages** or **Vercel**.

## Architecture Highlights

- **Content-Driven Case Studies:** Typed Astro Content Collections (`src/content.config.ts`) power six architectural MDX case studies (`src/content/projects/`) with custom inline SVG architecture diagrams (`src/components/diagrams/ArchitectureDiagram.astro`).
- **Warm Editorial Monograph UI (Light Mode):** Warm parchment surfaces (`#faf8f3` / `#ffffff`), editorial serif display typography paired with clean sans/mono copy, muted olive and gold accents, and restrained hairline navigation.
- **Print-Optimized Executive Resume:** `/resume` renders a clean executive resume with `@media print` pagination for single-click PDF export, and automatically surfaces a download button if a sanitized `public/resume.pdf` is provided.
- **Feature-Flagged Expansion:**
  - `PUBLIC_ENABLE_CONSULTING` (defaults to `false`) controls whether `/consulting` is built and whether consulting options appear in navigation and `/contact`.
  - `/notes` automatically reveals in navigation as soon as at least one non-draft (`draft: false`) MDX post exists in `src/content/notes/`.
- **CI Build & PII Verification:** `.github/workflows/ci.yml` runs `astro check`, builds static assets, and verifies no private source files or personal email strings exist in tracked code or `dist/`.

## Local Development

```bash
npm install
cp .env.example .env
npm run dev
```

### Verification Commands

```bash
npx astro check
npm run build
npm run preview
```

## Configuration & Deployment (Cloudflare Pages / Vercel)

Connect `Bravo656/my_Website` to **Cloudflare Pages** or **Vercel**:

- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Environment variables:**
  - `PUBLIC_SITE_URL` — Canonical site URL (e.g., `https://ignacioserrano.dev`).
  - `PUBLIC_WEB3FORMS_ACCESS_KEY` — Free Web3Forms key to enable `/contact` submissions without exposing a personal email address.
  - `PUBLIC_ENABLE_CONSULTING` — Set to `false` (default) for a strictly recruiter-focused launch, or `true` to expose `/consulting`.
