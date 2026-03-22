import { test, expect } from '@playwright/test';

test.describe('Users API', () => {
  test.describe('GET /users', () => {
    test('returns a list of users', async ({ request }) => {
      const response = await request.get('/users');
      expect(response.status()).toBe(200);
      expect(response.headers()['content-type']).toContain('application/json');

      const users = await response.json();
      expect(users.length).toBeGreaterThan(0);
      expect(users[0]).toMatchObject({
        id: expect.any(Number),
        name: expect.any(String),
        email: expect.any(String),
        username: expect.any(String),
      });
    });

    test('returns 10 users by default', async ({ request }) => {
      const response = await request.get('/users');
      const users = await response.json();
      expect(users).toHaveLength(10);
    });
  });

  test.describe('GET /users/:id', () => {
    test('returns a single user by id', async ({ request }) => {
      const response = await request.get('/users/1');
      expect(response.ok()).toBeTruthy();

      const user = await response.json();
      expect(user).toMatchObject({
        id: 1,
        name: expect.any(String),
        username: expect.any(String),
        email: expect.any(String),
        address: expect.objectContaining({
          street: expect.any(String),
          city: expect.any(String),
        }),
        company: expect.objectContaining({
          name: expect.any(String),
        }),
      });
    });

    test('returns 404 for non-existent user', async ({ request }) => {
      const response = await request.get('/users/9999');
      expect(response.status()).toBe(404);
    });
  });

  test.describe('POST /users', () => {
    test('creates a new user', async ({ request }) => {
      const response = await request.post('/users', {
        data: {
          name: 'Jane Doe',
          username: 'janedoe',
          email: 'jane@example.com',
        },
      });
      expect(response.status()).toBe(201);

      const user = await response.json();
      expect(user).toMatchObject({
        id: expect.any(Number),
        name: 'Jane Doe',
        username: 'janedoe',
        email: 'jane@example.com',
      });
    });
  });

  test.describe('PUT /users/:id', () => {
    test('updates an existing user', async ({ request }) => {
      const response = await request.put('/users/1', {
        data: {
          id: 1,
          name: 'Updated Name',
          username: 'updateduser',
          email: 'updated@example.com',
        },
      });
      expect(response.ok()).toBeTruthy();

      const user = await response.json();
      expect(user.name).toBe('Updated Name');
    });
  });

  test.describe('PATCH /users/:id', () => {
    test('partially updates a user', async ({ request }) => {
      const response = await request.patch('/users/1', {
        data: { name: 'Patched Name' },
      });
      expect(response.ok()).toBeTruthy();

      const user = await response.json();
      expect(user.name).toBe('Patched Name');
      expect(user.id).toBe(1);
    });
  });

  test.describe('DELETE /users/:id', () => {
    test('deletes a user', async ({ request }) => {
      const response = await request.delete('/users/1');
      expect(response.ok()).toBeTruthy();
    });
  });
});
