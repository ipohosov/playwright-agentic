// Created By AI
// Lesson 09 REFERENCE: RQ-795 (Add Book: data validation).
import { test, expect } from '@fixtures';
import { buildBook } from '@data/factories';

test.describe('Add Book validation — RQ-795', () => {
  // Scenario-001
  test('blank title shows "Title is required" and nothing is saved', async ({ addBookPage }) => {
    await addBookPage.addBook(buildBook({ title: '' }));

    await expect(addBookPage.titleError()).toHaveText('Title is required');
    await expect(addBookPage.titleError()).toHaveCSS('color', 'rgb(192, 57, 43)'); // "red" from the requirement
    await expect(addBookPage.status).toBeEmpty();
  });

  // Scenario-002
  test('blank author shows "Author is required"', async ({ addBookPage }) => {
    await addBookPage.addBook(buildBook({ author: '' }));
    await expect(addBookPage.authorError()).toHaveText('Author is required');
    await expect(addBookPage.status).toBeEmpty();
  });

  // Scenario-003 — boundary: 9/10/12/13/14 digits
  for (const [isbn, valid] of [['123456789', false], ['1234567890', true], ['123456789012', false], ['1234567890123', true], ['12345678901234', false]] as const) {
    test(`ISBN with ${isbn.length} digits is ${valid ? 'accepted' : 'rejected'}`, async ({ addBookPage, booksCleanup }) => {
      const book = buildBook({ isbn });
      booksCleanup.track(book.title);
      await addBookPage.addBook(book);
      if (valid) await expect(addBookPage.status).toContainText(book.title);
      else await expect(addBookPage.isbnError()).toHaveText('ISBN must be 10 or 13 digits');
    });
  }

  // Scenario-004 — error guessing: whitespace-only title
  test('whitespace-only title is treated as blank', async ({ addBookPage }) => {
    await addBookPage.addBook(buildBook({ title: '   ' }));
    await expect(addBookPage.titleError()).toHaveText('Title is required');
  });
});
