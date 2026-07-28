import { defineConfig, devices } from '@playwright/test';
import * as dotenv from 'dotenv';
import * as path from 'path';

// Load environment
const env = process.env.TEST_ENV || 'qa';
dotenv.config({
  path: path.resolve(__dirname, `config/.env.${env}`)
});

export default defineConfig({

  // Test Folder
  testDir: './tests',

  // Run Global Setup before tests
  globalSetup: './tests/global.setup',

  // Global Timeout
  timeout: 60 * 1000,

  expect: {
    timeout: 10 * 1000,
  },

  // Parallel Execution
  fullyParallel: false,
  workers: 1,

  retries: process.env.CI ? 2 : 1,

  forbidOnly: !!process.env.CI,

  // Reports
  reporter: [
    ['list'],
    ['html', { outputFolder: 'reports/html-report', open: 'never' }],
    ['json', { outputFile: 'reports/json-report/results.json' }],
    ['junit', { outputFile: 'reports/junit/results.xml' }]
  ],

  use: {
    baseURL: process.env.BASE_URL || 'https://www.saucedemo.com',

    viewport: {
      width: 1280,
      height: 720
    },

    ignoreHTTPSErrors: true,

    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on',

    actionTimeout: 15000,
    navigationTimeout: 30000,

    extraHTTPHeaders: {
      'Accept-Language': 'en-US,en;q=0.9'
    }
  },

  outputDir: 'reports/test-artifacts',

  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],

        // Uses auth.json created by global.setup.ts
        storageState: path.resolve(__dirname, 'auth.json')
      }
    }
  ]

});