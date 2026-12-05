# 0001: Store Money as Integer Minor Units

- Status: Accepted
- Date: 2026-12-05

## Context

Fiat values must remain exact for balances, budgets and mixed-currency totals. Binary floating-point values can introduce rounding errors.

## Decision

Store fiat amounts as integer minor units and an ISO currency code. Rendering and parsing go through one `formatAmount()` utility in the frontend and equivalent decimal-safe utilities in the backend.

## Consequences

- Monetary calculations avoid floating-point arithmetic.
- Currency and minor-unit rules are explicit and testable.
- Display and API payloads use the `{amount_minor, currency}` shape.
