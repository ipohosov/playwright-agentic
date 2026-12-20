// Created By AI
// Lesson 09 REFERENCE SOLUTION (assembly line for RQ-795/796).
import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';
import type { Book } from '../data/factories';

export class AddBookPage extends BasePage {
  readonly path = '/books/add';

  readonly heading: Locator;
  readonly titleInput: Locator;
  readonly authorInput: Locator;
  readonly isbnInput: Locator;
  readonly yearInput: Locator;
  readonly genreSelect: Locator;
  readonly saveButton: Locator;
  readonly status: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Add Book' });
    this.titleInput = page.getByLabel('Title');
    this.authorInput = page.getByLabel('Author');
    this.isbnInput = page.getByLabel('ISBN');
    this.yearInput = page.getByLabel('Year');
    this.genreSelect = page.getByLabel('Genre');
    this.saveButton = page.getByRole('button', { name: 'Save book' });
    this.status = page.getByRole('status');
  }

  async fillForm(book: Partial<Book>): Promise<void> {
    if (book.title !== undefined) await this.titleInput.fill(book.title);
    if (book.author !== undefined) await this.authorInput.fill(book.author);
    if (book.isbn !== undefined) await this.isbnInput.fill(book.isbn);
    if (book.year !== undefined) await this.yearInput.fill(String(book.year));
    if (book.genre !== undefined) await this.genreSelect.selectOption(book.genre);
  }

  async save(): Promise<void> {
    await this.saveButton.click();
  }

  async addBook(book: Partial<Book>): Promise<void> {
    await this.fillForm(book);
    await this.save();
  }

  titleError(): Locator {
    return this.fieldError('title');
  }

  authorError(): Locator {
    return this.fieldError('author');
  }

  isbnError(): Locator {
    return this.fieldError('isbn');
  }
}
