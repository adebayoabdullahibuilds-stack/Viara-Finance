# Architecture

## Stack
| Layer | Choice |
|---|---|
| Frontend | React + TS, Vite, Tailwind v4, shadcn/ui, React Router v7, Recharts |
| Data fetching | TanStack Query + typed client generated from OpenAPI |
| Forms | React Hook Form + Zod |
| Backend | Django + DRF, drf-spectacular |
| Database | PostgreSQL |
| Jobs | Celery + Redis (recurring rules, FX refresh, reminders) |
| Auth | SimpleJWT: short-lived access token, refresh token in httpOnly secure cookie |
| AI | Anthropic API from backend only. Sonnet-class for chat, Haiku-class for categorization |
| Quality | ruff, pytest, eslint, prettier, Vitest, Playwright, GitHub Actions |

## Repo layout
```
viara-finance/
  web/        React app
  api/        Django project (apps: accounts, profiles, ledger, budgets, goals, assistant, core)
  docs/       Reference docs and ADRs
  prompts/    Phase prompts
  docker-compose.yml
  .github/workflows/
```

## Key decisions
1. **Money as integers.** Fiat as integer minor units (kobo, pence, cents) plus ISO currency. Never floats. Crypto needs more decimals, so it is deferred and modelled separately as holdings.
2. **FX.** FxRate table refreshed by a scheduled job. Transactions keep original amount and currency. Converted totals are computed at read time using the rate for the transaction date. Mock provider until a real one is chosen; show rate source and "as of" in the UI.
3. **User scoping.** Shared base queryset filters by authenticated user. Cover with permission tests.
4. **AI via tools.** Read-only, user-scoped functions returning small aggregates. No bulk ledgers or account identifiers sent to the model.
5. **Soft deletes** for transactions. Hard delete on account deletion.
6. **Idempotent imports** via per-row hash.

## Security and compliance
- Argon2 password hashing, auth rate limiting, CORS locked to known origins, CSP headers.
- Secrets in environment variables; secrets manager in production.
- Nigeria Data Protection Act 2023: lawful basis, consent, minimisation, export and deletion rights. Confirm obligations with a qualified lawyer before launch.
- Viara shows a disclaimer: educational insights, not licensed financial advice.

## Environments
Local (docker-compose), Staging (auto-deploy from `develop`), Production (manual promote from `main`).

## Environment variable names
`DJANGO_SECRET_KEY`, `DATABASE_URL`, `REDIS_URL`, `ALLOWED_ORIGINS`, `ANTHROPIC_API_KEY`, `FX_PROVIDER_KEY`, `SENTRY_DSN`
