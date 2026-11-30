# New Tab

A personal file and web viewer with utility tools, privacy controls, and customizable colors.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

_Populate as you build — short repo map plus pointers to the source-of-truth file for DB schema, API contracts, theme files, etc._

## Architecture decisions

_Populate as you build — non-obvious choices a reader couldn't infer from the code (3-5 bullets)._

## Product

_Describe the high-level user-facing capabilities of this app once they exist._

## User preferences

- Improve the uploaded website incrementally; do not start from scratch.
- Preserve existing features wherever possible.
- Replace multiple named themes with freely customizable accent and background colors, including hex input.
- Keep the actual website in a single copyable HTML file with its CSS and JavaScript inline, preserving its functions.
- The website is for school and is aimed primarily at ChromeOS at all times. Newcomers see a clickable corner compatibility notice for 10 seconds; full details open on click or from Settings.
- Keep viewer pages loaded when switching tabs so users can copy and paste between sites without losing their place. Offer a configurable loaded-tab limit, including 2–5 tabs for lower-memory devices.
- Put long control descriptions behind a nearby “?” tooltip instead of taking up space inline.
- Make app keyboard shortcuts customizable. ChromeOS reserves Alt+1–9 for app launching, so leave tab-number shortcuts unset by default.
- Present the product as Study Desk, a workspace for educational work and legitimate multitasking only. State clearly that it does not override school, browser, or network restrictions.

## Gotchas

- Increase the `study-desk-offline-version` meta value whenever `workspace.html` changes; offline copies reject cached releases that are not newer than the file they opened.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
