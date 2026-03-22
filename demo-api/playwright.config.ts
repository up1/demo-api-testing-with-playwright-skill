import { defineConfig } from '@playwright/test';

export default defineConfig({
  projects: [
    {
      name: 'api',
      testDir: './tests/api',
      use: {
        baseURL: 'https://jsonplaceholder.typicode.com',
        extraHTTPHeaders: {
          'Accept': 'application/json',
        },
      },
    },
    {
      name: 'dummyjson',
      testDir: './tests/dummyjson',
      use: {
        baseURL: 'https://dummyjson.com',
        extraHTTPHeaders: {
          'Accept': 'application/json',
        },
      },
    },
  ],
  retries: process.env.CI ? 2 : 0,
  use: {
    trace: 'on-first-retry',
  },
});
