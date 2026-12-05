Read first: docs/ai-assistant-spec.md (all), docs/api-spec.md (Assistant), docs/architecture.md (AI via tools, security)

PHASE 6: Viara AI assistant.
Tasks:
- Backend assistant app using the Anthropic Python SDK. Model names come from settings (a Sonnet-class model for chat, a Haiku-class model for categorization). Never call the API from the frontend.
- Tool calling with READ-ONLY, user-scoped tools: spending_by_category(range), totals(range), budget_status(month), list_transactions(filters, limit), goal_progress(). Tool results are small aggregates; never send bulk ledgers, emails, or account identifiers to the model.
- System prompt per docs/ai-assistant-spec.md: uses only figures returned by tools; states when data is missing; educational, not licensed advice; short answers; amounts in the user's currency.
- Chat endpoint with SSE streaming, conversation persistence, thumbs up/down feedback, per-user rate limits, token and cost logging.
- Categorization: batch endpoint that suggests categories for uncategorized or imported transactions with confidence; the user confirms before saving.
- Frontend: chat page with streaming, suggested questions, feedback buttons, and a visible disclaimer. Add an 'Ask Viara about this' shortcut on the dashboard.
- Eval set: at least 30 question/expected-figure pairs run against seeded data, plus prompt-injection tests (transaction notes containing instructions must be ignored).
Done when: evals pass at or above 90% on numeric correctness, injection tests pass, and failures degrade gracefully when the API is unavailable.
