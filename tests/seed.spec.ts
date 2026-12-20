// SEED test for Playwright Test Agents (Planner/Generator).
// The agent runs THIS test to get its "starting" page: everything executed here
// (login, fixtures, cookies) becomes the page state the agent starts exploring from.
// Keep the seed minimal, deterministic and built on your fixtures — then the generated code
// will also import your fixtures instead of bare @playwright/test.
import { test, expect } from '@fixtures';

test.describe('Seed', () => {
  test('seed', async ({ loggedInRegistration }) => {
    await expect(loggedInRegistration.heading).toBeVisible();
    // generate code here.
  });
});
