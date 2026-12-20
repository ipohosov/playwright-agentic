import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { RegistrationPage } from '../pages/RegistrationPage';
import { USERS } from '../data/factories';

type Pages = {
  loginPage: LoginPage;
  registrationPage: RegistrationPage;
  /** A logged-in student on the open registration form. */
  loggedInRegistration: RegistrationPage;
};

export const test = base.extend<Pages>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  registrationPage: async ({ page }, use) => {
    await use(new RegistrationPage(page));
  },
  loggedInRegistration: async ({ page, loginPage, registrationPage }, use) => {
    await loginPage.open();
    await loginPage.login(USERS.student.username, USERS.student.password);
    await expect(page).toHaveURL(/\/registration$/);
    await use(registrationPage);
  },
});

export { expect };
