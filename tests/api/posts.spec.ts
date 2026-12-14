import { test, expect } from '@playwright/test';

test('GET post returns 200', { tag: ['@smoke'] }, async ({ request }) => {
  const response = await request.get('/posts/1');
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body.id).toBe(1);
});

test('POST creates a new resource', { tag: ['@regression', '@smoke'] }, async ({ request }) => {
  const response = await request.post('/posts', {
    data: { title: 'CI/CD Practice', body: 'Playwright API', userId: 1 },
  });
  expect(response.status()).toBe(201);
});