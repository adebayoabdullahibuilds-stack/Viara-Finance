# Viara Finance: Supporting Docs

Base document: the **Viara Finance Starter Pack** (full reference). These files are the same content split into small, repo-ready pieces so a coding agent can load only what a phase needs.

## Layout

```
CLAUDE.md                  Agent rules. Auto-read by Claude Code (rename to .cursor/rules/viara.mdc for Cursor)
docs/
  product-brief.md         Vision, audience, scope, user stories
  architecture.md          Stack, repo layout, key decisions, security
  data-model.md            Entities and fields
  api-spec.md              Endpoint outline and conventions
  design-system.md         Visual and UX rules
  ai-assistant-spec.md     Viara assistant: tools, guardrails, evals
  roadmap.md               Phases, exit criteria, conventions, definition of done
prompts/
  phase-0-foundation.md ... phase-7-hardening.md
  final-audit.md
```

## How to use

1. Copy this folder's contents into the repo root (`docs/`, `prompts/`, `CLAUDE.md`).
2. Per session: open the agent, paste one file from `prompts/`. `CLAUDE.md` is loaded automatically.
3. Each phase prompt lists which `docs/` files to read first.
4. Review the agent's end-of-session report before starting the next phase.

If a doc here conflicts with the Starter Pack, update both so they never drift.
