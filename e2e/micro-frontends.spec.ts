import { createServer } from 'node:http'
import type { AddressInfo } from 'node:net'
import { gzipSync } from 'node:zlib'
import { expect, test, type Page } from '@playwright/test'
import { build } from 'esbuild'

// The apps of the lesson, each built alone and served from an address of its own. They meet in the browser.

const samples = 'src/content/lessons/micro-frontends/samples'
type Change = [from: string, to: string]

/** One build. `shared` leaves React out of it, so that the import map of the page decides. */
async function bundle(entry: string, { shared = false, change }: { shared?: boolean; change?: Change } = {}) {
  const { outputFiles } = await build({
    stdin: { contents: entry, resolveDir: samples, loader: 'tsx' }, logLevel: 'error',
    bundle: true, write: false, minify: true, format: 'esm', jsx: 'automatic', define: { 'process.env.NODE_ENV': '"production"' },
    external: shared ? ['react', 'react/jsx-runtime', 'react-dom/client'] : [],
  })
  const code = outputFiles[0]!.text
  if (change && !code.includes(change[0])) throw new Error(`No ${change[0]} in the bundle`)
  return change ? code.replaceAll(...change) : code
}

/** One React for all. Its three modules come from one build, because they have to share the copy as well. */
const sharedReact = () => bundle(`
  import * as react from 'react'; import * as jsx from 'react/jsx-runtime'; import * as dom from 'react-dom/client'
  export const { useState, useEffect, useEffectEvent, useRef, useContext, createContext, lazy, Suspense, StrictMode, use } = react
  export const { jsx: jsx_, jsxs: jsxs_, Fragment } = jsx
  export const { createRoot } = dom
`)
const importMap = {
  react: 'https://react.example/react.js',
  'react/jsx-runtime': `data:text/javascript,export { jsx_ as jsx, jsxs_ as jsxs, Fragment } from 'https://react.example/react.js'`,
  'react-dom/client': 'https://react.example/react.js',
}

const cors = { 'access-control-allow-origin': '*' }
const serve = (page: Page, url: string, body: string) =>
  page.route(url, (route) => route.fulfill({ contentType: 'text/javascript', headers: cors, body }))

async function openShip(page: Page, code: string, map?: object) {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await serve(page, 'https://ship.example/app.js', code)
  await page.route('https://ship.example/', (route) => route.fulfill({
    contentType: 'text/html',
    body: `<!doctype html><html lang="en"><title>Ship</title>${map ? `<script type="importmap">${JSON.stringify({ imports: map })}</script>` : ''}<div id="root"></div><script type="module" src="/app.js"></script></html>`,
  }))
  await page.goto('https://ship.example/')
  return errors
}

const ship = `
  import { StrictMode } from 'react'
  import { createRoot } from 'react-dom/client'
  import { VoyagePage } from './voyage-page'
  const root = createRoot(document.getElementById('root'))
  window.show = (guest) => root.render(<StrictMode><VoyagePage guest={guest} /></StrictMode>)
  window.leave = () => root.unmount()
  window.show('Ida')
`
const show = (page: Page, guest: string) => page.evaluate((name) => (window as unknown as { show: (guest: string) => void }).show(name), guest)
const restaurantUrl = 'https://restaurant.example/part.js', excursionsUrl = 'https://excursions.example/part.js'
const restaurant = (change?: Change) => bundle(`export { mount } from './restaurant/part'`, change && { change })
const excursions = () => bundle(`export { mount } from './excursions/part'`)

test('two parts with their own builds work on one page, and keep their state when the page changes', async ({ page }) => {
  await serve(page, restaurantUrl, await restaurant())
  await serve(page, excursionsUrl, await excursions())
  const errors = await openShip(page, await bundle(ship))
  await page.getByRole('button', { name: 'One more person' }).click()
  await show(page, 'Bo')
  await expect(page.getByText('A table for Bo and 2 more')).toBeVisible()
  await page.getByRole('button', { name: 'Book a table' }).click()
  await page.getByRole('button', { name: 'Harbour tour for Bo' }).click()
  await expect(page.getByRole('listitem')).toHaveText(['Dinner for 3 at 19:30', 'Harbour tour at 10:00'])
  // The booking has changed the page. The part still has three people.
  await expect(page.getByText('A table for Bo and 2 more')).toHaveCount(1)
  await page.evaluate(() => (window as unknown as { leave: () => void }).leave())
  await expect(page.getByRole('button')).toHaveCount(0)
  expect(errors).toEqual([])
})

