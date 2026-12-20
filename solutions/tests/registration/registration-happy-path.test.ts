// Created By AI
// Lesson 06 REFERENCE: Scenario-001 (P0) from specs/RQ-790.plan.md + parametrization by language (lesson 07 — catches the v2 bug).
import { test, expect } from '@fixtures';
import { buildStudent, type Student } from '@data/factories';

test.describe('Registration happy path — RQ-790', () => {
  // Scenario-001
  test('student submits all required fields and sees confirmation @smoke', async ({ loggedInRegistration: reg }) => {
    const student = buildStudent({ gender: 'Male', language: 'Java' });

    // When the student fills required fields and submits
    await reg.register(student);

    // Then a confirmation with the entered data is shown
    await expect(reg.confirmationHeading).toBeVisible();
    await expect.soft(reg.confirmationValue('firstName')).toHaveText(student.firstName);
    await expect.soft(reg.confirmationValue('lastName')).toHaveText(student.lastName);
    await expect.soft(reg.confirmationValue('language')).toHaveText('Java');
    await expect(reg.confirmationValue('email')).toHaveText(student.email);
  });

  // Scenario-002
  for (const language of ['TypeScript', 'Java', 'Python', 'C#'] as Student['language'][]) {
    test(`confirmation is shown for language ${language}`, async ({ loggedInRegistration: reg }) => {
      await reg.register(buildStudent({ language }));
      await expect(reg.confirmationHeading).toBeVisible();
    });
  }

  // Scenario-007
  test('mobile with 9 digits is rejected', async ({ loggedInRegistration: reg }) => {
    await reg.register(buildStudent({ mobile: '123456789' }));
    await expect(reg.mobileError()).toHaveText('Mobile must be exactly 10 digits');
    await expect(reg.confirmationHeading).not.toBeVisible();
  });

  // Scenario-012 — GAP: the requirement is silent; the app accepts a future date of birth.
  // TRAP: `expect(confirmation).not.toBeVisible()` would pass INSTANTLY here — before the server responds.
  // A negative check without an "anchor" proves nothing. Assert a positive fact instead: the DOB error appeared.
  test('date of birth in the future is rejected', async ({ loggedInRegistration: reg }) => {
    test.fail(true, 'GAP RQ-790: DOB is not validated; question #3 to PO');
    await reg.register(buildStudent({ dob: '2099-01-01' }));
    await expect(reg.dobError()).toBeVisible();
  });

  // Scenario-015 — location cascade (RQ-792)
  test('location cascade: Ukraine → Lviv → Drohobych', async ({ loggedInRegistration: reg }) => {
    const student = buildStudent({ country: 'Ukraine', state: 'Lviv', city: 'Drohobych' });
    await reg.register(student);
    await expect(reg.confirmationValue('city')).toHaveText('Drohobych');
  });
});
