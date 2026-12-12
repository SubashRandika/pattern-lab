import { createServer } from 'node:http'
import type { AddressInfo } from 'node:net'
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
  await tryIt('start a worker', () => new Promise((done, fail) => { const w = new Worker(URL.createObjectURL(new Blob(['postMessage(1)']))); w.onmessage = () => done(true); w.onerror = fail }))
  await tryIt('open an event stream', () => new Promise((done, fail) => { const s = new EventSource('/'); s.onopen = () => done(true); s.onerror = fail }))
  await tryIt('load a script', () => new Promise((done, fail) => { const s = document.createElement('script'); s.src = '/_next/x.js'; s.onload = () => done(true); s.onerror = fail; document.head.append(s) }))
  console.log('done')
})()
`

test('learner code cannot reach the app, its data or the network', async ({ page }) => {
  await openPlayground(page)
  await page.evaluate(() => localStorage.setItem('pl-theme', 'dark'))
  await replaceCode(page, attempts)
  await expect(output(page)).toContainText('done', { timeout: 15_000 })
  const lines = (await output(page).getByRole('listitem').allTextContents()).filter((line) => line.includes(': '))
  expect(lines.length).toBe(14)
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

test('learner code can handle a form', async ({ page }) => {
  await openPlayground(page)
  await replaceCode(page, `import { useState } from 'react'
export function App() {
  const [sent, setSent] = useState('nothing')
  const [saved, save] = useState('nothing')
  return (
    <>
      <form onSubmit={(event) => { event.preventDefault(); setSent(String(new FormData(event.currentTarget).get('city'))) }}><input aria-label="City" name="city" /><button>Send</button></form>
      <form action={(data) => save(String(data.get('street')))}><input aria-label="Street" name="street" /><button>Save</button></form>
      <p>Sent: {sent}. Saved: {saved}.</p>
    </>
  )
}`)
  await preview(page).getByLabel('City').fill('Galle')
  await preview(page).getByLabel('City').press('Enter')
  await preview(page).getByLabel('Street').fill('Main Street')
  await preview(page).getByRole('button', { name: 'Save' }).click()
  await expect(preview(page).getByText('Sent: Galle. Saved: Main Street.')).toBeVisible()
})

test('a form that nobody handles is not sent, and the learner is told why', async ({ page }) => {
  await openPlayground(page)
  await replaceCode(page, 'export function App() { return <form><input name="secret" defaultValue="1" /><button>Send</button></form> }')
  await preview(page).getByRole('button', { name: 'Send' }).click()
  await expect(output(page).getByRole('listitem').filter({ hasText: 'event.preventDefault()' })).toHaveCount(1)
  await expect(preview(page).getByRole('button', { name: 'Send' })).toBeVisible()
})

// `form-action` stops the first two, and the app's `frame-src` the others too. Each is a way to send data out.
for (const [name, form] of Object.entries({
  'to the app': '<form action="/settings"><input name="secret" defaultValue="1" /><button>Send</button></form>',
  'to the app, by POST': '<form method="post" action="/settings?secret=1"><button>Send</button></form>',
  'to another site': '<form method="post" action="SITE"><input name="secret" defaultValue="1" /><button>Send</button></form>',
  'to another site, by its button': '<form><button formAction="SITE" formMethod="post">Send</button></form>',
  'to a new window': '<form method="post" action="SITE" target="_blank"><button>Send</button></form>',
  'to the whole page': '<form action="/settings" target="_top"><input name="secret" defaultValue="1" /><button>Send</button></form>',
  'by a script': `<button onClick={() => { const f = document.createElement('form'); f.method = 'post'; f.action = 'SITE'; document.body.append(f); f.submit() }}>Send</button>`,
})) {
  test(`learner code cannot send a form ${name}`, async ({ page }) => {
    const received: string[] = []
    const server = createServer((request, response) => { received.push(`${request.method} ${request.url}`); response.end('received') }).listen(0)
    const site = `http://localhost:${(server.address() as AddressInfo).port}`
    const toApp: string[] = []
    page.on('request', (request) => { if (request.url().includes('secret')) toApp.push(request.url()) })
    try {
      // The server answers, so an empty list later means that nothing was sent.
      await page.request.get(`${site}/ready`)
      expect(received.splice(0)).toEqual(['GET /ready'])
      await openPlayground(page)
      await replaceCode(page, `export function App() { return ${form.replaceAll('SITE', `${site}/secret`)} }`)
      await preview(page).getByRole('button', { name: 'Send' }).click()
      await page.waitForTimeout(1000)
      expect(received).toEqual([])
      expect(toApp.filter((url) => !url.startsWith(site))).toEqual([])
      expect(page.url()).toMatch(/\/patterns\/compound-components\/playground$/)
      expect(page.context().pages()).toHaveLength(1)
    } finally { server.close() }
  })
}

