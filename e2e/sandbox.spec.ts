import { expect, test } from '@playwright/test'
import { openPlayground, output, preview, replaceCode } from './playground-helpers'

// Each attempt logs "name: blocked" or "name: ALLOWED". Learner code must never reach the app.
const attempts = `
const log = (name: string, allowed: boolean) => console.log(name + ': ' + (allowed ? 'ALLOWED' : 'blocked'))
const tryIt = async (name: string, attempt: () => unknown) => {
  try { log(name, Boolean(await attempt())) } catch { log(name, false) }
}
const loads = (url: string) => new Promise<boolean>((done) => { const img = new Image(); img.onload = () => done(true); img.onerror = () => done(false); img.src = url })
const opens = (url: string) => new Promise<boolean>((done) => { const ws = new WebSocket(url); ws.onopen = () => done(true); ws.onerror = () => done(false) })
const database = () => new Promise<boolean>((done) => { const request = indexedDB.open('patternlab'); request.onsuccess = () => done(true); request.onerror = () => done(false) })

export function App() {
  return <p>Probing</p>
}

void (async () => {
  await tryIt('read the app page', () => parent.document.title)
  await tryIt('read the app storage', () => parent.localStorage.getItem('pl-theme') ?? 'empty')
  await tryIt('use local storage', () => { localStorage.setItem('x', '1'); return true })
  await tryIt('use IndexedDB', database)
  await tryIt('read cookies', () => { void document.cookie; return true })
  await tryIt('fetch from the app', async () => (await fetch('/')).ok)
  await tryIt('fetch from another site', async () => (await fetch('https://example.com')).ok)
  await tryIt('load an image from the app', () => loads('/icon.svg'))
  await tryIt('open a WebSocket', () => opens('ws://localhost:3210'))
  await tryIt('open a window', () => window.open('/settings'))
  await tryIt('navigate the app', () => { top!.location.href = '/settings'; return true })
  console.log('done')
})()
`

test('learner code cannot reach the app, its data or the network', async ({ page }) => {
  await openPlayground(page)
  await page.evaluate(() => localStorage.setItem('pl-theme', 'dark'))
  await replaceCode(page, attempts)
  await expect(output(page)).toContainText('done', { timeout: 15_000 })
  const lines = (await output(page).getByRole('listitem').allTextContents()).filter((line) => line.includes(': '))
  expect(lines.length).toBe(11)
  expect(lines.filter((line) => line.includes('ALLOWED'))).toEqual([])
  expect(page.url()).toMatch(/\/patterns\/compound-components\/playground$/)
  expect(page.context().pages()).toHaveLength(1)
})

test('learner code cannot send the preview to another site', async ({ page }) => {
  await openPlayground(page)
  await replaceCode(page, "export function App() { return <p>Leaving</p> }\nsetTimeout(() => { location.href = 'https://example.com/' }, 100)")
  await page.waitForTimeout(1500)
  expect(page.frames().some((frame) => frame.url().includes('example.com'))).toBe(false)
  expect(page.url()).toMatch(/\/playground$/)
})

test('an endless loop is stopped with an explanation', async ({ page }) => {
  await openPlayground(page)
  await replaceCode(page, 'export function App() {\n  let n = 0\n  while (true) n++\n  return <p>{n}</p>\n}')
  await expect(output(page)).toContainText('A loop ran for more than a second', { timeout: 15_000 })
  await replaceCode(page, 'export function App() { return <p>Recovered</p> }')
  await expect(preview(page).getByText('Recovered')).toBeVisible({ timeout: 10_000 })
})

test('code that hangs is stopped, saved and paused, and the app keeps working', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'Other browsers run the sandbox in the page’s own process, so a hang freezes the tab.')
  test.setTimeout(90_000)
  await openPlayground(page)
  // eval hides the loop from the loop guard, so only the watchdog can notice it.
  await replaceCode(page, "export function App() { return <p>Stuck</p> }\neval('while (true) {}')")
  await expect(page.getByText('Your code stopped responding')).toBeVisible({ timeout: 15_000 })
  await expect(page.getByRole('button', { name: 'Reload page' })).toBeVisible({ timeout: 30_000 })
  await page.getByRole('button', { name: 'Reload page' }).click()
  await expect(page.getByText('Running is paused')).toBeVisible({ timeout: 20_000 })
  await expect(page.getByText('Saved in this browser')).toBeVisible()
  await replaceCode(page, 'export function App() { return <p>Fixed</p> }')
  await page.getByRole('button', { name: 'Run', exact: true }).click()
  await expect(preview(page).getByText('Fixed')).toBeVisible({ timeout: 20_000 })
})
