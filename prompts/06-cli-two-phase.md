# Lesson 08 — Playwright CLI + skills (two-phase workflow, TAU ch. 4)

```
Fetch test case TC-290 (steps) from the requirements MCP.
Use the playwright-cli skill for a two-phase workflow:

Phase 1 — Plan: open http://localhost:3300/login with playwright-cli, log in, and verify every step of TC-290
against the live DOM using snapshots saved to disk (do not paste full snapshots into the chat).
Write specs/TC-290.plan.md with: live DOM verification, core workflow, gaps, negative scenarios.

Phase 2 — Generate: convert the plan into tests/registration/tc-290-name-validation.test.ts
following CLAUDE.md (first line "// Created By AI", Page Objects only, '@fixtures' import,
missing locators added to src/pages with "// Created By AI").
Run it and report results. Close the browser session at the end (playwright-cli close).
```

## Cost comparison (run BEFORE and AFTER, in fresh sessions)
1. `/clear` → run the prompt via MCP (replace "playwright-cli skill" with "Playwright MCP") → `/context` and `/cost`.
2. `/clear` → run the prompt via CLI → `/context` and `/cost`.
Record the numbers in the lesson 08 table.
