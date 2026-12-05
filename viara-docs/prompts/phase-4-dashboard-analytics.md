Read first: docs/api-spec.md (Analytics, FX), docs/architecture.md (FX decision), docs/design-system.md

PHASE 4: Dashboard and analytics.
Tasks:
- Endpoints: /analytics/summary (total balance, income, expense, net for a range), /analytics/by-category, /analytics/trend (daily or monthly). All accept a date range and target currency.
- FxRate model plus a Celery beat job to refresh rates through a provider interface (mock provider by default). Show rate source and 'as of' time in the UI.
- Dashboard: summary cards, income vs expense chart, category donut, spending trend (Recharts), recent transactions, budget highlights. Date range presets (this month, last month, 3 months, custom).
- Settings page: base currency, display currency, category management, theme. Profile page: personal details.
- Performance: indexes for common queries; no N+1 queries (add a test that asserts query counts).
Done when: the dashboard is accurate for mixed-currency data and renders well on mobile widths.
