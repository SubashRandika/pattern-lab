import { expect, type Page } from '@playwright/test'

export const editor = (page: Page) => page.getByRole('textbox', { name: /^Code editor/ })
export const preview = (page: Page) => page.frameLocator('iframe[title="Preview of your code"]')
export const output = (page: Page) => page.getByRole('log', { name: 'Console' })

export async function openPlayground(page: Page, lesson = 'compound-components') {
  await page.goto(`/patterns/${lesson}/playground`)
  await expect(page.getByRole('main').getByRole('status').filter({ hasText: 'Up to date' })).toBeVisible({ timeout: 15_000 })
}

/** Replaces everything in the open file, as if the learner pasted it. */
export async function replaceCode(page: Page, code: string) {
  await editor(page).click()
  await page.keyboard.press('ControlOrMeta+A')
  await page.keyboard.insertText(code)
}
