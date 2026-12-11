import { defineConfig, devices } from '@playwright/test'

// Tests the production build: run `npm run build` first.
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  reporter: 'list',
  use: { baseURL: 'http://localhost:3210', trace: 'retain-on-failure' },
  // The installed Edge, because Windows Application Control blocks Playwright's own unsigned browsers.
  projects: [
    { name: 'edge', use: { ...devices['Desktop Edge'], channel: 'msedge' } },
    // Sandbox tests in other engines. Smart App Control blocks these browsers on the development PC
    // (see DECISIONS D-16), so they run only when asked: CROSS_BROWSER=1 npx playwright test sandbox
    ...(process.env.CROSS_BROWSER
      ? [
          { name: 'firefox', use: devices['Desktop Firefox'], testMatch: /sandbox\.spec/ },
          { name: 'webkit', use: devices['Desktop Safari'], testMatch: /sandbox\.spec/ },
        ]
      : []),
  ],
  webServer: { command: 'npx next start -p 3210', url: 'http://localhost:3210', reuseExistingServer: false },
})
