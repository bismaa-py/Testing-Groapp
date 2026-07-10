import { defineConfig, devices } from '@playwright/test';
import * as dotenv from 'dotenv';
import { loadEnvConfig } from './e2e/config/env.config';

/**
 * Load environment variables berdasarkan TEST_ENV
 * Default: dev
 */
const ENV = process.env.TEST_ENV || 'dev';
dotenv.config({ path: `.env.${ENV}` });

const config = loadEnvConfig();

/**
 * Playwright Configuration
 * Strategy: UI Only - No Timeouts
 * Playwright auto-wait cukup, tidak perlu dynamic timeout
 *
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './e2e/specs/auth',

  /* Maximum time one test can run */
  timeout: 30_000,

  /* Run tests in files in parallel */
  fullyParallel: true,

  /* Fail the build on CI if you accidentally left test.only in the source code */
  forbidOnly: !!process.env.CI,

  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,

  /* Limit worker count for stability - 1 worker agar tidak berat saat 3 browser */
  workers: 1,

  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [
    ['html', { outputFolder: 'playwright-report' }],
    ['list'],
    ['json', { outputFile: 'test-results/results.json' }],
  ],

  /* Shared settings for all the projects below */
  use: {
    /* Base URL to use in actions like `await page.goto('/')` */
    baseURL: config.baseUrl,

    /* Collect trace when retrying the failed test */
    trace: 'retain-on-failure',

    /* Screenshot on failure */
    screenshot: 'only-on-failure',

    /* Video on failure */
    video: 'retain-on-failure',

    /* Locale untuk konsistensi testing */
    locale: 'en-US',

    /* Timezone */
    timezoneId: 'Asia/Jakarta',
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 1920, height: 1080 },
      },
    },

    {
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
        viewport: { width: 1920, height: 1080 },
      },
    },

    {
      name: 'webkit',
      use: {
        ...devices['Desktop Safari'],
        viewport: { width: 1920, height: 1080 },
      },
    },

    /* Test against mobile viewports */
  ],

  /* Folder untuk artifacts */
  outputDir: 'test-results/',

  /* Run your local dev server before starting the tests */
  /* Uncomment jika ingin auto-start dev server sebelum testing */
  // webServer: {
  //   command: 'npm run dev',
  //   url: config.baseUrl,
  //   reuseExistingServer: !process.env.CI,
  //   timeout: 120_000,
  // },
});
