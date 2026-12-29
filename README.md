# Vadde Uday Kumar — Data Analyst Portfolio

Interactive personal portfolio and printable ATS-friendly resume built for **Vadde Uday Kumar** (Data Analyst — SQL, Excel, Power BI, Python).

## Tech Stack

- **Next.js 16** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS 4** (`@tailwindcss/postcss`, CSS-first `@theme` tokens)
- **Framer Motion** (scroll reveals, `layoutId` pills, modal & tab transitions)
- **Lucide React** (UI icons, plus custom inline SVGs for GitHub/LinkedIn brands)
- **Vercel** (zero-config deployment)

## Local Development

> **Prerequisite:** Install [Node.js LTS](https://nodejs.org/) (v20+ recommended).

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio, and [http://localhost:3000/resume](http://localhost:3000/resume) for the print-ready resume PDF view.

## Verification Commands

```bash
npm run typecheck
npm run build
```

## Updating Links & Content

All resume details live in a single typed file:

- [`src/data/resume.ts`](./src/data/resume.ts)

To activate your certificate links and project links:
1. Paste each certificate URL into the `url` field under `certifications`.
2. Optionally add `githubUrl` and `demoUrl` fields to any item in `projects`.

## Deploy to Vercel

1. Push this folder to a GitHub repository (e.g. `github.com/uday22671/...`).
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Keep the default **Next.js** framework preset — Vercel automatically installs dependencies, runs `next build`, and publishes your live portfolio.
