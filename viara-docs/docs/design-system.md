# Design System

- **Feel:** warm, confident, youthful, never childish. Trustworthy enough for money.
- **Colour:** Blue/violet/lilac brand identity with deep navy surfaces and text. Primary: Royal Blue `#3B5BDB`; secondary: Violet `#6D4AE0`; accent: Lilac `#C9B8FF`; deep navy: `#0E1030`.
- **Tokens:** All colours live in `viara-finance/web/src/index.css` as Tailwind v4 `@theme` variables. Use semantic names only: `background`, `surface`, `surface-raised`, `border`, `foreground`, `muted-foreground`, `primary`, `primary-foreground`, `secondary`, `accent`, `ring`, `success`, `danger`, `warning`, `info`, `chart-1` through `chart-6`, and brand-gradient tokens. Map shadcn variables to these tokens.
- **Colour rules:** Never use raw hex, rgb/rgba, or Tailwind default colour classes outside the token file. Brand blue/violet/lilac may never represent income, expense, over-budget, or errors. Income/success is green; expense/danger is red-orange; warning is amber; info uses a separate blue.
- **Budget states:** brand colour below 80%, amber at 80%, red at 100%; always pair status with text or an icon.
- **Dark mode:** Deep navy surfaces, slightly desaturated brand colours, and lilac highlight. Never pure black.
- **Gradient:** Royal Blue to Violet only for hero moments, primary marketing CTAs, logo marks, and onboarding progress. Never on data, tables, or body surfaces.
- **Contrast:** WCAG AA is mandatory in both themes: 4.5:1 body text, 3:1 large text and UI boundaries. Lilac must use navy text, never white text. Focus rings must remain visible.
- **Type:** one sans-serif family with tabular numerals for money.
- **Components (shadcn/ui):** Button, Input, Select, Dialog, Sheet, Tabs, Table, Toast, Progress, Calendar/Date picker, Command palette, Skeleton.
- **Money display:** one `formatAmount()` via CurrencyContext. Never format money inline. Supports NGN, USD, GBP, EUR, GHS, KES, ZAR.
- **Layout:** sidebar on desktop, bottom nav on mobile. Avatar dropdown with initials. Theme toggle. Settings and Profile are separate pages.
- **States:** every list and chart has loading, empty, and error states. Empty states teach the next action.
- **Accessibility:** WCAG AA contrast, keyboard navigable, visible focus, respects reduced motion.
- **Voice:** short, friendly, concrete. Example: "You spent ₦42,500 on transport this month, ₦7,500 over budget."
- **Budget colours:** amber at 80% of limit, red at 100%.
