---
name: assertions
description: How to write assertions in this framework - web-first assertions, hard vs soft, what to assert for validation and happy-path scenarios. Use when writing or reviewing expect() calls.
---

# Assertion rules

## Always web-first
Use `await expect(locator).toBeVisible() / toHaveText() / toHaveValue() / toHaveURL()` — they auto-retry.
Never `expect(await locator.textContent()).toBe(...)` for UI state (no retry → flaky).

## Hard vs soft
- **Hard** (`expect`) — preconditions and the main outcome. If it fails, the rest is meaningless.
- **Soft** (`expect.soft`) — several independent checks of ONE outcome (e.g. every row of a confirmation table),
  so one run reports all mismatches. A test that uses `expect.soft` must still end with a hard assertion of the main outcome.

## What to assert
| Scenario | Must assert |
|---|---|
| Validation (negative) | exact error text (`toHaveText`), AND that the success state did NOT appear (`not.toBeVisible`) |
| Happy path | confirmation visible + key data echoed back (title/name/id) |
| Navigation | `toHaveURL(regex)` + a heading of the target page |
| API | status code + body shape (`toMatchObject`), and for create → a follow-up GET |

## Text
Exact strings come from the requirement or the live app. Do not paraphrase. If the requirement and the app disagree,
do NOT pick one silently: write the test to the requirement, mark it `test.fail()` and flag the gap in the report.

## Forbidden
`toBeTruthy()` on locators, `expect(true)`, `waitForTimeout`, asserting on CSS colors unless the requirement says so
(RQ-795 says "red message" → assert the message text and visibility; color check is optional and uses `toHaveCSS`).
