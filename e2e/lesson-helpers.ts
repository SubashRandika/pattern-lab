import { expect, type Page } from '@playwright/test'
import { topics } from '../src/content/topics'

/** What the library says about the number of lessons in a category. */
export function countIn(category: string) {
  const count = topics.filter((t) => t.category === category).length
  return count === 1 ? '1 pattern' : `${count} patterns`
}

/** Opens the menu of lesson sections and returns its list. */
export async function openSections(page: Page) {
  const nav = page.getByRole('navigation', { name: 'Lesson sections' })
  await page.getByRole('button', { name: /lesson sections/i }).click()
  await expect(nav).toBeVisible()
  return nav
}

export async function closeSections(page: Page) {
  await page.keyboard.press('Escape')
  await expect(page.getByRole('navigation', { name: 'Lesson sections' })).toBeHidden()
}
