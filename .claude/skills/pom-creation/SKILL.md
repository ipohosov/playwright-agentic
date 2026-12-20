---
name: pom-creation
description: Rules for creating or extending Page Objects in src/pages. Use whenever a test needs a locator or action that the Page Object does not have yet, or when creating a new page class.
---

# POM creation rules

## Reference
`src/pages/LoginPage.ts` is the gold standard. Read it before writing any page class. Every page extends `BasePage`.

## Structure
```ts
// Created By AI
import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class AddBookPage extends BasePage {
  readonly path = '/books/add';

  readonly titleInput: Locator;          // 1. readonly fields, declared at the top
  readonly saveButton: Locator;

  constructor(page: Page) {
    super(page);
    this.titleInput = page.getByLabel('Title');                 // 2. initialised in the constructor
    this.saveButton = page.getByRole('button', { name: 'Save book' });
  }

  async addBook(book: Book): Promise<void> { ... }             // 3. business-level action
  titleError(): Locator { return this.fieldError('title'); }   // 4. field errors via BasePage.fieldError
}
```

## Locator priority
1. `getByRole(role, { name })` — buttons, links, headings, checkboxes, radios, comboboxes.
2. `getByLabel(text)` — form fields with a `<label for>`.
3. `getByText` — static text only.
4. `getByTestId` — when nothing accessible exists.
5. CSS — only with a `// css: <reason>` comment. Never XPath.

Verify every new locator against the LIVE page (snapshot) before writing it. Do not invent names.
If a locator would match more than one element, scope it (`page.getByRole('form').getByLabel(...)`) instead of `.nth()`.

## Methods
- Name methods after user intent: `register(student)`, `selectLocation(country, state, city)`, not `clickCountryDropdown`.
- One public method per form section is fine (`setGender`, `setMobile`), plus one composite method (`fillForm(student)`) that takes a factory object.
- No `expect` inside page objects. Return `Locator` for things tests assert on.
- When extending an existing file, put `// Created By AI` on the line above each new field/method.

## Do not
- Do not duplicate a locator that already exists under another name. Search the class first.
- Do not change existing locators to make a new test pass. If an existing locator is wrong, report it (see the guarded-healer agent).
