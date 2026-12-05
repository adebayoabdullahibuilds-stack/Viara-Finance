Read first: docs/data-model.md (Goal, GoalContribution, RecurringRule), docs/api-spec.md (Goals, Recurring), docs/product-brief.md

PHASE 5: Savings goals and recurring transactions.
Tasks:
- Goal and GoalContribution models, endpoints, and a Goals page: progress ring, projected completion date from recent contribution pace, add contribution dialog, celebrate on completion.
- RecurringRule model and endpoints (frequency: weekly, monthly, custom interval; start, end, active). A Celery beat job generates due transactions idempotently and tags them source=recurring.
- In-app notification list for upcoming recurring items and goals nearing deadlines.
- Handle irregular income: allow a recurring rule with an estimated amount flagged as 'expected', which the user confirms when it arrives.
Tests: idempotent generation, month-end edge cases, timezone (Africa/Lagos) handling.
Done when: recurring entries appear on schedule exactly once and goals update from contributions.
