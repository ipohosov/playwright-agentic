---
name: api-testing
description: Rules for API tests and API-based setup/teardown with Playwright request fixture. Use when testing /api/* endpoints or when a UI test needs data prepared or cleaned through the API.
---

# API testing rules

- Location: `tests/api/<resource>.api.test.ts`, project `api` (no browser). Import from `@playwright/test`.
- Use the built-in `request` fixture; `baseURL` comes from the config — use relative paths (`/api/books`).
- Each test creates its own data via factories (`buildBook()`), and deletes what it created.
- Assert: status code first, then body (`toMatchObject` for partial shape, `toEqual` for error payloads).
- For create: follow up with GET by id to prove persistence.
- Negative matrix for a POST: missing required field (422), invalid format (422), malformed JSON (400).
- UI tests that need data should seed it via API in a fixture, not by clicking through the UI.

## Endpoints (Academy Portal)
| Method | Path | Notes |
|---|---|---|
| GET | /api/health | `{ ok, variant }` |
| GET/POST | /api/books | POST → 201 / 422 / 400 |
| GET/DELETE | /api/books/:id | 404 if missing, DELETE → 204 |
| POST | /api/registrations | 201 |
| POST | /api/reset | wipes ALL data — never use in parallel tests |
