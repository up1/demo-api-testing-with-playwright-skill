import { test, expect } from '@playwright/test';

test.describe('Comments API', () => {
  test.describe('GET /comments', () => {
    test('returns all comments', async ({ request }) => {
      const response = await request.get('/comments');
      expect(response.status()).toBe(200);

      const comments = await response.json();
      expect(comments.length).toBeGreaterThan(0);
      expect(comments[0]).toMatchObject({
        postId: expect.any(Number),
        id: expect.any(Number),
        name: expect.any(String),
        email: expect.any(String),
        body: expect.any(String),
      });
    });

    test('filters comments by postId', async ({ request }) => {
      const response = await request.get('/comments', {
        params: { postId: 1 },
      });
      expect(response.ok()).toBeTruthy();

      const comments = await response.json();
      expect(comments.length).toBeGreaterThan(0);
      for (const comment of comments) {
        expect(comment.postId).toBe(1);
      }
    });
  });

  test.describe('GET /comments/:id', () => {
    test('returns a single comment', async ({ request }) => {
      const response = await request.get('/comments/1');
      expect(response.ok()).toBeTruthy();

      const comment = await response.json();
      expect(comment).toMatchObject({
        id: 1,
        postId: expect.any(Number),
        name: expect.any(String),
        email: expect.stringContaining('@'),
        body: expect.any(String),
      });
    });
  });
});
