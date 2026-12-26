import { defineConfig } from '@playwright/test';
import base from './playwright.config.ts';

const size = { width: 1280, height: 720 };

export default defineConfig({
  ...base,
  testDir: './demo',
  testMatch: '**/*.demo.ts',
  outputDir: './demo-results',
  reporter: 'list',
  use: {
    ...base.use,
    viewport: size,
    video: { mode: 'on', size },
    trace: 'off',
  },
});
