# Roadmap and Conventions

| Phase | Goal | Exit criteria |
|---|---|---|
| 0 | Foundation | Monorepo, CI green, health check wired web to api |
| 1 | Auth and onboarding | Register, login, resumable 4-step onboarding persisted |
| 2 | Accounts and transactions | CRUD, filters, CSV import, money utilities tested |
| 3 | Categories and budgets | Seeded and custom categories, budget progress |
| 4 | Dashboard and analytics | Charts, multi-currency totals, theme, settings |
| 5 | Goals and recurring | Goals with contributions, scheduled recurring entries |
| 6 | Viara assistant | Grounded chat, categorization, guardrails, eval set |
| 7 | Hardening and launch | Security, accessibility, backups, monitoring, deploy |
| Audit | Independent review | Written audit report, issues triaged |

Post-MVP: bank linking via an aggregator (verify current Nigerian options and terms), crypto holdings, shared goals, local languages, native apps.

## Git
`main` (production), `develop` (integration), `feature/<phase>-<name>`, `fix/<name>`. PRs into `develop`, squash merge. Conventional Commits: `feat:`, `fix:`, `chore:`, `docs:`, `test:`.

## Definition of done
Tests written and passing; lint and types clean; OpenAPI updated; loading/empty/error states handled; no secrets or debug code; README or ADR updated if a decision changed.

## Testing targets
Backend: unit tests for money and FX logic; permission tests proving cross-user isolation. Frontend: component tests for forms; Playwright for onboarding and add-transaction flows.

## Risks
| Item | Resolution |
|---|---|
| Under-18 users | Legal advice; default 18+ for MVP if unsure |
| FX data source | Choose provider in Phase 4; show source in UI |
| No bank API at launch | Excellent quick add and CSV import |
| AI cost | Haiku-class for categorization, caching, rate limits, cost logging |
| AI trust | Tool-based answers only; evals before release |
| Solo bandwidth | Hold the MoSCoW line; Must before Should |
