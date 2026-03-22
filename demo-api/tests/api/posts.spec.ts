import { test, expect } from '@playwright/test';

test.describe('Posts API', () => {
  test.describe('GET /posts', () => {
    test('returns a list of posts', async ({ request }) => {
      const response = await request.get('/posts');
      expect(response.status()).toBe(200);

      const posts = await response.json();
      expect(posts.length).toBeGreaterThan(0);
      expect(posts[0]).toMatchObject({
        userId: expect.any(Number),
        id: expect.any(Number),
        title: expect.any(String),
        body: expect.any(String),
      });
    });

    test('filters posts by userId', async ({ request }) => {
      const response = await request.get('/posts', {
        params: { userId: 1 },
      });
      expect(response.ok()).toBeTruthy();

      const posts = await response.json();
      expect(posts.length).toBeGreaterThan(0);
      for (const post of posts) {
        expect(post.userId).toBe(1);
      }
    });
  });

  test.describe('GET /posts/:id', () => {
    test('returns a single post', async ({ request }) => {
      const response = await request.get('/posts/1');
      expect(response.ok()).toBeTruthy();

      const post = await response.json();
      expect(post).toMatchObject({
        id: 1,
        userId: expect.any(Number),
        title: expect.any(String),
        body: expect.any(String),
      });
    });

    test('returns 404 for non-existent post', async ({ request }) => {
      const response = await request.get('/posts/9999');
      expect(response.status()).toBe(404);
    });
  });

  test.describe('GET /posts/:id/comments', () => {
    test('returns comments for a post', async ({ request }) => {
      const response = await request.get('/posts/1/comments');
      expect(response.ok()).toBeTruthy();

      const comments = await response.json();
      expect(comments.length).toBeGreaterThan(0);
      expect(comments[0]).toMatchObject({
        postId: 1,
        id: expect.any(Number),
        name: expect.any(String),
        email: expect.any(String),
        body: expect.any(String),
      });
    });
  });

  test.describe('POST /posts', () => {
    test('creates a new post', async ({ request }) => {
      const response = await request.post('/posts', {
        data: {
          title: 'Test Post',
          body: 'This is a test post body',
          userId: 1,
        },
      });
      expect(response.status()).toBe(201);

      const post = await response.json();
      expect(post).toMatchObject({
        id: expect.any(Number),
        title: 'Test Post',
        body: 'This is a test post body',
        userId: 1,
      });
    });
  });

  test.describe('PUT /posts/:id', () => {
    test('replaces a post', async ({ request }) => {
      const response = await request.put('/posts/1', {
        data: {
          id: 1,
          title: 'Updated Title',
          body: 'Updated body content',
          userId: 1,
        },
      });
      expect(response.ok()).toBeTruthy();

      const post = await response.json();
      expect(post.title).toBe('Updated Title');
      expect(post.body).toBe('Updated body content');
    });
  });

  test.describe('PATCH /posts/:id', () => {
    test('partially updates a post', async ({ request }) => {
      const response = await request.patch('/posts/1', {
        data: { title: 'Patched Title' },
      });
      expect(response.ok()).toBeTruthy();

      const post = await response.json();
      expect(post.title).toBe('Patched Title');
      expect(post.id).toBe(1);
    });
  });

  test.describe('DELETE /posts/:id', () => {
    test('deletes a post', async ({ request }) => {
      const response = await request.delete('/posts/1');
      expect(response.ok()).toBeTruthy();
    });
  });
});
