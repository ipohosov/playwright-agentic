import { test, expect } from '@fixtures';
import { USERS } from '@data/factories';

test.describe('Login — RQ-791', () => {
  test('valid credentials open the registration form @smoke', async ({ page, loginPage, registrationPage }) => {
    await loginPage.open();
    await loginPage.login(USERS.student.username, USERS.student.password);

    await expect(page).toHaveURL(/\/registration$/);
    await expect(registrationPage.heading).toBeVisible();
  });

  test('anonymous user is redirected to login', async ({ page, registrationPage }) => {
    await registrationPage.open();
    await expect(page).toHaveURL(/\/login$/);
  });
});
