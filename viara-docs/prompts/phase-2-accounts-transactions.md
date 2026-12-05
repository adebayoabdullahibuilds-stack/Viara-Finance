Read first: docs/data-model.md (Account, Category, Transaction, seed categories), docs/api-spec.md (Accounts, Categories, Transactions), docs/architecture.md (money, user scoping)

PHASE 2: Accounts and transactions.
Tasks:
- Models: Account, Category (system + user), Transaction with amount_minor, currency, occurred_on, kind, note, source, import_hash, deleted_at (soft delete). Seed system categories from docs/data-model.md.
- CRUD endpoints with cursor pagination and filters (date range, account, category, kind, text search). User-scoped base queryset.
- Money utilities on both sides: parse user input to minor units, formatAmount() via CurrencyContext supporting NGN, USD, GBP, EUR, GHS, KES, ZAR. Unit-test rounding and parsing edge cases.
- Frontend: Accounts page, Transactions page with table, filters, search, quick-add dialog (target: under 10 seconds), edit, delete with undo.
- CSV import: upload, column mapping, preview with validation errors, commit with duplicate detection via import_hash.
Tests: permission isolation, money utilities, import duplicates.
Done when: a user can add accounts, log, edit, filter and import transactions, with balances computed correctly.
