import { defineConfig, devices } from '@playwright/test';
import 'dotenv/config';

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  timeout: 60000, // 60s per test for remote testing
  use: {
    baseURL: process.env.PUBLIC_URL,
    trace: 'on-first-retry',
    actionTimeout: 15000,     // 15s per action
    navigationTimeout: 30000, // 30s for navigations
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  // No webServer - tests run against remote URL
});
