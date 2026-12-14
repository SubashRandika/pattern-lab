import { expect, type Page } from '@playwright/test'
import { topics } from '../src/content/topics'

/** What the library says about the number of lessons in a category. */
const counted = (count: number) => (count === 1 ? '1 pattern' : `${count} patterns`)

export function countIn(category: string) {
  return counted(topics.filter((t) => t.category === category).length)
}

/** How many lessons a search finds. It looks at the title, the summary and the other names. */
export function countFor(search: string) {
  return counted(topics.filter((t) => [t.title, t.summary, ...t.aliases].join(' ').toLowerCase().includes(search)).length)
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
