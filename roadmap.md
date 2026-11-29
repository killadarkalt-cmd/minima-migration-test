# MINIMA production-readiness pass

- [x] Inspect source, schema, migration, environment references, routes, auth, planner flow, legal pages and tests.
- [ ] Correct migration-test/demo and legal-policy contradictions without changing approved brand or catalogue.
- [ ] Replace existing owner-only RLS policy expressions idempotently to resolve linter performance warnings; add no tables.
- [ ] Fix verified planner, session-navigation, mobile and accessibility issues; add focused tests.
- [ ] Exercise auth, planner CRUD/sync, persistence, sign-out, Arabic RTL, mobile and offline behavior in a real browser where possible.
- [ ] Run Prettier, ESLint, TypeScript, Vitest and production build; inspect actionable warnings.
- [ ] Commit changes and report remaining owner/legal/payment blockers. Do not deploy or publish.

## Still blocked by owner input

- PLUS/PRO/MAX feature descriptions remain unavailable and must stay coming soon.
- Legal identity, registration/tax details, support hours, effective policy dates and local legal review remain owner-supplied items.
