import { defineConfig, devices } from '@playwright/test';

// Not Astro's default port, so a running dev server never gets tested by mistake.
const url = 'http://localhost:4399';

export default defineConfig({
  testDir: './tests',
  outputDir: './test-results',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    ...devices['Desktop Chrome'],
    baseURL: url,
    trace: 'retain-on-failure',
  },
  // Builds first, so the tests never run against an old build.
  webServer: {
    command: 'npm run build && npm run preview -- --port 4399',
    url,
    reuseExistingServer: false,
  },
});
