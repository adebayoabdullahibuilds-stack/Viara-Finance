# Data Model

All tables carry `id` (UUID), `created_at`, `updated_at`. User-owned tables carry `user_id`.

| Entity | Key fields |
|---|---|
| User | email (unique), password, is_active, email_verified_at |
| Profile | user, first_name, age_band, country, employment_statuses (array), income_range, pay_frequency, base_currency, onboarding_step, onboarding_completed_at, theme |
| Account | user, name, type (cash, bank, wallet), currency, opening_balance_minor, archived_at |
| Category | user (null for system), name, kind (income, expense), icon, color, parent |
| Transaction | user, account, category, kind (income, expense, transfer), amount_minor, currency, occurred_on, note, source (manual, import, recurring), import_hash, deleted_at |
| Budget | user, category, month, limit_minor, currency |
| Goal | user, name, target_minor, currency, target_date, status |
| GoalContribution | goal, amount_minor, contributed_on, transaction (optional) |
| RecurringRule | user, template fields, frequency, next_run_on, ends_on, active, is_expected (estimated amount to confirm) |
| FxRate | base, quote, rate, as_of, source |
| Insight | user, type, payload, generated_at, dismissed_at |
| AssistantConversation / AssistantMessage | user, role, content, tool_calls, tokens_in, tokens_out, feedback |
| AuditLog | user, action, object, ip, timestamp |

## Seed categories (Nigeria-aware)
**Expense:** Food and Groceries, Transport (rides, fuel, buses), Data and Airtime, Rent, Utilities and Power, School and Education, Family Support, Giving (church, mosque, charity), Health, Entertainment, Shopping, Savings, Business Expenses.
**Income:** Salary, Allowance, Freelance, Business, Gift, Other.

## Rules
- Amounts are `amount_minor` (integer) plus `currency` (ISO 4217). No floats.
- Employment statuses: multi-select. Only `employed_full_time` and `unemployed` are mutually exclusive.
- Transactions soft-delete via `deleted_at`. Budgets and analytics exclude soft-deleted rows.
- Index for common queries: (user, occurred_on), (user, category, occurred_on), (user, account).
- Crypto holdings (post-MVP) are a separate model, not stored as minor units.
