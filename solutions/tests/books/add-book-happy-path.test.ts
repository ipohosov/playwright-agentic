// Created By AI
// Lesson 09 REFERENCE: RQ-796 (Add Book: happy path). UI action + persistence check via API.
import { test, expect } from '@fixtures';
import { buildBook } from '@data/factories';

test.describe('Add Book happy path — RQ-796', () => {
  // Scenario-001
  test('all fields filled → confirmation with title and id, book is persisted', async ({ addBookPage, booksCleanup, request }) => {
    const book = buildBook();
    booksCleanup.track(book.title);

    await addBookPage.addBook(book);

    await expect(addBookPage.status).toHaveText(new RegExp(`^Book "${book.title}" added with id \\d+$`));
    const books: { title: string; isbn: string }[] = await (await request.get('/api/books')).json();
    expect(books).toContainEqual(expect.objectContaining({ title: book.title, isbn: book.isbn }));
  });
});
