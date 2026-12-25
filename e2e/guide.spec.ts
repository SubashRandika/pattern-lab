import { expect, test } from '@playwright/test'
import { countIn } from './lesson-helpers'

const url = '/guides/compound-or-configuration'
const title = 'Compound Components or configuration props?'

test('the library lists guides apart from lessons, and search and filters apply to them', async ({ page }) => {
  await page.goto('/library')
  const guides = page.getByRole('region', { name: 'Comparison guides' })
  await page.getByLabel('Search patterns').fill('configuration')
  await expect(guides.getByRole('link', { name: title })).toBeVisible()
  await page.goto('/library?category=state')
  await expect(page.getByText(countIn('state'), { exact: true })).toBeVisible()
  await expect(guides.getByRole('link', { name: 'useState or useReducer?' })).toBeVisible()
  await expect(guides.getByRole('link', { name: title })).toBeHidden()
  await page.goto('/library?category=testing')
  await expect(guides).toBeHidden()
  await page.goto('/library')
  await guides.getByRole('link', { name: title }).click()
  await expect(page).toHaveURL(url)
  await expect(page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Pattern Library' })).toHaveAttribute('aria-current', 'page')
})

test('the questions lead to a choice, by keyboard, and an answer can be changed', async ({ page }) => {
  await page.goto(url)
  await page.getByRole('button', { name: 'Yes, some pages do' }).press('Enter')
  await expect(page.getByRole('heading', { name: 'Do the parts share something that changes' })).toBeFocused()
  await page.getByRole('button', { name: 'Yes', exact: true }).press('Enter')
  await page.getByRole('button', { name: 'Yes, only a few are special' }).press('Enter')
  await expect(page.getByRole('heading', { name: 'Both, one on top of the other' })).toBeFocused()
  await expect(page.getByRole('list', { name: 'Your answers' }).getByRole('listitem')).toHaveCount(3)
  await page.getByRole('button', { name: 'Change the last answer' }).press('Enter')
  await page.getByRole('button', { name: 'No, nearly every page is different' }).press('Enter')
  await expect(page.getByRole('heading', { level: 3, name: 'Compound components' })).toBeFocused()
  await page.getByRole('button', { name: 'Start again' }).press('Enter')
  await expect(page.getByRole('heading', { name: 'Do some pages need a different layout' })).toBeFocused()
})

test('a lesson links to its guide and back, and a guide is not progress', async ({ page }) => {
  await page.goto('/patterns/compound-components')
  await page.getByRole('link', { name: title }).click()
  await expect(page).toHaveURL(url)
  await page.getByRole('link', { name: 'Compound Components', exact: true }).click()
  await expect(page).toHaveURL('/patterns/compound-components')
  await page.goto('/')
  await expect(page.getByRole('region', { name: 'Recent activity' })).toContainText('Nothing yet')
})
