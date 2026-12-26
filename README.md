# KidsNLearn

A mobile-first, browser-based learning adventure for young children (aged 4–8) with parent/guardian supervision.

> **Current status:** Phase 2 — Minimal Next.js App Router shell with Hindi (`hi`) and English (`en`) localization via `next-intl` and neutral placeholders. No 3D rendering, database, or user data collection is active yet.

## Project Documentation

- [PRD](docs/PRD.md) — Product Requirements Document
- [TRD](docs/TRD.md) — Technical Requirements Document
- [Antigravity Master Prompt](docs/ANTIGRAVITY_MASTER_PROMPT.md) — Phase-by-phase workflow rules

## Requirements

- Node.js 22+ (verified on `v22.19.0`)
- npm 10+ (on Windows PowerShell where execution policy blocks `npm`, use `npm.cmd`)

## Local Development

```powershell
# Install dependencies
npm.cmd install

# Start the development server
npm.cmd run dev
```

Open `http://localhost:3000`. It redirects to `/en` (English) or `/hi` (Hindi) using `next-intl` locale routing. You can also visit `/en/parent` and `/hi/parent`.

## Available Scripts

| Command | Purpose |
| --- | --- |
| `npm.cmd run dev` | Start Next.js development server |
| `npm.cmd run build` | Build production bundle |
| `npm.cmd run start` | Run production build locally |
| `npm.cmd run lint` | Run ESLint checks |
| `npm.cmd run typecheck` | Run TypeScript type checking (`tsc --noEmit`) |

## Structure

```text
docs/                         # Approved PRD, TRD, and workflow rules
messages/
  en.json                     # English UI strings
  hi.json                     # Hindi UI strings
src/
  proxy.ts                    # next-intl locale routing proxy (Next.js 16)
  app/
    globals.css               # Tailwind CSS v4 styles and tokens
    [locale]/
      layout.tsx              # Localized layout shell
      page.tsx                # Welcome, world placeholder, and activity placeholder
      parent/page.tsx         # Parent/guardian supervision & session info
  components/
    ui/                       # Header, footer, language switcher, exit boundary
    world/                    # Dedicated boundary for future client-only 3D scene
  i18n/
    routing.ts                # Supported locales (en, hi)
    request.ts                # Server message loader
    navigation.ts             # Locale-aware Link, useRouter, usePathname helpers
```

## Environment Variables

No environment variables are required for Phase 2. See `.env.example` for placeholders only. Never commit `.env.local` or secrets.
