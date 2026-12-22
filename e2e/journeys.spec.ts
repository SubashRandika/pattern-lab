import { expect, test, type Page } from '@playwright/test'
import { topics } from '../src/content/topics'
import { countFor, countIn, openSections } from './lesson-helpers'

const main = (page: Page) => page.getByRole('main')
const nextStep = (page: Page) => page.getByRole('region', { name: 'Next step' })

test('a new learner goes from the overview into a lesson, and can pick up where they stopped', async ({ page }) => {
  await page.goto('/')
  await expect(nextStep(page)).toContainText('Start here')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Tickets shows count.')
  await nextStep(page).getByRole('link', { name: 'Open the lesson' }).click()
  await page.getByRole('link', { name: 'Start the lesson' }).click()
  await expect(page).toHaveURL('/patterns/state-basics/discover')
  await page.getByRole('link', { name: 'Next section' }).click()
  await expect(page.getByRole('heading', { level: 2, name: 'Understand the concept' })).toBeVisible()
  // Going back to an earlier section counts as the latest place.
  await page.getByRole('link', { name: 'Previous' }).click()
  await expect(page.getByRole('heading', { level: 2, name: 'Discover the problem' })).toBeVisible()

  await page.goto('/')
  await expect(nextStep(page)).toContainText('You were on “Discover the problem”')
  await expect(page.getByRole('progressbar', { name: 'Patterns explored' })).toHaveAttribute('aria-valuenow', '1')
  await expect(main(page).getByText('Opened Understand the concept')).toBeVisible()
  await nextStep(page).getByRole('link', { name: 'Continue' }).click()
  await expect(page).toHaveURL('/patterns/state-basics/discover')
})

test('opening a lesson changes its status everywhere', async ({ page }) => {
  await page.goto('/patterns/render-props/concept')
  await page.getByRole('link', { name: 'Pattern Library' }).first().click()
  await expect(page.getByRole('main').getByRole('listitem').filter({ has: page.getByRole('heading', { name: 'Render Props' }) })).toContainText('Exploring')
  await page.goto('/mastery')
  await expect(page.getByRole('list', { name: 'Render Props levels' }).locator('[aria-current=step]')).toHaveText('Exploring')
  await expect(page.getByRole('list', { name: 'State Reducer levels' }).locator('[aria-current=step]')).toHaveText('Not Started')
})

test('looking at a lesson summary is not progress', async ({ page }) => {
  await page.goto('/patterns/render-props')
  await page.goto('/mastery')
  await expect(page.getByRole('list', { name: 'Render Props levels' }).locator('[aria-current=step]')).toHaveText('Not Started')
})

test('library filters live in the address and survive a reload and the back button', async ({ page }) => {
  await page.goto('/library')
  await page.getByRole('button', { name: 'Filters' }).click()
  await page.getByRole('combobox', { name: 'Difficulty' }).click()
  await page.getByRole('option', { name: 'Advanced' }).click()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('button', { name: 'Filters (1)' })).toBeVisible()
  await expect(page).toHaveURL('/library?difficulty=advanced')
  await page.getByLabel('Search patterns').pressSequentially('state reducer', { delay: 5 })
  await expect(page.getByLabel('Search patterns')).toHaveValue('state reducer')
  await expect(page).toHaveURL('/library?q=state+reducer&difficulty=advanced')
  await page.reload()
  await expect(page.getByLabel('Search patterns')).toHaveValue('state reducer')
  await expect(page.getByRole('heading', { name: 'State Reducer', exact: true })).toBeVisible()
  await page.getByRole('heading', { name: 'State Reducer', exact: true }).getByRole('link').click()
  await expect(page).toHaveURL('/patterns/state-reducer')
  await page.goBack()
  await expect(page.getByLabel('Search patterns')).toHaveValue('state reducer')
})

test('typing in the middle of the search keeps the cursor in place', async ({ page }) => {
  await page.goto('/library?q=reducer')
  const box = page.getByLabel('Search patterns')
  await expect(box).toHaveValue('reducer')
  await box.focus()
  await page.keyboard.press('Home')
  await page.keyboard.type('state ')
  await expect(box).toHaveValue('state reducer')
})

