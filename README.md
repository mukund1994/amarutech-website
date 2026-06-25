# AmaruTech Website

Production-ready static website for AmaruTech, a boutique cybersecurity consultancy.

## Tech Stack

- Next.js 15 App Router
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React
- Static export for Cloudflare Pages

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Quality Checks

```bash
npm run typecheck
npm run lint
npm run build
```

## Cloudflare Pages Deployment

Use these build settings:

- Framework preset: `Next.js (Static HTML Export)` or `None`
- Build command: `npm run build`
- Build output directory: `out`
- Node version: `20`

The project uses `output: "export"` and unoptimized images, so it deploys as static assets without a backend, database, server-side rendering, API routes, or authentication.
