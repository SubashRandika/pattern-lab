import { expect, test, type Page } from '@playwright/test'
import { openPlayground, preview, replaceCode } from './playground-helpers'

const card = (page: Page) => page.getByRole('main').getByRole('status')

test('a saved light theme is applied before the page is drawn', async ({ page }) => {
  await page.goto('/settings')
  await page.getByRole('main').getByRole('button', { name: 'Switch to light theme' }).click()
  // Block the app's scripts: only the inline startup script can set the theme now.
  await page.route('**/_next/static/**/*.js', (route) => route.abort())
  await page.reload({ waitUntil: 'domcontentloaded' })
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
})

test('activity is saved and survives a reload', async ({ page }) => {
  await page.goto('/settings')
  await expect(card(page)).toHaveText('Nothing saved yet.')
  await page.goto('/patterns/render-props/discover')
  await page.getByRole('link', { name: 'Next section' }).click()
  await expect(page).toHaveURL(/concept/)
  await page.getByRole('link', { name: 'Settings' }).click()
  await expect(card(page)).toHaveText('2 activities saved in this browser.')
  await page.reload()
  await expect(card(page)).toHaveText('2 activities saved in this browser.')
})

test('a corrupt record does not break the app', async ({ page }) => {
  await page.goto('/patterns/render-props/discover')
  await page.getByRole('link', { name: 'Settings' }).click()
  await expect(card(page)).toHaveText('1 activity saved in this browser.')
  await page.evaluate(() => new Promise<void>((resolve, reject) => {
    const open = indexedDB.open('patternlab')
    open.onsuccess = () => {
      const tx = open.result.transaction('evidence', 'readwrite')
      tx.objectStore('evidence').put({ id: 'broken', v: 1, type: 'nonsense' })
      tx.oncomplete = () => { open.result.close(); resolve() }
      tx.onerror = () => reject(tx.error)
    }
  }))
  await page.reload()
  await expect(card(page)).toContainText('1 activity saved in this browser.')
  await expect(card(page)).toContainText('1 saved record could not be read')
})

test('the app works without storage, and says so', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(window, 'indexedDB', { value: undefined }))
  await page.goto('/settings')
  await expect(card(page)).toContainText('not allowing storage')
})

test('two tabs see each other’s progress', async ({ page, context }) => {
  await page.goto('/settings')
  await expect(card(page)).toHaveText('Nothing saved yet.')
  const other = await context.newPage()
  await other.goto('/patterns/render-props/discover')
  await other.getByRole('button', { name: 'I understand this' }).click()
  await expect(card(page)).toHaveText('2 activities saved in this browser.')
})

test('the last change to the code is kept when the page is closed at once', async ({ page, context }) => {
  await openPlayground(page)
  await replaceCode(page, 'export function App() { return <p>Just pasted</p> }')
  await page.close()
  const again = await context.newPage()
  await openPlayground(again)
  await expect(preview(again).getByText('Just pasted')).toBeVisible()
})

test('progress is kept when the page is reloaded before a slow database has saved it', async ({ page }) => {
  await page.goto('/patterns/render-props/discover')
  const done = page.getByRole('button', { name: 'I understand this' })
  await expect(done).toBeVisible()
  await page.evaluate(() => { IDBFactory.prototype.open = () => new EventTarget() as IDBOpenDBRequest }) // never answers
  await done.click()
  await expect(page.getByText('Section completed')).toBeVisible()
  await page.reload()
  await expect(page.getByText('Section completed')).toBeVisible()
  await page.goto('/settings')
  await expect(card(page)).toHaveText('2 activities saved in this browser.')
})
