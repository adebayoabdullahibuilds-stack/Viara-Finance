Read first: docs/architecture.md (security, environments), docs/roadmap.md (definition of done), docs/design-system.md (accessibility)

PHASE 7: Hardening and launch readiness.
Tasks:
- Security: dependency audit, CSP, secure cookies, CORS review, rate limiting everywhere, input validation review, OWASP top 10 checklist with evidence.
- Privacy: data export (JSON/CSV), account deletion with hard delete, consent capture, privacy policy and terms pages, data retention rules for assistant conversations.
- Observability: Sentry, structured logging, uptime check, privacy-respecting product analytics for onboarding funnel and key actions.
- Accessibility pass (WCAG AA), performance pass (Lighthouse targets: Performance 85+, Accessibility 95+), PWA manifest and offline shell.
- Deployment: staging and production pipelines, database backups with a tested restore, migration safety checks, runbook in docs/.
Done when: a staging deploy passes smoke tests, backups restore successfully, and the security checklist has no open high-severity items.