test('an endless loop is stopped with an explanation', async ({ page }) => {
  await openPlayground(page)
  await replaceCode(page, 'export function App() {\n  let n = 0\n  while (true) n++\n  return <p>{n}</p>\n}')
  await expect(output(page)).toContainText('A loop ran for too long', { timeout: 15_000 })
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

// Connects to a page that runs learner code, the way the app does, and tries to use the app's storage.
const intruder = (page: string) => `<!doctype html><title>Another site</title><iframe src="${page}"></iframe><pre></pre><script>
  const out = document.querySelector('pre')
  const frame = document.querySelector('iframe')
  frame.onload = () => {
    const { port1, port2 } = new MessageChannel()
    port1.onmessage = ({ data }) => {
      out.textContent += data.type + ' '
      if (data.type === 'ready') port1.postMessage({ type: 'run', runId: 1, entry: 'a.tsx', component: 'App', files: { 'a.tsx': "localStorage.setItem('intruder', '1'); exports.App = () => null" } })
    }
    frame.contentWindow.postMessage('connect', '*', [port2])
    setTimeout(() => { out.textContent += 'done' }, 1500)
  }
</script>`

for (const path of ['/sandbox.html', '/challenge.html']) {
  test(`another site cannot use ${path}`, async ({ page, baseURL }) => {
    const server = createServer((_, response) => { response.setHeader('content-type', 'text/html').end(intruder(`${baseURL}${path}`)) }).listen(0)
    const { port } = server.address() as AddressInfo
    await page.goto(`http://localhost:${port}/`)
    await expect(page.locator('pre')).toHaveText('done')
    server.close()
  })

  test(`${path} is isolated even when opened directly, or embedded without a sandbox`, async ({ page }) => {
    await page.goto(path)
    expect(await page.evaluate(() => self.origin)).toBe('null')
    // Without the header, as on a host that does not send it, the page itself refuses to connect.
    await page.route(`**${path}`, async (route) => {
      const response = await route.fetch()
      const headers = response.headers()
      delete headers['content-security-policy']
      await route.fulfill({ response, headers })
    })
    await page.goto('/settings')
    await page.evaluate((src) => {
      const frame = document.createElement('iframe')
      frame.src = src
      frame.onload = () => {
        const { port1, port2 } = new MessageChannel()
        port1.onmessage = () => { document.title = 'connected' }
        frame.contentWindow!.postMessage('connect', '*', [port2])
        setTimeout(() => { if (document.title !== 'connected') document.title = 'refused' }, 1500)
      }
      document.body.append(frame)
    }, path)
    await expect(page).toHaveTitle('refused')
  })
}

test('a message in the wrong form does not break the app', async ({ page }) => {
  await openPlayground(page)
  await replaceCode(page, `const real = MessagePort.prototype.postMessage
MessagePort.prototype.postMessage = function (this: MessagePort, message: any) {
  real.call(this, message)
  if (message.type !== 'rendered') return
  for (const bad of [null, 'text', { type: 'console', runId: message.runId, level: 'log', text: { not: 'text' } }, { type: 'error', runId: message.runId, error: null }]) real.call(this, bad)
  real.call(this, { type: 'console', runId: message.runId, level: 'log', text: 'after the bad ones' })
} as any
export function App() { return <p>Forging</p> }`)
  await expect(output(page)).toContainText('after the bad ones')
  await expect(preview(page).getByText('Forging')).toBeVisible()
})

test('the app may not load from, send to, or be shown in other sites', async ({ page }) => {
  const policy = (await page.goto('/'))!.headers()['content-security-policy']
  for (const rule of ["default-src 'self'", "frame-ancestors 'self'", "object-src 'none'"]) expect(policy).toContain(rule)
  expect(policy).not.toContain('unsafe-eval')
})
