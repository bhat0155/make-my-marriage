# Project instructions

## Keep `progress.md` current (mandatory)

`progress.md` is the project's status file: what is built, what is not, known issues, decisions
and next steps. A fresh session reads it to recover context, so it must never go stale.

- **Read it first** at the start of any session, before planning or editing.
- **Update it in the same change** whenever you add, change, defer or delete a feature, page,
  API route, collection, integration, dependency or notable decision. Tick/untick checklist
  items, update the route/endpoint/collection tables, known issues, decisions log, **Last
  updated**, **Current phase**, **Next steps**, and add a dated changelog line.
- Only tick a box when the code exists and lint, typecheck and tests pass.
- Follow the "How to keep this file up to date" section at the bottom of `progress.md`.

See `AGENTS.md` for the Next.js version warning (read `node_modules/next/dist/docs/` before
writing Next.js code).
