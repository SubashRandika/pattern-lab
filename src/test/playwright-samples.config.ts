import { defineConfig, devices } from '@playwright/test'

/** Runs a lesson's own Playwright samples, started by a browser test of that lesson. Not part of `npm run test:e2e`. */
export default defineConfig({
  testDir: process.env.SAMPLES_DIR,
  testMatch: '*.spec.ts',
  outputDir: `${process.env.SAMPLES_OUT}/results`,
  snapshotPathTemplate: `${process.env.SAMPLES_OUT}/pictures/{testFileName}/{arg}{ext}`,
  reporter: 'json',
  workers: 2,
  timeout: 10_000,
  expect: { timeout: 2000 },
  use: { ...devices['Desktop Edge'], channel: 'msedge', baseURL: process.env.SAMPLES_URL, actionTimeout: 1500 },
})
