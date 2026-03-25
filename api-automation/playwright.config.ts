import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  reporter: 'html',

  // 1. Дефинираме го тук (извън "use"), за да е достъпен навсякъде
  metadata: {
    apiURL: 'https://countries.trevorblades.com/'
  },

  use: {
    // 2. Тук оставяме само стандартните неща за браузъра
    baseURL: 'https://playwright.dev',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});