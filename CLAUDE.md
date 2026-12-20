# Academy Portal E2E — rules for AI agents (governance)

Claude Code loads this file automatically into every session. It is the project's "constitution":
short, verifiable, no fluff. Detailed rules live in skills (`.claude/skills/*`) and are loaded on demand.

## Roles ("five-star kitchen")
- The human is the head chef and the final quality gate. The agent is the cook: it prepares, but never serves without a check.
- Nothing produced by an agent reaches main without human review (PR + `npm run gates`).

## Hard rules (violation = work is rejected)
1. **Authorship tag.** Every new file created by an agent in `tests/` or `src/` starts with the line `// Created By AI`.
   Every method/locator an agent adds to an existing file is marked with a `// Created By AI` comment above it.
   Only a human may remove the tag or append `| Reviewed-by:`.
2. **Do not touch the application.** `demo-app/` is the system under test. Never change it to make a test pass.
   Found a defect — report it (`create_incident` via the `requirements` MCP) and mark the test `test.fail()` with a link to the incident.
3. **No raw locators in tests.** Tests (`tests/**`, except `tests/api/**` and `tests/seed.spec.ts`) use
   only Page Object fields and methods from `src/pages`. Add new locators to the Page Object.
4. **Locators:** `getByRole` > `getByLabel` > `getByText` > `getByTestId` > css (css only with a "why" comment).
   XPath and `nth()` without a reason are forbidden.
5. **Forbidden:** `page.waitForTimeout`, `networkidle`, `force: true`, `test.only`, raising timeouts "to make it pass",
   changing expected values in assertions without a reference to a requirement.
6. **Test data** — only via the factories in `src/data/factories.ts`, unique per test.
7. **Import** `test`/`expect` from `@fixtures`, not from `@playwright/test` (except `tests/api/**`).

## Conventions
- `tests/login/*.spec.ts`, `tests/registration/*.test.ts`, `tests/books/*.test.ts`, `tests/api/*.api.test.ts`.
- The describe title contains the requirement ID: `'Add Book validation — RQ-795'`.
- Scenarios from the plan are marked in code: `// Scenario-001` above the test.
- Test plans go to `specs/<RQ-id>.plan.md`, analysis artifacts to `test-artifacts/`.

## Commands
- `npm test` — all tests (the app starts automatically) · `npm run test:v2` — against the v2 release
- `npm run gates` — typecheck + raw-selector check + AI-tag audit + tests (same as CI)
- `npm run reset:db` — reset the training requirements system

## External systems
- MCP `requirements` — requirements, test cases, runs, incidents. Writes (create_*/record_*) only when a human explicitly asks.
- MCP `playwright-test` — Planner/Generator/Healer (Playwright Test Agents).
