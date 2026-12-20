// Lesson 06 REFERENCE SOLUTION: this is what RegistrationPage should look like after the Generator.
// Compare with what your agent generated (diff -u src/pages/RegistrationPage.ts solutions/src/pages/RegistrationPage.ts).
import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';
import type { Student } from '../data/factories';

export class RegistrationPage extends BasePage {
  readonly path = '/registration';

  readonly heading: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly emailInput: Locator;
  readonly submitButton: Locator;
  readonly confirmation: Locator;
  // Created By AI
  readonly genderGroup: Locator;
  // Created By AI
  readonly mobileInput: Locator;
  // Created By AI
  readonly dobInput: Locator;
  // Created By AI
  readonly addressInput: Locator;
  // Created By AI
  readonly languageSelect: Locator;
  // Created By AI
  readonly countrySelect: Locator;
  // Created By AI
  readonly stateSelect: Locator;
  // Created By AI
  readonly citySelect: Locator;
  // Created By AI
  readonly confirmationHeading: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Student Registration Form' });
    this.firstNameInput = page.getByLabel('First name');
    this.lastNameInput = page.getByLabel('Last name');
    this.emailInput = page.getByLabel('Email');
    this.submitButton = page.getByRole('button', { name: 'Submit' });
    this.confirmation = page.locator('#result');
    // Created By AI
    this.genderGroup = page.getByRole('group', { name: 'Gender' });
    // Created By AI
    this.mobileInput = page.getByLabel('Mobile');
    // Created By AI
    this.dobInput = page.getByLabel('Date of birth');
    // Created By AI
    this.addressInput = page.getByLabel('Address');
    // Created By AI
    this.languageSelect = page.getByLabel('Programming language');
    // Created By AI
    this.countrySelect = page.getByLabel('Country');
    // Created By AI
    this.stateSelect = page.getByLabel('State');
    // Created By AI
    this.citySelect = page.getByLabel('City');
    // Created By AI
    this.confirmationHeading = page.getByRole('heading', { name: 'Thanks for submitting the form' });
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

  // Created By AI
  async setGender(gender: Student['gender']): Promise<void> {
    await this.genderGroup.getByRole('radio', { name: gender, exact: true }).check();
  }

  // Created By AI
  async setLanguage(language: Student['language']): Promise<void> {
    await this.languageSelect.selectOption(language);
  }

  // Created By AI
  async selectLocation(country: string, state?: string, city?: string): Promise<void> {
    await this.countrySelect.selectOption(country);
    if (state) await this.stateSelect.selectOption(state);
    if (city) await this.citySelect.selectOption(city);
  }

  // Created By AI
  /** Fills the form from a factory object; skips optional fields when absent. */
  async fillForm(s: Student): Promise<void> {
    await this.setFirstName(s.firstName);
    await this.setLastName(s.lastName);
    await this.setEmail(s.email);
    await this.setGender(s.gender);
    if (s.mobile !== undefined) await this.mobileInput.fill(s.mobile);
    if (s.dob !== undefined) await this.dobInput.fill(s.dob);
    if (s.address !== undefined) await this.addressInput.fill(s.address);
    await this.setLanguage(s.language);
    if (s.country) await this.selectLocation(s.country, s.state, s.city);
  }

  // Created By AI
  async register(s: Student): Promise<void> {
    await this.fillForm(s);
    await this.submit();
  }

  /** Confirmation row: <th>key</th><td>value</td>. */
  // Created By AI
  confirmationValue(key: string): Locator {
    return this.confirmation.getByRole('row', { name: new RegExp(`^${key}\\b`) }).getByRole('cell');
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

  // Created By AI
  genderError(): Locator {
    return this.fieldError('gender');
  }

  // Created By AI
  mobileError(): Locator {
    return this.fieldError('mobile');
  }

  // Created By AI
  /** The app has no #dob-error — the locator describes the behaviour the requirement EXPECTS (gap). */
  dobError(): Locator {
    return this.fieldError('dob');
  }

  // Created By AI
  languageError(): Locator {
    return this.fieldError('language');
  }
}
