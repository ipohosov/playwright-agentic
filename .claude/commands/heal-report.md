---
description: Run tests and get a guarded diagnostic report (no auto-fixes)
argument-hint: [test file or grep]
---

Delegate to the `guarded-healer` subagent for: $ARGUMENTS (if empty — all tests).
When it returns, show its table verbatim, then ask me which recommendations to apply. Do not apply anything without my answer.
