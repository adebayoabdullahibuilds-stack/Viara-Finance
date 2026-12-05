# API Outline (v1)

JSON, prefix `/api/v1`. OpenAPI at `/api/schema`.

| Area | Endpoints |
|---|---|
| Auth | `POST /auth/register`, `/auth/login`, `/auth/logout`, `/auth/refresh`, `/auth/password-reset`; `GET /auth/me` |
| Profile / onboarding | `GET/PATCH /profile`; `GET/PUT /onboarding` (step payloads, resumable) |
| Accounts | `GET/POST /accounts`; `GET/PATCH/DELETE /accounts/{id}` |
| Categories | `GET/POST /categories`; `PATCH/DELETE /categories/{id}` |
| Transactions | `GET/POST /transactions` (filters: date range, account, category, kind, search; cursor pagination); `GET/PATCH/DELETE /transactions/{id}`; `POST /transactions/import/preview`; `POST /transactions/import/commit` |
| Budgets | `GET/POST /budgets?month=`; `PATCH/DELETE /budgets/{id}`; copy-last-month action |
| Goals | `GET/POST /goals`; `PATCH/DELETE /goals/{id}`; `POST /goals/{id}/contributions` |
| Recurring | `GET/POST /recurring`; `PATCH/DELETE /recurring/{id}` |
| Analytics | `GET /analytics/summary`, `/analytics/by-category`, `/analytics/trend` (date range + `currency`) |
| FX | `GET /fx/rates` |
| Assistant | `POST /assistant/chat` (SSE); `GET /assistant/conversations`; `POST /assistant/feedback`; `POST /assistant/categorize` |
| Account data | `POST /me/export`; `DELETE /me` |
| Health | `GET /health` |

## Conventions
- Amounts always `{ "amount_minor": 125000, "currency": "NGN" }`.
- ISO 8601 dates. Cursor pagination. Consistent error envelope: `{ "error": { "code", "message", "fields" } }`.
- All endpoints require auth except register, login, refresh, password-reset, health.
- Auth endpoints are rate limited. Responses never include other users' data.
