# Viara Finance Contrast Report

WCAG contrast ratios were calculated for actual token pairs using relative luminance.

| Pair | Ratio | Result |
|---|---:|---|
| Light foreground / light background | 17.78:1 | Pass |
| Light muted text / light background | 5.38:1 | Pass |
| Light primary / white | 5.67:1 | Pass |
| Light secondary / white | 5.67:1 | Pass |
| Navy text / lilac accent | 10.38:1 | Pass |
| Light success / white | 5.43:1 | Pass |
| Light danger / white | 5.25:1 | Pass |
| Light warning / white | 5.19:1 | Pass |
| Light info / white | 5.97:1 | Pass |
| Light UI border / surface | 3.32:1 | Pass |
| Light UI border / background | 3.19:1 | Pass |
| Dark foreground / dark surface | 15.66:1 | Pass |
| Dark muted text / dark background | 9.96:1 | Pass |
| Dark primary text / deep navy | 6.90:1 | Pass |
| Dark secondary text / deep navy | 6.57:1 | Pass |
| Dark lilac / deep navy | 10.38:1 | Pass |
| Dark success / deep navy | 9.97:1 | Pass |
| Dark danger / deep navy | 8.10:1 | Pass |
| Dark warning / deep navy | 11.70:1 | Pass |
| Dark info / deep navy | 7.74:1 | Pass |
| Dark UI border / dark surface | 3.89:1 | Pass |
| Dark UI border / raised surface | 3.44:1 | Pass |
| Light primary focus ring / surface | 5.67:1 | Pass |
| Dark lilac focus ring / deep navy | 10.38:1 | Pass |

The light theme uses `--border: #858CAA` and the dark theme uses `--border: #71789f` so boundaries meet 3:1 against their adjacent surfaces. Lilac is never used with white text.
