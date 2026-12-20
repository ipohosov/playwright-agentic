// REFERENCE SOLUTION: fixtures after lesson 09 (adds addBookPage and an API helper for data cleanup).
import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { RegistrationPage } from '../pages/RegistrationPage';
import { AddBookPage } from '../pages/AddBookPage';
import { USERS } from '../data/factories';

type Pages = {
  loginPage: LoginPage;
  registrationPage: RegistrationPage;
  loggedInRegistration: RegistrationPage;
  // Created By AI
  addBookPage: AddBookPage;
  // Created By AI
  /** Deletes books created in the test by title after the test (UI tests do not know the id). */
  booksCleanup: { track: (title: string) => void };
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
  // Created By AI
  addBookPage: async ({ page }, use) => {
    const p = new AddBookPage(page);
    await p.open();
    await use(p);
  },
  // Created By AI
  booksCleanup: async ({ request }, use) => {
    const titles: string[] = [];
    await use({ track: (t) => titles.push(t) });
    const all: { id: number; title: string }[] = await (await request.get('/api/books')).json();
    for (const b of all.filter((x) => titles.includes(x.title))) await request.delete(`/api/books/${b.id}`);
  },
});

export { expect };
