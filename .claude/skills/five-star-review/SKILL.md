---
name: five-star-review
description: Review checklist for AI-generated tests and page objects before a human approves them. Use when reviewing changes in tests/ or src/, or at the audit stage of the assembly line.
---

# Five-star review checklist

Run the deterministic gates first, they are cheaper than reading:
```bash
npm run typecheck && npm run audit:selectors && npm run audit:ai
npx playwright test <changed files> --repeat-each=3   # flakiness probe
```

Then score each changed file. One ★ per satisfied item:

1. ★ **Authorship** — new files start with `// Created By AI`; new methods/locators in existing files have the marker above them.
2. ★ **Architecture** — no raw selectors in tests; imports from `@fixtures`; data from factories; new locators follow `pom-creation`.
3. ★ **Assertions** — follow `assertions` skill: web-first, exact texts, negative tests check absence of success.
4. ★ **Traceability** — describe contains the RQ id, each test has `// Scenario-NNN`, the plan file exists in `specs/`.
5. ★ **Stability** — passes 3× in a row; no `waitForTimeout`, `force`, raised timeouts, `test.only`.

## Output format
```
| File | ★ | Missing |
|---|---|---|
| tests/books/add-book-validation.test.ts | ★★★★☆ | Scenario-003 has no // Scenario marker |
Verdict: READY FOR HUMAN REVIEW | NEEDS FIXES
```
Never mark anything as reviewed yourself. Never edit files during the review — report only.
