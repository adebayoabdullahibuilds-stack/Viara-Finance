Read first: docs/product-brief.md, docs/data-model.md (User, Profile), docs/api-spec.md (Auth, Profile), docs/design-system.md

PHASE 1: Authentication and onboarding.
Tasks (backend):
- Custom User model with email login. Profile model (first_name, age_band, country, employment_statuses array, income_range, pay_frequency, base_currency default NGN, onboarding_step, onboarding_completed_at, theme).
- Endpoints: register, login, logout, refresh, me, password-reset request/confirm. SimpleJWT with a short-lived access token and the refresh token in an httpOnly secure SameSite cookie. Rate limit auth endpoints.
- GET/PUT /onboarding persisting each step, resumable. Validate: employment_statuses is multi-select; only 'employed_full_time' and 'unemployed' are mutually exclusive.
Tasks (frontend):
- Login and Register pages with React Hook Form + Zod; auth context with silent refresh; protected routes; redirect incomplete users into onboarding.
- 4-step onboarding: (1) name, age band, country; (2) employment status multi-select; (3) base currency, income range, pay frequency; (4) first goal type and first account. Progress indicator, back/next, save per step.
- App shell: sidebar/bottom nav, avatar dropdown with initials, theme toggle, separate Settings and Profile routes (placeholders are fine).
Tests: auth flow, onboarding validation, refresh-cookie behaviour, a Playwright test completing onboarding.
Done when: a new user can register, finish onboarding, close the browser mid-way and resume, and land on an empty dashboard.
