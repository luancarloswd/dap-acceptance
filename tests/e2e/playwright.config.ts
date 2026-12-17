import { defineConfig } from '@playwright/test';

// BASE_URL is the site under test (the pipeline's QA passes the project's staging site).
export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  retries: process.env.CI ? 2 : 0,
  workers: 1,
  use: { baseURL: process.env.BASE_URL ?? 'https://luancarloswd.github.io/dap-acceptance/', screenshot: 'only-on-failure' },
});
