// @ts-check
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  /* DO NOT run tests in parallel (UI stability) */
  fullyParallel: false,

  /* Single worker = predictable execution */
  workers: 1,

  /* No retries needed locally */
  retries: 0,

  /* HTML report */
  reporter: 'html',

  /* Shared settings */
  use: {
  trace: 'off',
  headless: false, // IMPORTANT: see browser actions
  launchOptions: {
    slowMo: 500
  }
},


  /* ONLY Chromium */
  projects: [
    {
      name: 'chromium',
      use: { browserName: 'chromium' },
    },
  ],
});
