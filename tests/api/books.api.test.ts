import { test, expect } from '@playwright/test';
import { buildBook } from '@data/factories';

// API layer: fast checks of the RQ-795/796 business rules without a browser.
// Note: there is no POM here — API tests use the request fixture directly (see the api-testing skill).
test.describe('Books API — RQ-793', () => {
  test('POST /api/books creates a book and GET returns it', async ({ request }) => {
    const book = buildBook();
    const created = await request.post('/api/books', { data: book });
    expect(created.status()).toBe(201);
    const body = await created.json();
    expect(body).toMatchObject({ title: book.title, author: book.author });

    const fetched = await request.get(`/api/books/${body.id}`);
    expect(fetched.ok()).toBeTruthy();
    await request.delete(`/api/books/${body.id}`);
  });

  test('POST /api/books without title returns 422', async ({ request }) => {
    const res = await request.post('/api/books', { data: buildBook({ title: '' }) });
    expect(res.status()).toBe(422);
    expect(await res.json()).toEqual({ error: 'title and author are required' });
  });
});
