import { defineConfig, devices } from '@playwright/test';

const PORT = Number(process.env.PORT ?? 3300);
export const BASE_URL = `http://localhost:${PORT}`;

export default defineConfig({
  testDir: './tests',
  // Match both conventions: *.spec.ts (login) and *.test.ts (registration) — on purpose, see lesson 06.
  testMatch: /.*\.(spec|test)\.ts$/,
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: process.env.CI
    ? [['list'], ['html', { open: 'never' }], ['json', { outputFile: 'test-results/results.json' }]]
    : [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: BASE_URL,
    testIdAttribute: 'data-testid',
    actionTimeout: 5_000, // fast feedback: a broken locator fails in 5s, not 30s
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'api', testMatch: /tests\/api\/.*\.ts$/ },
    { name: 'chromium', use: { ...devices['Desktop Chrome'] }, testIgnore: /tests\/api\/.*/ },
  ],
  webServer: {
    command: 'node demo-app/server.mjs',
    url: `${BASE_URL}/api/health`,
    reuseExistingServer: !process.env.CI,
    env: { PORT: String(PORT), APP_VARIANT: process.env.APP_VARIANT ?? 'v1' },
  },
});
