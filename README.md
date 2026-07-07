# Reconciliation Engine

A Next.js UI for uploading `ours`/`theirs` (and an optional `manual`) ledger
CSV files, setting matching tolerance overrides, and running a
reconciliation against a Fastify backend.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:4173](http://localhost:4173) — the dev server runs on
port `4173`, not the Next.js default.

## Configuration

The app calls the reconciliation backend directly from the browser, so it
needs to know where that backend lives:

```bash
# .env.local
NEXT_PUBLIC_RECONCILIATION_API_URL=http://localhost:3000
```

If unset, it falls back to `http://localhost:3000` and logs a console
warning — set this explicitly for any deployed environment. The backend must
allow CORS requests from this app's origin, since the browser talks to it
directly (see `lib/reconciliation.ts`).

Endpoints used:

- `POST {NEXT_PUBLIC_RECONCILIATION_API_URL}/reconciliations/` — submits a run
- `GET {NEXT_PUBLIC_RECONCILIATION_API_URL}/reconciliations/tolerance-defaults` — reads the server's configured default tolerances

## Project structure

- `components/reconciliation/` — app-specific components (form, result panel, etc.)
- `components/ui/` — reusable, domain-agnostic pieces (`copy-button`, `json-viewer`, `required-mark`), plus `components/ui/shadcn/` for shadcn-generated primitives (auto-generated — regenerate via `npx shadcn add <name>` rather than hand-editing)
- `lib/reconciliation.ts` — types and API calls for the reconciliation endpoints
- `lib/utils.ts` — small shared helpers (`cn`, `formatBytes`, truncation)

## Build

```bash
npm run build
npm run start
```
