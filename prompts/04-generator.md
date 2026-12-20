# Lesson 06 — Generator

## A. TAU ch. 3.3-style prompt (built-in generator + strict rules)
```
Use the playwright-test-generator agent.
Read the P0 scenarios in specs/RQ-790.plan.md and create a test for Scenario-001 only.
Analyze src/pages and tests/registration first and follow the existing naming convention of that folder.
Strict rules:
1. If a locator or method is missing, add it to the relevant Page Object in src/pages with "// Created By AI" above it.
2. Use LoginPage.ts as the style reference.
3. No raw selectors or element handles in the test — Page Object methods/fields only. Import test/expect from '@fixtures'.
4. Put "// Created By AI" on the first line of the generated test file.
5. After writing, run: npx tsc --noEmit && npm run audit:selectors && npx playwright test <file>.
```

## B. Custom subagent
```
Use the pom-test-generator agent: specs/RQ-790.plan.md, Scenario-001, Scenario-002, Scenario-003, Scenario-007, Scenario-012.
```

## C. "Did the agent get the conventions?" check (control questions after generation)
```
Without changing files answer:
1) Which file extension did you use and why?
2) Which Page Object members did you add, and how did you verify each locator on the live page?
3) Which scenarios are expected-fail and which requirement gap do they point to?
```
