# Academy Portal E2E — course project

| Command | What it does |
|---|---|
| `npm test` | all tests (api + chromium); the v1 app starts automatically |
| `npm run test:v2` | same, against the v2 release (UI drift + Python bug) |
| `npm run app` / `npm run app:v2` | app only, http://localhost:3300 |
| `npm run gates` | typecheck → raw-selector audit → AI-tag audit → tests (same as CI) |
| `npm run audit:ai` | all `// Created By AI` markers (`-- --strict` fails on unreviewed ones) |
| `npm run reset:db` | reset the requirements system to `db.seed.json` |
| `npm run mcp:inspect` | MCP Inspector for the requirements server |
| `npm run agents:init` | `playwright init-agents --loop=claude` without losing `.mcp.json` |

Accounts: `student / secret123`, `admin / admin123`.

## Intentionally "unfinished" (these are the exercises)
- `src/pages/RegistrationPage.ts` — only 3 fields + submit. The Generator completes it (lesson 06).
- `AddBookPage` and `tests/books/` are missing — the assembly line creates them (lesson 09).
- RQ-790, RQ-792, RQ-795, RQ-796 have no test cases; TC-290 is linked inconsistently; IN-17 does not reproduce.
- Date of birth is not validated (gap); on v2 there is a Python bug.

Reference solutions are in `solutions/` (look at them after your own attempt).
