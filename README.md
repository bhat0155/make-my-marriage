# Make My Marriage

A wedding management platform for Indian couples and their families. Couples create a
wedding, invite family members to help manage it, and handle events, tasks, guests,
invitations and RSVPs, expenses, vendors, a public wedding website, and private photo
galleries. Guests never need an account — they use secure links.

> **Status: project foundation only.** The app currently shows a setup-verification page
> and a health endpoint. No product features are built yet. See [Project status](#project-status).

## Documentation

The design documents in [`docs/`](docs) are the source of truth:
[PRD](docs/PRD.md) · [System Design](docs/SYSTEM_DESIGN.md) ·
[Database Design](docs/DATABASE_DESIGN.md) (includes the entity relationships) ·
[API Design](docs/API_DESIGN.md).

> The docs contain "implemented on <date>" notes from an earlier build. This repository is
> greenfield; treat those notes as design intent, not as existing code.

## Tech stack

| Area       | Choice                                                                   |
| ---------- | ------------------------------------------------------------------------ |
| App        | Next.js (App Router, Route Handlers), React, TypeScript (strict)         |
| Styling    | Tailwind CSS v4, shadcn-style components on Radix primitives             |
| Database   | MongoDB Atlas via Mongoose (connection utility only for now)             |
| Validation | Zod (requests and environment); Mongoose validation as the second layer  |
| Logging    | Pino with sensitive-field redaction                                      |
| Testing    | Vitest, Testing Library, mongodb-memory-server (replica set, no Docker)  |
| Quality    | ESLint (flat config), Prettier                                           |
| Planned    | Cloudflare R2, Resend, Google Places, Vercel (added with their features) |

Architecture: a single Next.js **modular monolith** — one `package.json`, REST APIs under
`/api`, thin route handlers, business logic in domain services (added per feature).

## Prerequisites

- Node.js 24 LTS (`nvm use` reads `.nvmrc`) and npm.

## Getting started

```bash
npm install
cp .env.example .env.local   # optional — nothing is required to start
npm run dev
```

Open <http://localhost:3000> for the setup page and <http://localhost:3000/api/health>
for the health check.

## Environment variables

See [`.env.example`](.env.example). **No variable is required to run `npm run dev`,
`npm test` or `npm run build`.** Each integration (MongoDB, secrets, R2, Resend, Google
Places) is validated only when it is first used, with an error naming the missing variables.
Keep development, test and production credentials separate and never commit `.env*` files.

## Scripts

| Script                            | Purpose                          |
| --------------------------------- | -------------------------------- |
| `npm run dev`                     | Start the dev server (port 3000) |
| `npm run build` / `npm start`     | Production build / serve it      |
| `npm run lint`                    | ESLint                           |
| `npm run typecheck`               | TypeScript, no emit              |
| `npm run format` / `format:check` | Prettier write / check           |
| `npm test` / `npm run test:watch` | Vitest once / watch              |

The first `npm test` run downloads a MongoDB binary for mongodb-memory-server.

## Project structure

```text
src/
  app/                 Next.js routes: pages, layouts, and api/ route handlers
  components/ui/       Base UI components (shadcn-style)
  components/shared/   Cross-feature components
  lib/                 Browser-safe helpers (cn, API client)
  server/              Server-only code — never import from UI
    config/            Lazy, per-integration environment validation (Zod)
    db/                Cached Mongoose connection (connects on first use)
    http/              ApiError, response envelopes, route() wrapper
    logger/            Pino logger with redaction
tests/                 Test setup
docs/                  Product and technical design documents
```

Domain modules (`src/modules/<domain>/`) are created when each feature is built. A route
handler should only authenticate/authorise, validate with Zod, call a service, and return
an envelope — business rules live in services, and every private query includes `weddingId`.

## Project status

Done: tooling, design tokens, setup page, `/api/health`, error/response/logging foundations,
DB connection utility, test setup.
Not started: authentication, weddings, members, events, tasks, guests, invitations/RSVP,
expenses, vendors, wedding website, gallery/QR, livestream, email and background jobs.
