import { test, expect } from '@playwright/test';
import { z } from 'zod';

const LoginResponseSchema = z.looseObject({
  id: z.number().int().positive(),
  username: z.string().min(1),
  email: z.email(),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  gender: z.string().min(1),
  image: z.url(),
  accessToken: z.string().min(1),
  refreshToken: z.string().min(1),
});

const ProfileResponseSchema = z.looseObject({
  id: z.number().int().positive(),
  username: z.string().min(1),
  email: z.email(),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  gender: z.string().min(1),
  role: z.string().min(1),
  address: z.looseObject({
    city: z.string().min(1),
    country: z.string().min(1),
  }),
  company: z.looseObject({
    name: z.string().min(1),
    department: z.string().min(1),
    title: z.string().min(1),
  }),
});

test.describe('Login Flow', () => {
  test.describe('POST /auth/login', () => {
    test('logs in with valid username and password', async ({ request }) => {
      const response = await request.post('/auth/login', {
        data: {
          username: 'emilys',
          password: 'emilyspass',
          expiresInMins: 30,
        },
      });
      expect(response.status()).toBe(200);

      const body = await response.json();
      const result = LoginResponseSchema.safeParse(body);
      if (!result.success) {
        throw new Error(`Schema validation failed:\n${z.prettifyError(result.error)}`);
      }
    });
  });

  test.describe('GET /auth/me', () => {
    test('returns current user profile with valid token', async ({ request }) => {
      // Step 1: Login to get token
      const loginResponse = await request.post('/auth/login', {
        data: {
          username: 'emilys',
          password: 'emilyspass',
        },
      });
      expect(loginResponse.ok()).toBeTruthy();
      const { accessToken } = await loginResponse.json();

      // Step 2: Get profile with token
      const profileResponse = await request.get('/auth/me', {
        headers: {
          'Authorization': `Bearer ${accessToken}`,
        },
      });
      expect(profileResponse.status()).toBe(200);

      const profile = await profileResponse.json();
      const result = ProfileResponseSchema.safeParse(profile);
      if (!result.success) {
        throw new Error(`Schema validation failed:\n${z.prettifyError(result.error)}`);
      }
    });
  });
});
