import { type Page, type Locator, test } from '@playwright/test';

/**
 * Base class for all Page Objects.
 * Rules (also enforced by the `pom-creation` skill):
 *  - locators are declared as readonly fields and initialized in the constructor;
 *  - priority: getByRole > getByLabel > getByText > getByTestId > css (css only with a "why" comment);
 *  - public methods = business actions ("register", "login"), not "clickButton";
 *  - a Page Object does NOT contain expect — assertions live in tests (exception: waitFor/load waits).
 */
export abstract class BasePage {
  abstract readonly path: string;

  constructor(protected readonly page: Page) {}

  async open(): Promise<void> {
    await test.step(`open ${this.path}`, async () => {
      await this.page.goto(this.path);
    });
  }

  /** Validation error bound to a field (div.error with role=alert below the field). */
  protected fieldError(fieldId: string): Locator {
    // css is justified: errors have no accessible name, and the id is stable and documented in the app
    return this.page.locator(`#${fieldId}-error`);
  }
}
