import { defineConfig, devices } from '@playwright/test'

// Tests the production build: run `npm run build` first.
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  reporter: 'list',
  use: { baseURL: 'http://localhost:3210', trace: 'retain-on-failure' },
  // The installed Edge, because Windows Application Control blocks Playwright's own unsigned browsers.
  projects: [{ name: 'edge', use: { ...devices['Desktop Edge'], channel: 'msedge' } }],
  webServer: { command: 'npx next start -p 3210', url: 'http://localhost:3210', reuseExistingServer: false },
})
