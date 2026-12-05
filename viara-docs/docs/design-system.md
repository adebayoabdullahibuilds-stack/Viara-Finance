# Design System

- **Feel:** warm, confident, youthful, never childish. Trustworthy enough for money.
- **Colour:** one strong brand colour (decide in Phase 0; deep green or indigo suits finance). Neutral greys. Semantic: income green, expense red/orange, warning amber. Define as Tailwind v4 theme tokens (CSS variables) with full dark mode.
- **Type:** one sans-serif family with tabular numerals for money.
- **Components (shadcn/ui):** Button, Input, Select, Dialog, Sheet, Tabs, Table, Toast, Progress, Calendar/Date picker, Command palette, Skeleton.
- **Money display:** one `formatAmount()` via CurrencyContext. Never format money inline. Supports NGN, USD, GBP, EUR, GHS, KES, ZAR.
- **Layout:** sidebar on desktop, bottom nav on mobile. Avatar dropdown with initials. Theme toggle. Settings and Profile are separate pages.
- **States:** every list and chart has loading, empty, and error states. Empty states teach the next action.
- **Accessibility:** WCAG AA contrast, keyboard navigable, visible focus, respects reduced motion.
- **Voice:** short, friendly, concrete. Example: "You spent ₦42,500 on transport this month, ₦7,500 over budget."
- **Budget colours:** amber at 80% of limit, red at 100%.
