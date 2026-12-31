# Make My Marriage — Project Progress

> **Purpose:** this file is the single source of truth for _what is built, what is not, and
> what to do next_. If you are a Claude session that has lost context, read this file first,
> then `AGENTS.md`, then the relevant doc in `docs/`. Do not assume anything is built unless
> it is ticked here.
>
> **Maintenance rule (mandatory):** update this file in the same change whenever a feature,
> page, API route, collection, integration, dependency or decision is added, changed or
> removed. See [How to keep this file up to date](#how-to-keep-this-file-up-to-date).

**Last updated:** 2026-12-30
**Current phase:** Phase 1 — Foundation (scaffold + homepage done; authentication is next)
**Next up:** login page → signup page → authentication backend (see [Next steps](#next-steps))

---

## 1. What this app is

A wedding management platform for Indian couples and their families. Couples create a
**wedding** (the tenant), invite family as **Admins / Managers**, and manage events, tasks,
guests, invitations and RSVPs, expenses, vendors, a public wedding website, and a private
photo gallery. **Guests never need an account** — they use secure token links.

Source-of-truth design docs (read the relevant one before building a feature):

| Doc                                                  | Covers                                                                                                      |
| ---------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| [`docs/PRD.md`](docs/PRD.md)                         | Product requirements, user roles, feature specs (§9), navigation (§10), UX principles, release phases (§16) |
| [`docs/SYSTEM_DESIGN.md`](docs/SYSTEM_DESIGN.md)     | Architecture, auth/session design, multi-tenancy, tokens, email jobs, storage, security, rate limiting      |
| [`docs/DATABASE_DESIGN.md`](docs/DATABASE_DESIGN.md) | Every MongoDB collection, fields, indexes, integrity rules                                                  |
| [`docs/API_DESIGN.md`](docs/API_DESIGN.md)           | Every REST endpoint, response/error envelopes, route tree (§105), endpoint inventory (§106), auth matrix    |

> The docs contain "implemented on <date>" notes from an earlier build. **This repo is
> greenfield** — treat those notes as design intent, not as existing code.

---

## 2. Quick orientation for a new session

**Stack:** Next.js (App Router, Route Handlers) · React · TypeScript (strict) · Tailwind CSS v4
· shadcn-style components on Radix · MongoDB Atlas via Mongoose · Zod · Pino · Vitest + Testing
Library · ESLint (flat) + Prettier · `lucide-react` icons. Planned: Cloudflare R2, Resend,
Google Places, Vercel (+ Vercel Cron). Architecture: **modular monolith**, REST under `/api`.

**Commands:** `npm run dev` (port 3000) · `npm test` · `npm run lint` · `npm run typecheck` ·
`npm run format:check` · `npm run build`. Node ≥ 24 (`.nvmrc`). No env var is required to run
dev/test/build (`.env.example` lists the optional ones).

**Before writing any Next.js code:** `AGENTS.md` says this Next.js version has breaking
changes. Read the matching guide in `node_modules/next/dist/docs/` first (e.g.
`app/getting-started/fonts.md`). Do not rely on memory of older Next.js APIs.

**Where things live**

```text
src/app/                    Routes. page.tsx = homepage. api/health/route.ts = only API route so far
src/components/ui/          Base components: button.tsx (primary/secondary/tertiary), badge.tsx
src/components/shared/      logo.tsx, section.tsx (Container, Section, SectionHeading)
src/components/home/        Homepage sections (header, hero, hero-preview, problem, features, family,
                            how-it-works, brand, final-cta, footer, mobile-nav)
src/lib/                    utils.ts (cn with Stitch type scale registered), api-client.ts
src/server/                 Server-only: config/env.ts (lazy Zod env), db/connection.ts (cached
                            Mongoose), http/ (ApiError, responses, route() wrapper), logger/ (Pino)
tests/setup.ts              Vitest setup (jest-dom). Component tests opt in with
                            `// @vitest-environment jsdom` and must call cleanup() in afterEach
docs/                       The four design documents
```

Domain modules (`src/modules/<domain>/`: model, Zod schemas, service, repository) **do not exist
yet** — create them per feature. Route handlers must stay thin: authenticate → authorise →
validate (Zod) → call service → return envelope. **Every private query must include
`weddingId`** (wedding is the tenant boundary).

**Design source:** Google Stitch project **"Make My Marriage Homepage"**, id
`8106335976921196766` (private). Screens: Homepage, Login, Wedding Dashboard (all 1280px
desktop). Fetch with the Stitch MCP tools (`list_screens`, `get_screen`, `download_file` on the
screen's `htmlCode.name`; screenshots come back empty). Stitch HTML is Tailwind with a custom
config — the same tokens now live in `src/app/globals.css`.

### Conventions and gotchas (learned the hard way)

- **Pixel fidelity to Stitch is a requirement.** Tokens in `globals.css` mirror the Stitch
  config: colors, radii (`rounded-base` = 8px = Stitch's default `rounded`; `md` 12, `lg` 16,
  `xl` 20), spacing (`gutter-*`, `section-*`, `page-margin`), and the full type scale
  (`text-display-lg`, `text-headline-*`, `text-title-*`, `text-body-*`, `text-label-*`,
  `text-mono-sm`).
- **`secondary` = wine `#7B3049`** (Stitch), not blush. Blush is `primary-container`/`soft-blush`.
- **`tailwind-merge` must know the custom text sizes** — registered in `src/lib/utils.ts`.
  Without it, `text-label-lg` is dropped next to a color class like `text-on-primary`. If you
  add a type-scale token, add it to that list too.
- **Fonts** via `next/font/google` in `layout.tsx`: Gelasio 600 (headings), Lato 400/700 (body;
  Google has no Lato 600, so Stitch's 600 renders as 700), Source Code Pro 500 (mono).
- **Icons:** `lucide-react` (Stitch used Material Symbols, so glyphs differ slightly).
- Homepage components are Server Components except `hero-preview.tsx` (tabs) and
  `mobile-nav.tsx` (menu).
- Auth/signup/login links currently point at routes that **do not exist yet** (`/login`,
  `/signup`) — they 404 until built.

---

## 3. Status legend

`[x]` done and verified · `[~]` partly done (note says what's missing) · `[ ]` not started ·
`[-]` intentionally out of scope for V1

---

## 4. Foundation (Phase 0 — scaffold)

- [x] Next.js App Router + TypeScript strict + Tailwind v4 project setup
- [x] ESLint (flat config), Prettier, `.nvmrc`, `.gitignore`, `.prettierignore`
- [x] Vitest + Testing Library + jest-dom setup (`tests/setup.ts`)
- [~] `mongodb-memory-server` is installed (devDependency) for DB tests — **not yet used**; no DB-backed tests exist
- [x] Lazy per-integration env validation with Zod (`src/server/config/env.ts`, `.env.example`)
- [x] Pino logger with sensitive-field redaction (`src/server/logger`)
- [x] HTTP foundations: `ApiError`, success/error envelopes, `route()` wrapper with request IDs
- [x] Cached Mongoose connection utility (`src/server/db/connection.ts`) — connects on first use; **no models yet**
- [x] `GET /api/health`
- [x] Browser API client (`src/lib/api-client.ts`) — has a known bug, see [Known issues](#9-known-issues--tech-debt)
- [x] Design tokens from Stitch in `globals.css` + fonts + `Button`/`Badge`/`cn` (see §2)
- [x] Git repository initialised (commits: "first commit", "made basic scaffold" — the latter includes the homepage)
- [ ] CI pipeline (lint + typecheck + test + build)
- [ ] Deployment (Vercel) and environments

Test status at last update: **19 tests passing** (env, responses, db connection, health route,
`cn`, homepage). Lint, typecheck, prettier and `next build` all clean.

---

## 5. Feature progress by release phase

Phases follow PRD §16. Within each feature: **UI** (page/components), **API** (route
handlers), **DB** (Mongoose model + indexes). A feature is `[x]` only when all three exist and
are tested, unless it has no backend.

### Public marketing

- [x] **Homepage** (`/`) — pixel-matched to Stitch: sticky header + mobile menu, hero with
      interactive Overview/Events/Tasks preview, problem cards, 8-tile features bento, family
      coordination, 4 steps, brand band, final CTA, footer. Tests: `src/app/page.test.tsx`.
      Placeholder data (Meera & Aarav etc.) is intentional.
  - [ ] Footer links (Contact, Privacy Policy, Terms of Service) are `#` anchors with no targets
  - [ ] Verified only at 1280px in a real browser; phone/tablet widths not visually checked
- [ ] Contact / Privacy Policy / Terms of Service pages

### Phase 1 — Foundation

- [ ] **Authentication** (PRD §9.1; System Design §§8–12; API §§11–16)
  - [ ] Login page `/login` (Stitch design exists: split layout, sign in / forgot password / reset-sent states)
  - [ ] Signup page `/signup` (no Stitch design yet)
  - [ ] Forgot / reset password pages
  - [ ] `users`, `sessions`, `password_reset_tokens` collections + indexes
  - [ ] Password hashing, server-side sessions, secure httpOnly cookie
  - [ ] `POST /api/auth/signup` · `login` · `logout` · `forgot-password` · `reset-password` · `GET /api/auth/me`
  - [ ] Auth/authorisation helpers (Admin vs Manager), rate limiting on auth routes
  - [ ] Password-reset email (needs Resend)
- [ ] **Wedding creation** (PRD §9.2; API §§17–19)
  - [ ] Create-wedding onboarding UI · `weddings` collection · slug generation · timezone/location
  - [ ] `POST/GET/PATCH /api/wedding`
- [ ] **Wedding members** (PRD §9.4; API §§21–28)
  - [ ] `wedding_memberships`, `wedding_member_invitations` collections
  - [ ] List / invite / revoke / accept / change role / remove; public invitation page
  - [ ] Safety rules (last-admin protection etc., System Design §20)
- [ ] **Dashboard shell** (PRD §9.3; API §20) — Stitch "Wedding Dashboard" design exists
  - [ ] Authenticated layout: sidebar (Dashboard, Events, Tasks, Guests ▸ List/Invitations/RSVP,
        Expenses/Vendors, Wedding Experience, Settings), top bar, role badge
  - [ ] Dashboard overview: countdown, stat cards, upcoming events, task focus, RSVP overview, expenses, vendors
  - [ ] `GET /api/dashboard`

### Phase 2 — Planning

- [ ] **Events** (PRD §9.5; API §§29–33) — `events` collection; list/create/get/update/archive; quick-add event types
- [ ] **Tasks** (PRD §9.6; API §§34–38) — `tasks` collection; assign to membership; status/priority; All/My/Completed views and filters

### Phase 3 — Guests

- [ ] **Guest management** (PRD §9.7; API §§39–43) — `guests` collection; list/create/update/delete; import guests (Stitch shows an "Import Guests" button)
- [ ] **Event-level invitations** (PRD §9.8) — which events each guest is invited to
- [ ] **Invitation links** (PRD §9.9; API §§44–45) — stable per-guest tokens (encrypted, retrievable)
- [ ] **Digital invitation + RSVP, no login** (PRD §§9.10–9.11; API §§50–52) — public invitation page, submit RSVP, RSVP summary
- [ ] **Email invitations** (PRD §9.12; API §§46–47) — Resend
- [ ] **RSVP reminders** (PRD §9.13; API §§48–49)
- [ ] **WhatsApp sharing** (PRD §9.14) — share-link action
- [ ] **Background email jobs** (System Design §§44–54; API §§85–87) — `email_jobs` collection, batch worker at `/api/internal/jobs/email`, Vercel Cron, retries, concurrency lock

### Phase 4 — Financial and vendors

- [ ] **Expense tracker** (PRD §9.15; API §§53–58) — `expenses`; money stored per DB design §50; summary
- [ ] **My Vendors** (PRD §9.16; API §§59–64) — `vendors`; categories; link to events; archive
- [ ] **Vendor discovery** (PRD §9.17; API §§65–66, 61) — Google Places search, add-discovered-vendor

### Phase 5 — Wedding experience

- [ ] **Public wedding website** (PRD §9.18; API §§67–69) — public page `/w/<slug>` (Stitch dashboard references `makemymarriage.com/w/<slug>`)
- [ ] **Website themes** (PRD §9.19) — Classic Indian, Minimal Elegant, Modern Celebration
- [ ] **YouTube livestream** (PRD §9.24; API §§70–72) — embed settings

### Phase 6 — Memories

- [ ] **Photo gallery** (PRD §9.20; API §§73–79) — `photos` collection; Cloudflare R2 direct uploads; signed reads
- [ ] **Albums** (PRD §9.21) · **Guest photo upload** (PRD §9.22; API §§80–82) · **Private sharing** via gallery token
- [ ] **Wedding QR code** (PRD §9.23; API §84)
- [ ] Cover image uploads (API §83)

### Phase 7 — Production readiness

- [ ] Settings page: wedding details, members, website, gallery, livestream (PRD §9.25)
- [ ] Error handling pass · security review (CSRF, CORS, object-level authz, public data minimisation)
- [ ] Rate limiting (API §99) · idempotency (API §102)
- [ ] Responsive/mobile pass · accessibility pass · performance
- [ ] Testing depth (integration tests with in-memory Mongo) · analytics (PRD §15, "not used in MVP")
- [ ] Deployment, monitoring

---

## 6. Pages and routes

| Route                                 | Status | Notes                                                                           |
| ------------------------------------- | ------ | ------------------------------------------------------------------------------- |
| `/`                                   | [x]    | Homepage                                                                        |
| `/login`, `/signup`                   | [ ]    | Linked from homepage; currently 404                                             |
| `/forgot-password`, `/reset-password` | [ ]    | Login Stitch design includes these states                                       |
| `/onboarding` (create wedding)        | [ ]    | Route name not decided                                                          |
| `/dashboard` and sub-pages            | [ ]    | events, tasks, guests, expenses, vendors, website, photos, livestream, settings |
| `/invite/<token>` (guest RSVP)        | [ ]    | Public, token-protected; route name not decided                                 |
| `/w/<slug>` (wedding website)         | [ ]    | Public                                                                          |
| `/gallery/<token>`                    | [ ]    | Public, token-protected                                                         |
| `/member-invitations/<token>`         | [ ]    | Accept wedding-member invite                                                    |

## 7. API endpoints

Implemented: **`GET /api/health`** only (`src/app/api/health/route.ts`).

Planned (≈100 endpoints; full list in `docs/API_DESIGN.md` §106 and route tree §105):
`auth/*`, `dashboard`, `wedding` (+`website`, `livestream`, `cover`), `members`
(+`invitations`), `member-invitations/:token/accept`, `events`, `tasks`, `guests`
(+`actions/send-invitations`, `rsvp-summary`, per-guest invitation/reminder), `expenses`
(+`summary`), `vendors` (+`from-place`), `vendor-discovery/search`, `gallery`
(+`settings`, `qr`), `photos` (+`upload-url`), `email-batches/:id`, `public/*`
(member-invitations, invitations + rsvp, weddings/:slug, galleries/:token), `internal/jobs/email`.

## 8. Database collections (none implemented yet)

`users` · `sessions` · `password_reset_tokens` · `weddings` · `wedding_memberships` ·
`wedding_member_invitations` · `events` · `tasks` · `guests` · `vendors` · `expenses` ·
`photos` · `email_jobs`.
(Website, gallery, livestream, invitation and RSVP data are embedded in existing documents — no
separate collections, by design.) Details: `docs/DATABASE_DESIGN.md`.

### External services

| Service           | Purpose                       | Status                                                         |
| ----------------- | ----------------------------- | -------------------------------------------------------------- |
| MongoDB Atlas     | Database                      | [~] connection utility only; no cluster/URI configured in repo |
| Cloudflare R2     | Photo storage                 | [ ] not set up                                                 |
| Resend            | Transactional + bulk email    | [ ] not set up                                                 |
| Google Places API | Vendor discovery              | [ ] not set up                                                 |
| Vercel (+ Cron)   | Hosting, email-job scheduling | [ ] not set up                                                 |
| YouTube Embed     | Livestream                    | [ ] not started                                                |

---

## 9. Known issues / tech debt

Found in code review on 2026-12-30; **homepage-related ones are fixed**, scaffold ones remain:

- [ ] **`src/lib/api-client.ts`: `request` returns the whole `{ data }` body** although its header says it unwraps the envelope (callers typed `get<Foo>()` get `{ data: Foo }`). Paginated `{ data, pagination }` needs separate handling. **Fix before the first real API call** (login page).
- [ ] `api-client.ts`: body uses `body === undefined` for stringify but truthiness for the `Content-Type` header — falsy bodies (`0`, `false`, `''`) are sent without a JSON header.
- [ ] `src/server/config/env.ts` / logger: logger reads env at import time, so `APP_URL=not-a-url` or `NODE_ENV=` makes any route importing the logger throw (including `/api/health`), contradicting "never throws on import". Preprocess empty `NODE_ENV`; make logger fall back to defaults.
- [ ] `src/server/http/route.ts`: logged `errorCode` is read from `error.code`, so a ZodError (response VALIDATION_ERROR) logs as INTERNAL_ERROR, and driver errors log their own codes. Derive from the mapped response.
- [ ] Homepage footer links and `/login` `/signup` targets don't exist yet (see §5, §6).
- [ ] Hero preview renders 4234px page vs Stitch's 4242px (8px difference, not investigated).
- [-] Fixed 2026-12-30: primary-button hover text vanished (`secondary` alias was blush); progress bar widths now exact; hero tabs keyboard/ARIA; mobile menu Escape/close behaviour.

---

## 10. Decisions log

| Date       | Decision                                                                                                     |
| ---------- | ------------------------------------------------------------------------------------------------------------ |
| 2026-12-30 | Stitch designs are the visual spec; match to the pixel via shared tokens in `globals.css`                    |
| 2026-12-30 | Icons: `lucide-react` (user: "anything"), not Material Symbols                                               |
| 2026-12-30 | Lato loaded at 400/700 only (no 600 on Google Fonts)                                                         |
| 2026-12-30 | `secondary` color = Stitch wine `#7B3049`; removed shadcn blush alias                                        |
| 2026-12-30 | Homepage built as Server Components; client code only for hero tabs and mobile menu                          |
| 2026-12-30 | Auth CTAs link to `/login` and `/signup` ahead of those pages existing                                       |
| Earlier    | Modular monolith on Next.js Route Handlers; MongoDB/Mongoose; custom session auth; R2; Resend; Vercel (docs) |

---

## 11. Next steps

1. Fix `api-client.ts` envelope unwrapping (blocks any real API use).
2. Build `/login` from the Stitch Login screen (forms, validation, loading/error states, forgot-password flow) — UI first.
3. Design + build `/signup` (no Stitch screen yet — generate one in Stitch or follow the login style).
4. Authentication backend: `users`/`sessions` models, password hashing, cookie sessions, `/api/auth/*`, `route()` auth/authz helpers.
5. Wedding creation + members, then the dashboard shell from the Stitch Dashboard screen.

---

## 12. Changelog

Newest first. One line per meaningful change; include dates.

- **2026-12-30** — Added `progress.md` and `CLAUDE.md` (upkeep rule). Homepage code-review fixes (secondary color, progress bars, tab ARIA/keyboard, mobile menu).
- **2026-12-30** — Built homepage at `/` from Stitch; added `Button` variants, `Badge`, `Logo`, `Section`; installed `lucide-react`; removed temporary setup page; `cn` now knows the Stitch type scale; 19 tests.
- **2026-12-30** — Ported Stitch design tokens (colors, radii, spacing, type scale, motion) and Gelasio/Lato/Source Code Pro to `globals.css` / `layout.tsx`.
- **Earlier** — Project scaffold: tooling, env/logging/http/db foundations, `/api/health`, design docs in `docs/`.

---

## How to keep this file up to date

1. **When you add a feature:** tick its boxes in §5, add routes to §6, endpoints to §7,
   collections to §8, services to the external-services table, and add a changelog line.
2. **When you delete or defer a feature:** don't silently remove it — mark `[-]` with a reason,
   or delete the line and add a changelog line saying so.
3. **When you find a bug or take a shortcut:** add it to §9. When you fix it, mark it fixed
   (with the date) and add a changelog line.
4. **When you make a non-obvious decision** (library, convention, trade-off): add a row to §10.
5. Update **Last updated**, **Current phase** and **Next steps** at the top/bottom every time.
6. Keep statements verifiable: only tick a box when the code exists and lint, typecheck and
   tests pass. Prefer file paths over prose so a future session can jump straight to the code.
