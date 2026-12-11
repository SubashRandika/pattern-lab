import { expect, test } from '@playwright/test'

const url = '/patterns/compound-components'

test('the problem unfolds one request at a time', async ({ page }) => {
  await page.goto(`${url}/discover`)
  const versions = page.getByRole('group', { name: 'Versions' })
  await expect(page.getByRole('region', { name: 'Code: inbox-1.tsx' })).toBeVisible()
  await versions.getByRole('button', { name: /bold label/ }).press('Enter')
  await expect(page.getByText('the icon and the count disappear')).toBeVisible()
  await expect(page.getByRole('region', { name: 'Code: inbox-4.tsx' }).locator('mark')).toContainText('renderLabel')
})

test('each reading section has its content, and is completed by the learner', async ({ page }) => {
  await page.goto(`${url}/discover`)
  for (const [section, words] of [['discover', 'Why it gets harder'], ['concept', 'When to use it'], ['implementation', 'Copy props into the children'], ['applications', 'Design systems'], ['mistakes', 'Relying on direct children']] as const) {
    await page.goto(`${url}/${section}`)
    await expect(page.getByRole('heading', { level: 3, name: words })).toBeVisible()
    await page.getByRole('button', { name: 'I understand this' }).click()
    await expect(page.getByRole('main').getByRole('status')).toContainText('Section completed')
  }
  await page.reload()
  const nav = page.getByRole('navigation', { name: 'Lesson sections' })
  await expect(nav.getByRole('link', { name: /, completed/ })).toHaveCount(5)
  await expect(nav.getByRole('link', { name: /Discover the problem ?, completed/ })).toBeVisible()
})

test('the implementation moves from a first attempt to a real product', async ({ page }) => {
  await page.goto(`${url}/implementation`)
  await page.getByRole('tab', { name: '1. First attempt' }).focus()
  for (const file of ['context-tabs.tsx', 'tabs.tsx', 'accessible-tabs.tsx', 'field.tsx']) {
    await page.keyboard.press('ArrowRight')
    await expect(page.getByRole('region', { name: `Code: ${file}`, exact: true })).toBeVisible()
  }
})

test('opening a reading section does not complete it', async ({ page }) => {
  await page.goto(`${url}/concept`)
  await expect(page.getByRole('button', { name: 'I understand this' })).toBeVisible()
  await expect(page.getByRole('navigation', { name: 'Lesson sections' }).getByRole('link', { name: /, completed/ })).toHaveCount(0)
})

test('code is coloured, and the highlighter is not downloaded', async ({ page }) => {
  const scripts: string[] = []
  page.on('response', async (r) => { if (r.url().endsWith('.js')) scripts.push(await r.text().catch(() => '')) })
  await page.goto(`${url}/implementation`, { waitUntil: 'networkidle' })
  await expect(page.locator('pre span[style*="--code-token-keyword"]').first()).toBeVisible()
  expect(scripts.some((s) => /codeToTokens|oniguruma/i.test(s))).toBe(false)
})

for (const section of ['playground', 'assessment', 'challenge']) {
  test(`${section} says it is coming`, async ({ page }) => {
    await page.goto(`${url}/${section}`)
    await expect(page.getByText('This section is not ready yet.')).toBeVisible()
  })
}

for (const [lesson, discover, mistake] of [['render-props', 'Why not one component?', 'Using the function as a component'], ['state-reducer', 'Why it gets harder', 'Changing the state in place']] as const) {
  test(`${lesson} has its reading sections`, async ({ page }) => {
    await page.goto(`/patterns/${lesson}/discover`)
    await expect(page.getByRole('heading', { level: 3, name: discover })).toBeVisible()
    await page.getByRole('group', { name: 'Versions' }).getByRole('button').last().click()
    await expect(page.locator('figure mark').first()).toBeVisible()
    await page.goto(`/patterns/${lesson}/mistakes`)
    await expect(page.getByRole('heading', { level: 3, name: mistake })).toBeVisible()
    await page.goto(`/patterns/${lesson}/implementation`)
    await expect(page.getByRole('tab', { name: '5. Real world' })).toBeVisible()
  })
}
