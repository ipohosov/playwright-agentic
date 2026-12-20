# Lesson 03 — Playwright MCP

## 1. First contact (as in TAU, ch. 2)
```
Use the Playwright MCP to open http://localhost:3300/login, log in as student / secret123,
fill every field of the Student Registration Form with realistic mock data,
choose "TypeScript" as programming language, select Ukraine → Lviv → Lviv, submit,
and return a table of what you entered and what the confirmation shows.
Do not take screenshots — use accessibility snapshots only.
```

## 2. Exploration — more useful than "fill the form"
```
Role: exploratory tester.
Using only Playwright MCP snapshots (no screenshots), explore http://localhost:3300/registration (login: student/secret123).
For every input report: accessible role, accessible name, required?, and the exact validation message
you can trigger. Try: empty submit, 9/10/11-digit mobile, email "jane@doe", future date of birth,
changing Country after City was chosen.
Output: a markdown table + a list of suspicious behaviours. ≤ 40 lines. Do not write any files.
```

## 3. "The wall" — see the MCP limitation for yourself
```
Now write a Playwright test for what you just did, using our Page Objects in src/pages.
```
Observe: the browser MCP does not know your repository until you tell it to read files; it tends to write
`page.getByRole(...)` directly in the test. This motivates lessons 05–06 (Test Agents + rules).
