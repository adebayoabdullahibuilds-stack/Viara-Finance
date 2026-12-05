Read first: everything in docs/ and CLAUDE.md

FINAL AUDIT (read-only; do not change code).
Review the entire Viara Finance repository against docs/ and the rules in CLAUDE.md. Produce a report with:
1. Requirement coverage table (Must/Should features: done, partial, missing).
2. Money-handling review (any float use, rounding, currency mix-ups).
3. Data isolation review (every queryset and endpoint checked for user scoping).
4. Security findings with severity.
5. AI safety review (grounding, injection, data sent to the model, cost controls).
6. Test coverage gaps.
7. UX gaps (loading, empty, error, accessibility).
8. Prioritised fix list with effort estimates.
Cite file paths and line numbers for every finding.
