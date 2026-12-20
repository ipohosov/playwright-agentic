import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * INTENTIONALLY INCOMPLETE Page Object.
 * Only the fields from the RQ-790 acceptance criteria are covered (first/last name, email, submit).
 * Gender, Mobile, Date of birth, Address, Language, Country/State/City are NOT covered:
 * the Generator must add them (lesson 06) following the `pom-creation` skill rules.
 */
export class RegistrationPage extends BasePage {
  readonly path = '/registration';

  readonly heading: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly emailInput: Locator;
  readonly submitButton: Locator;
  readonly confirmation: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Student Registration Form' });
    this.firstNameInput = page.getByLabel('First name');
    this.lastNameInput = page.getByLabel('Last name');
    this.emailInput = page.getByLabel('Email');
    this.submitButton = page.getByRole('button', { name: 'Submit' });
    this.confirmation = page.locator('#result');
  }

  async setFirstName(value: string): Promise<void> {
    await this.firstNameInput.fill(value);
  }

  async setLastName(value: string): Promise<void> {
    await this.lastNameInput.fill(value);
  }

  async setEmail(value: string): Promise<void> {
    await this.emailInput.fill(value);
  }

  async submit(): Promise<void> {
    await this.submitButton.click();
  }

  firstNameError(): Locator {
    return this.fieldError('firstName');
  }

  lastNameError(): Locator {
    return this.fieldError('lastName');
  }

  emailError(): Locator {
    return this.fieldError('email');
  }
}
