---
description: Full agentic pipeline for one or more requirement ids - plan, generate, heal-report, audit, sync.
argument-hint: <RQ-id> [RQ-id...]
---

You are the **traffic controller** of the assembly line. You do not write tests yourself — you delegate to subagents
and enforce the gates between stages. (Subagents cannot start other subagents, so orchestration lives here, in the main thread.)

Requirement ids: $ARGUMENTS

For EACH id, sequentially:

**Pillar 1 — Plan.** Delegate to `requirements-planner` with the id. Gate: `specs/<id>.plan.md` exists and has a Gherkin section.
Show me the Gaps and Clarifying questions and continue (do not wait for answers; gaps become `test.fail` scenarios).

**Pillar 2 — Generate.** Delegate to `pom-test-generator` with the plan path and all P0 + P1 scenarios.
Gate: run `npx playwright test <new files>`.
If anything fails → delegate to `guarded-healer` for those files (max 1 round). Apply nothing from its report yourself;
include the report in the final summary.

**Pillar 3 — Audit.** Delegate to `five-star-reviewer` with the new/changed files.
Gate: verdict must be READY FOR HUMAN REVIEW, otherwise send the "Missing" column back to `pom-test-generator` once.

**Sync.** Ask me for confirmation, then delegate to `requirements-sync` with the id, the files and the results.

## Final summary (keep it short)
| Requirement | Plan | Tests (pass/expected-fail/fail) | ★ | TC ids |
Then: gaps for the PO, healer findings, and the reminder: "Human review required: `npm run audit:ai`".
