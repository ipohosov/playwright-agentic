---
name: test-design
description: Test design method for turning a requirement or test case into a prioritized, gap-aware test plan in Gherkin. Use when planning tests from requirements (RQ-*) or test cases (TC-*).
---

# Test design

## Inputs
1. Requirement/test case from MCP `requirements` (`get_requirement`, `get_test_case`).
2. The LIVE application (snapshot) — the DOM is evidence, the requirement is intent. Compare them.

## Output: `specs/<ID>.plan.md` with exactly these sections
1. **Source** — ID, name, acceptance criteria (verbatim).
2. **Observed in the app** — table: field / type / required? / validation / notes.
3. **Gaps** — where requirement and app disagree, or the requirement is silent. One line each, with evidence.
4. **Clarifying questions** — for the PO/BA. Numbered. Each one is answerable with yes/no or a value.
5. **Coverage** — scenarios with priority:
   - **P0** — the acceptance criteria themselves + the happy path. Blocks release.
   - **P1** — validation of required fields, boundaries (10-digit mobile: 9/10/11), dependent controls.
   - **P2** — cosmetic, rare combinations, exploratory ideas.
6. **Gherkin** — one `Scenario` per test, each preceded by `# Scenario-NNN [P0|P1|P2]`, numbering starts at 001 with P0.

## Techniques to apply (name the one you used next to the scenario)
- Equivalence partitioning + boundary values (lengths, digit counts, dates: today / tomorrow / 100 years ago).
- Decision table for combinations of required fields (do not enumerate all 2^n — pick: all empty, each one empty, all filled).
- State transition for cascades (Country → State → City; changing country resets city).
- Error guessing: whitespace-only input, unicode names (Ølga, Іван), very long strings, HTML in text fields.

## Rules
- Scenarios are independent and start from a fresh state (the seed test).
- Do not plan scenarios the app cannot support; put them in Gaps instead.
- Keep the plan concise: ≤ 25 scenarios per requirement. Quality over volume.
