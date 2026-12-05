Read first: docs/architecture.md, docs/design-system.md, docs/roadmap.md

PHASE 0: Foundation.
Goal: a running monorepo with CI.
Tasks:
- Create viara-finance/ with web/ (Vite React TS, Tailwind v4, shadcn/ui, React Router v7) and api/ (Django + DRF + drf-spectacular).
- docker-compose with Postgres and Redis. Django reads config from environment variables; provide .env.example.
- Split settings (base, local, production). Add a /api/v1/health endpoint and expose OpenAPI at /api/schema.
- Web app shows a page that calls the health endpoint through a typed API client and displays the result.
- Configure ruff, pytest, eslint, prettier, Vitest, and pre-commit hooks.
- GitHub Actions: lint, test, and build for both web and api.
- README with setup steps, branching model, and commit conventions. Add docs/adr/0001-money-as-minor-units.md.
- Theme tokens in Tailwind v4 with light and dark modes and a placeholder brand colour.
Done when: docker-compose up works, CI is green, the health page loads, and the README lets a new developer run everything in under 10 minutes.
