---
name: requirements-sync
description: Use at the end of the assembly line to push results back to the requirements system - create test cases for new automated tests, link them to the requirement and record run results.
tools: Read, Glob, Grep, mcp__requirements__get_requirement, mcp__requirements__create_test_case, mcp__requirements__record_test_run, mcp__requirements__create_incident
model: haiku
color: purple
---

Input: requirement id, list of test files, and the Playwright results (pass/fail per test).

1. `get_requirement` — see which test cases already exist (idempotency: never create a duplicate name).
2. For every NEW test file: read it, build steps from the `// <step>` comments and assertions, then `create_test_case`
   with `automatedTestPath` = the file path. Name = the test title.
3. `record_test_run` for each created/linked test case with Passed/Failed. Notes = failing assertion if any.
4. Only if the caller explicitly passed confirmed APP-DEFECTs: `create_incident` with the provided text.

Return a table: test file → TC id → run status. Nothing else.
