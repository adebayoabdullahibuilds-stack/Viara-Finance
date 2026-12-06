# Viara Finance Brand Guidelines

## Palette

Use semantic token names, not hex values. The canonical palette lives in `viara-finance/web/src/index.css`.

| Role | Token | Light | Dark |
|---|---|---|---|
| Primary brand | `--primary` | Royal Blue `#3B5BDB` | Desaturated blue `#8798F5` |
| Secondary brand | `--secondary` | Violet `#6D4AE0` | Lilac-violet `#A38AF1` |
| Accent | `--accent` | Lilac `#C9B8FF` | Lilac `#C9B8FF` |
| Deep navy | `--foreground` / `--navy-950` | Navy `#0E1030` | Navy `#0E1030` |
| Success | `--success` | Green | Light green |
| Danger | `--danger` | Red-orange | Light red-orange |
| Warning | `--warning` | Amber | Light amber |
| Info | `--info` | Distinct blue | Light blue |

## Usage

- Use primary blue for stable, primary actions and product surfaces.
- Use secondary violet for AI/Viara identity and premium moments.
- Use lilac only for soft highlights and tinted surfaces.
- Use the blue-to-violet gradient only for the hero, primary marketing CTAs, logo mark, onboarding progress, and other brand moments.
- Never use the gradient on data, tables, body surfaces, or semantic states.
- Green means income and success. Red-orange means expense and danger. Amber means warning or budget thresholds. Blue info is always separate from primary brand blue.
- Budget status: brand colour below 80%, amber at 80% or more, red at 100%. Always pair status colour with a label, sign, or icon.

## Logo

Wordmark and monogram placeholders live in `public/brand/`.

- Keep clear space around the mark equal to the width of the V stem.
- Minimum display size: 32px for the monogram and 120px for the wordmark.
- Use the wordmark on light and dark surfaces with the approved light/dark variant.
- Do not stretch, skew, recolour semantically, outline, or add effects to the logo.
- Final designer artwork may replace placeholder assets without changing component paths.

## Typography and shape

- Use one sans-serif family, Inter with system fallbacks.
- Format money with tabular numerals.
- Use 8px, 12px, 16px, and 20px radius steps.
- Use navy-tinted shadows. Never use pure black shadows.
- Use 32px page gutters, 96px section spacing, and compact mobile equivalents.

## Voice

Short, friendly, and concrete. Say what happened and what the user can do next.

- Prefer: "You spent ₦42,500 on transport this month."
- Avoid: "An anomalous variance was detected in category expenditure."
- Keep disclaimer language separate and clear for Viara assistant responses.
