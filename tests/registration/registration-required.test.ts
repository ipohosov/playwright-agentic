import { test, expect } from '@fixtures';

// Convention for registration: *.test.ts (for login: *.spec.ts). The Generator must notice this.
test.describe('Registration required fields — RQ-790', () => {
  test('empty form shows errors for first and last name', async ({ loggedInRegistration: reg }) => {
    await reg.submit();

    await expect(reg.firstNameError()).toHaveText('First name is required');
    await expect(reg.lastNameError()).toHaveText('Last name is required');
  });

  test('invalid email format is rejected', async ({ loggedInRegistration: reg }) => {
    await reg.setFirstName('Jane');
    await reg.setLastName('Doe');
    await reg.setEmail('jane@doe');
    await reg.submit();

    await expect(reg.emailError()).toHaveText('Email format is invalid');
  });
});
