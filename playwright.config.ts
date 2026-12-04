import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  reporter: 'list',

  use: {
    baseURL: 'http://localhost:4300',
    locale: 'fr-FR',
    // Un clic impossible échoue en 5 s : on n'attend pas 30 s devant le public.
    actionTimeout: 5_000,
  },

  // Les deux projets utilisent Chromium : un seul navigateur à installer.
  projects: [
    { name: 'ordinateur', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],

  // Playwright démarre la boutique tout seul, et réutilise celle qui tourne déjà.
  webServer: {
    command: 'node server.mjs',
    url: 'http://localhost:4300',
    reuseExistingServer: true,
  },
});