test('the menu link clears library filters', async ({ page }) => {
  await page.goto('/library?q=reducer')
  await expect(page.getByText(countFor('reducer'), { exact: true })).toBeVisible()
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Pattern Library' }).click()
  await expect(page.getByText(`${topics.length} patterns`)).toBeVisible()
  await expect(page.getByLabel('Search patterns')).toHaveValue('')
})

test('the list layout is remembered in the address', async ({ page }) => {
  await page.goto('/library')
  await page.getByRole('button', { name: 'List' }).click()
  await expect(page).toHaveURL('/library?view=list')
  await page.reload()
  await expect(page.getByRole('button', { name: 'List' })).toHaveAttribute('aria-pressed', 'true')
})

test('a card opens its lesson, and its related links open theirs', async ({ page }) => {
  await page.goto('/library')
  const card = page.getByRole('listitem').filter({ hasText: 'Let callers change' })
  await card.getByRole('link', { name: 'Render Props' }).click()
  await expect(page).toHaveURL('/patterns/render-props')
  await page.goBack()
  await card.click({ position: { x: 12, y: 12 } }) // anywhere on the card
  await expect(page).toHaveURL('/patterns/state-reducer')
})

test('lesson sections work by keyboard and by direct link', async ({ page }) => {
  await page.goto('/patterns/compound-components/mistakes')
  const nav = await openSections(page)
  await expect(nav.locator('[aria-current=page]')).toContainText('Common mistakes')
  await nav.getByRole('link', { name: /Code Playground/ }).focus()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL('/patterns/compound-components/playground')
  await expect(nav).toBeHidden()
  await openSections(page)
  await expect(nav.locator('[aria-current=page]')).toContainText('Code Playground')
})

test('lesson sections work on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 })
  await page.goto('/patterns/compound-components')
  await (await openSections(page)).getByRole('link', { name: /Visualize/ }).click()
  await expect(page).toHaveURL('/patterns/compound-components/visualize')
})

test('hiding the code panel is remembered', async ({ page }) => {
  await page.goto('/patterns/compound-components/visualize')
  await page.getByRole('button', { name: 'Hide code' }).click()
  await expect(page.getByRole('region', { name: 'Code: tabs.tsx' })).toBeHidden()
  await page.reload()
  await page.getByRole('button', { name: 'Show code' }).click()
  await expect(page.getByRole('region', { name: 'Code: tabs.tsx' })).toBeVisible()
})

test('a learning path leads to its lessons', async ({ page }) => {
  await page.goto('/paths')
  await page.getByRole('link', { name: 'Advanced React Patterns' }).click()
  await expect(page.getByRole('progressbar', { name: 'Lessons at Proficient' })).toHaveAttribute('aria-valuenow', '0')
  await main(page).getByRole('link', { name: 'Render Props' }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Render Props' })).toBeVisible()
})

for (const width of [1024, 1280, 1550]) {
  test(`every path keeps room for its title and summary, however many lessons it has, at ${width} pixels`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/paths')
    const titles = main(page).getByRole('listitem').getByRole('heading', { level: 2 })
    await expect(titles).not.toHaveCount(0)
    for (const title of await titles.all()) {
      const box = (await title.boundingBox())!
      expect(box.width, `${await title.textContent()} is squeezed`).toBeGreaterThan(260)
      expect(box.height, `${await title.textContent()} breaks into many lines`).toBeLessThan(100)
    }
  })
}

test('the overview greets the learner by name', async ({ page }) => {
  await page.goto('/settings')
  await page.getByLabel('Your name').fill('Sam')
  await page.goto('/')
  await expect(nextStep(page)).toContainText('Welcome, Sam.')
})

for (const path of ['/patterns/nothing', '/patterns/render-props/nothing', '/patterns/rules-of-react/challenge', '/paths/nothing', '/guides/nothing']) {
  test(`${path} is a friendly 404`, async ({ page }) => {
    expect((await page.goto(path))?.status()).toBe(404)
    await expect(page.getByText('This page does not exist')).toBeVisible()
  })
}

test('a category button filters the library and lives in the address', async ({ page }) => {
  await page.goto('/library')
  await page.getByRole('group', { name: 'Category' }).getByRole('button', { name: 'State', exact: true }).click()
  await expect(page).toHaveURL('/library?category=state')
  await expect(page.getByText(countIn('state'), { exact: true })).toBeVisible()
})
