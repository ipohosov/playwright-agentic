# Lesson 05 — Planner

## A. Built-in planner (playwright-test-planner), TAU ch. 3.2-style prompt
```
Use the playwright-test-planner agent.
Context: retrieve requirement RQ-790 via the requirements MCP and pass it to the planner.
The seed test is tests/seed.spec.ts (you start logged in on the registration form).
Task: crawl the live form and compare it with the requirement.
Output: save the plan to specs/RQ-790.plan.md with sections:
  1) requirement gaps / missing business logic for the PO,
  2) clarifying questions about undefined element behaviour,
  3) additional coverage prioritized P0/P1/P2,
  4) a concise test plan in Gherkin (Given/When/Then),
  5) each scenario preceded by a comment "# Scenario-NNN [P0|P1|P2]", numbering from 001 starting with P0.
Guardrails: max 25 scenarios. Do not write tests. First line of the file: <!-- Created By AI -->.
```

## B. Custom subagent (shorter — the whole method is already in the `test-design` skill)
```
Use the requirements-planner agent for RQ-790.
```

## C. Plan self-check (second pass, in a fresh session after /clear)
```
Review specs/RQ-790.plan.md against .claude/skills/test-design/SKILL.md.
List violations only (missing section, scenario without priority, gap without evidence, >25 scenarios).
Do not rewrite the plan.
```
