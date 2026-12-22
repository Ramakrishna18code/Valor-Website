import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './qa',
  timeout: 30_000,
  fullyParallel: false,
  reporter: [['list'], ['json', { outputFile: 'qa-output/playwright-report.json' }]],
  use: { baseURL: 'http://127.0.0.1:4173', channel: 'chromium', trace: 'retain-on-failure', screenshot: 'only-on-failure' },
  projects: [
    { name: 'mobile-375', use: { ...devices['iPhone SE'], browserName: 'chromium' } },
    { name: 'mobile-390', use: { ...devices['iPhone 12'], browserName: 'chromium' } },
    { name: 'tablet-768', use: { viewport: { width: 768, height: 1024 }, isMobile: true } },
    { name: 'desktop-1440', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 1000 } } },
  ],
  webServer: { command: 'npx vite preview --host 127.0.0.1 --port 4173', url: 'http://127.0.0.1:4173', reuseExistingServer: true, timeout: 30_000 },
});
