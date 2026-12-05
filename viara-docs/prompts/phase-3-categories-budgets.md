Read first: docs/data-model.md (Category, Budget, FxRate), docs/api-spec.md (Categories, Budgets), docs/design-system.md (budget colours)

PHASE 3: Categories and budgets.
Tasks:
- Custom categories (create, rename, archive, colour, icon). Prevent deleting categories in use; offer reassignment.
- Budget model (user, category, month, limit_minor, currency). Endpoints for listing by month, create, update, delete, plus a 'copy last month' action.
- Budget status calculation: spent, remaining, percent, with foreign-currency spending converted to base currency using the FxRate table (seeded mock rates behind an interface so a real provider can be swapped in).
- Frontend Budgets page: monthly selector, progress bars (amber at 80%, red at 100%), over-budget highlights, empty state that suggests starter budgets from the user's onboarding answers.
Tests: budget math including multi-currency, month boundaries, and permission isolation.
Done when: setting budgets and logging spend updates progress correctly across currencies.