test('a part that is down leaves the page alone, and comes back without a reload', async ({ page }) => {
  await page.route(restaurantUrl, (route) => route.abort())
  await serve(page, excursionsUrl, await excursions())
  await openShip(page, await bundle(ship))
  await expect(page.getByRole('alert')).toContainText('Restaurant: not available at the moment.')
  await expect(page.getByText('Cabin of Ida: 7012, towards the bow')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Harbour tour for Ida' })).toBeVisible()
  await page.unroute(restaurantUrl)
  await serve(page, restaurantUrl, await restaurant())
  await page.getByRole('button', { name: 'Try again' }).click()
  await expect(page.getByText('A table for Ida and 1 more')).toBeVisible()
  await expect(page.getByRole('alert')).toHaveCount(0)
})

test('a part that throws while it draws tells the page', async ({ page }) => {
  await serve(page, restaurantUrl, await bundle(`
    import { createRoot } from 'react-dom/client'
    import { mount as real } from './restaurant/part'
    export const mount = (element, props, onError) => {
      const part = real(element, { guest: {}, onBooked() {} }, (error) => { window.told = String(error); onError(error) })
      window.mounted = true // so the error came later, while React was drawing
      return part
    }
  `))
  await serve(page, excursionsUrl, await excursions())
  await openShip(page, await bundle(ship))
  await expect(page.getByRole('alert')).toContainText('Restaurant')
  await expect(page.getByRole('button', { name: 'Harbour tour for Ida' })).toBeVisible()
  const { mounted, told } = await page.evaluate(() => {
    const { mounted, told } = window as unknown as { mounted: boolean; told: string }
    return { mounted, told }
  })
  expect(mounted).toBe(true)
  expect(told).toContain('Minified React error #31')
})

test('an error boundary of the page does not catch what a part throws while it draws', async ({ page }) => {
  await openShip(page, await bundle(`
    import { Component, useEffect, useRef } from 'react'
    import { createRoot } from 'react-dom/client'
    import { mount } from './restaurant/part'
    class Boundary extends Component {
      state = { failed: false }
      static getDerivedStateFromError() { return { failed: true } }
      render() { return this.state.failed ? <p>Caught by the page</p> : this.props.children }
    }
    function Place({ guest }) {
      const box = useRef(null)
      useEffect(() => { mount(box.current, { guest, onBooked() {} }, () => { window.told = true }) }, [guest])
      return <div ref={box} />
    }
    const Own = ({ guest }) => <p>{guest}</p>
    window.root = createRoot(document.getElementById('root'))
    window.root.render(<Boundary><p>The page</p><Place guest={{}} /></Boundary>)
    window.own = () => window.root.render(<Boundary><Own guest={{}} /></Boundary>)
  `))
  await page.waitForFunction(() => (window as unknown as { told: boolean }).told)
  await expect(page.getByText('The page')).toBeVisible()
  await expect(page.getByText('Caught by the page')).toHaveCount(0)
  // The same mistake in a component of the page itself is caught.
  await page.evaluate(() => (window as unknown as { own: () => void }).own())
  await expect(page.getByText('Caught by the page')).toBeVisible()
})

test('a server has to allow the address of the page', async ({ page }) => {
  // A real server, because Playwright adds the header to every answer that it makes up. The two names of this computer are two addresses.
  const files: Record<string, string> = { '/part.js': await excursions() }
  let headers: Record<string, string> = {}
  const server = createServer(({ url }, response) => {
    response.writeHead(200, { 'content-type': url === '/' ? 'text/html' : 'text/javascript', ...(url === '/part.js' && headers) })
    response.end(files[url!])
  })
  await new Promise<void>((done) => { server.listen(0, done) })
  const { port } = server.address() as AddressInfo
  files['/'] = '<!doctype html><html lang="en"><title>Ship</title><div id="root"></div><script type="module" src="/app.js"></script></html>'
  files['/app.js'] = await bundle(`
    import { createRoot } from 'react-dom/client'
    import { Remote } from './remote'
    const day = { guest: 'Ida', onBooked() {} }
    createRoot(document.getElementById('root')).render(<Remote name="Excursions" url="http://127.0.0.1:${port}/part.js" props={day} />)
  `)
  try {
    await page.goto(`http://localhost:${port}/`)
    await expect(page.getByRole('alert')).toContainText('Excursions')
    headers = cors
    await page.getByRole('button', { name: 'Try again' }).click()
    await expect(page.getByRole('button', { name: 'Harbour tour for Ida' })).toBeVisible()
  } finally {
    server.closeAllConnections()
    server.close()
  }
})

const lazyShip = `
  import { createRoot } from 'react-dom/client'
  import { VoyagePage } from './page-2'
  createRoot(document.getElementById('root')).render(<VoyagePage guest="Ida" onBooked={() => {}} />)
`
const tablesUrl = 'https://restaurant.example/tables.js', tables = `export { Tables } from './restaurant/tables'`

test('a component with another React takes the whole page down, and so does a server that is down', async ({ page, context }) => {
  await serve(page, tablesUrl, await bundle(tables))
  const errors = await openShip(page, await bundle(lazyShip))
  await expect.poll(() => errors.join()).toContain("Cannot read properties of null (reading 'useState')")
  await expect(page.locator('#root')).toBeEmpty()

  const second = await context.newPage()
  await second.route(tablesUrl, (route) => route.abort())
  const more = await openShip(second, await bundle(lazyShip))
  await expect.poll(() => more.join()).toContain('Failed to fetch dynamically imported module')
  await expect(second.locator('#root')).toBeEmpty()
})

test('with one React for both, the component works, and sees the context of the page', async ({ page }) => {
  await serve(page, 'https://react.example/react.js', await sharedReact())
  await serve(page, 'https://restaurant.example/menu.js', await bundle(`
    import { useContext, useState } from 'react'
    export function Menu() { const [name] = useState('Menu'); return <p>{name} in {useContext(window.Language)}</p> }
  `, { shared: true }))
  const errors = await openShip(page, await bundle(`
    import { createContext } from 'react'
    import { createRoot } from 'react-dom/client'
    const Language = createContext('English')
    window.Language = Language
    const url = 'https://restaurant.example/menu.js'
    import(url).then(({ Menu }) => createRoot(document.getElementById('root')).render(<Language value="German"><Menu /></Language>))
  `, { shared: true }), importMap)
  await expect(page.getByText('Menu in German')).toBeVisible()
  expect(errors).toEqual([])
})

test('the size of a part, with and without a React of its own', async () => {
  const size = async (shared: boolean) => gzipSync(await bundle(`export { mount } from './restaurant/part'`, { shared })).length / 1024
  const [own, without] = [await size(false), await size(true)]
  expect(own).toBeGreaterThan(50)
  expect(own).toBeLessThan(80)
  expect(without).toBeLessThan(1)
})

test('a style without a name of its own reaches the parts of others. A shadow root keeps it in', async ({ page }) => {
  const color = (name: string) => page.getByRole('button', { name }).evaluate((button) => getComputedStyle(button).backgroundColor)
  const green = 'rgb(0, 100, 0)'
  const draw = async (file: string, shadow = false) => {
    await openShip(page, await bundle(`
      import { createRoot } from 'react-dom/client'
      import { Tables } from './${file}'
      import { mount } from './excursions/part'
      const root = document.getElementById('root')
      const [one, two] = [document.createElement('div'), document.createElement('div')]
      root.append(one, two)
      createRoot(${shadow ? "one.attachShadow({ mode: 'open' })" : 'one'}).render(<Tables />)
      mount(two, { guest: 'Ida', onBooked() {} })
    `))
    return [await color('Book a table'), await color('Harbour tour for Ida')]
  }
  expect(await draw('mistake-style-wrong')).toEqual([green, green])
  const [book, tour] = await draw('mistake-style-right')
  expect(book).toBe(green)
  expect(tour).not.toBe(green)
  const [inside, outside] = await draw('mistake-style-wrong', true)
  expect(inside).toBe(green)
  expect(outside).not.toBe(green)
})

test('a frame is heard only when the message comes from the bank, and the question listens to anybody', async ({ page }) => {
  await page.route('https://bank.example/form', (route) => route.fulfill({ contentType: 'text/html', body: `<button onclick="parent.postMessage('paid', 'https://ship.example')">Pay</button>` }))
  const heard = () => page.evaluate(() => (window as unknown as { heard: number }).heard)
  const open = async (file: string, name: string) => {
    await openShip(page, await bundle(`
      import { createRoot } from 'react-dom/client'
      import { ${name} } from './${file}'
      window.heard = 0
      createRoot(document.getElementById('root')).render(<${name} onPaid={() => { window.heard += 1 }} />)
    `))
    await expect(page.frameLocator('iframe').getByRole('button', { name: 'Pay' })).toBeVisible()
    // Not the bank: a script on the page itself.
    await page.evaluate(() => new Promise((done) => { window.addEventListener('message', () => setTimeout(done), { once: true }); window.postMessage('paid', '*') }))
  }
  await open('payment-frame', 'PaymentFrame')
  expect(await heard()).toBe(0)
  await page.frameLocator('iframe').getByRole('button', { name: 'Pay' }).click()
  await expect.poll(heard).toBe(1)
  await open('question-spot', 'Payment')
  expect(await heard()).toBe(1)
})
