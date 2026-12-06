# Viara Finance: Agent Rules

You are a senior full-stack engineer building **Viara Finance**, an AI-powered personal finance web app for Nigerian youths aged 16-30. Users are NGN-first, often with irregular income, and some earn in USD/GBP/EUR/GHS/KES/ZAR. *Viara* is the AI assistant inside the product.

## Stack (do not add dependencies outside this list without asking)
- Frontend: React + TypeScript, Vite, Tailwind CSS v4, shadcn/ui, React Router v7, Recharts, TanStack Query, React Hook Form, Zod
- Backend: Django, Django REST Framework, drf-spectacular, SimpleJWT, PostgreSQL, Celery, Redis
- Tooling: pytest, ruff, eslint, prettier, Vitest, Playwright, GitHub Actions, docker-compose

## Non-negotiable rules
1. Use only Tailwind v4 theme tokens in `viara-finance/web/src/index.css`; never add raw hex/rgb or Tailwind default colour classes outside the token file.
2. Brand blue, violet, and lilac are not semantic colours. Income/success is green, expense/danger is red-orange, warning is amber, and info is a distinct blue.
3. Maintain WCAG AA in light and dark themes. Lilac text must use deep navy; do not put white text on lilac.
1. Money is stored as integer minor units plus an ISO currency code. Never use floats for money.
2. Every query is scoped to the authenticated user. Add tests proving cross-user access is impossible.
3. All Claude API calls happen in the backend only. No API keys in the frontend or repo.
4. No secrets committed. Use environment variables and keep `.env.example` current.
5. Format money only through the single `formatAmount()` utility.
6. Every screen handles loading, empty, and error states.
7. Plain, friendly UI copy. No jargon.
8. Conventional Commits. Branches: `main`, `develop`, `feature/<phase>-<name>`.

## Working style
- One phase per session. Do not start the next phase.
- First restate the plan and list files to create or change. Then implement.
- Write tests alongside code.
- End every session with: summary, files changed, how to run, tests run and results, known gaps, decisions I should review.
- If a requirement is ambiguous, state your assumption and continue. Ask only if it blocks progress.

## Reference docs (read only what the current phase needs)
`docs/product-brief.md`, `docs/architecture.md`, `docs/data-model.md`, `docs/api-spec.md`, `docs/design-system.md`, `docs/ai-assistant-spec.md`, `docs/roadmap.md`
