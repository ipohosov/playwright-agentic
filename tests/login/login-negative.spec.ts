import { test, expect } from '@fixtures';

test.describe('Login negative — RQ-791', () => {
  const cases = [
    { name: 'wrong password', user: 'student', pass: 'nope', error: 'Invalid username or password' },
    { name: 'unknown user', user: 'ghost', pass: 'secret123', error: 'Invalid username or password' },
    { name: 'empty fields', user: '', pass: '', error: 'Username and password are required' },
  ];

  for (const c of cases) {
    test(`${c.name} shows an error`, async ({ loginPage }) => {
      await loginPage.open();
      await loginPage.login(c.user, c.pass);
      await expect(loginPage.errorMessage).toHaveText(c.error);
    });
  }
});
