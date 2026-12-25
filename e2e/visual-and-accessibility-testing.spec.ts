import { createServer, type Server } from 'node:http'
import type { AddressInfo } from 'node:net'
import { resolve } from 'node:path'
import { expect, test } from '@playwright/test'
import { runSamples, samplePage } from './sample-helpers'

// The Playwright samples of the lesson run here as they are written, against its box office and against broken ones.

// Each test starts Playwright and a browser several times: up to 46 s alone, and more than three times as long beside the whole suite.
test.describe.configure({ mode: 'serial', timeout: 180_000 })
const samples = resolve('src/content/lessons/visual-and-accessibility-testing/samples')

/** The box office with one change to its code. */
const boxOffice = (change: Record<string, [string, string]> = {}, seats = 12) => samplePage(samples, `import { createRoot } from 'react-dom/client'; import { BoxOffice } from './box-office'
  const left = new URLSearchParams(location.search).get('left') ?? ${seats}
  createRoot(document.getElementById('root')).render(<BoxOffice left={Number(left)} />)`, change)

let page = '', server: Server
test.beforeAll(async () => {
  server = createServer((_, answer) => answer.setHeader('content-type', 'text/html; charset=utf-8').end(page))
  await new Promise<void>((ready) => server.listen(0, '127.0.0.1', ready))
})
test.afterAll(() => { server.close() })

const run = (html: string, ...files: string[]) => {
  page = html
  return runSamples(samples, `http://127.0.0.1:${(server.address() as AddressInfo).port}`, files)
}
const all = (results: Record<string, boolean>) => [...new Set(Object.values(results))]

test('the click, the narrow screen, axe and the keyboard: right, covered, pale, and too wide', async () => {
  const names = ['pay', 'access']
  expect(all(await run(await boxOffice(), ...names))).toEqual([true])
  expect(await run(await boxOffice({ 'notice.tsx': ["inset: 'auto 0 0'", 'inset: 0'] }), 'pay')).toEqual({ 'pay: books a seat': false, 'pay: fits on a narrow screen': true })
  expect(await run(await boxOffice({ 'box-office.tsx': ['<h1>', '<h1 style={{ width: 500 }}>'] }), 'pay')).toEqual({ 'pay: books a seat': true, 'pay: fits on a narrow screen': false })
  expect(await run(await boxOffice({ 'notice.tsx': ['#222', '#ccc'] }), 'access')).toEqual({ 'access: axe finds no fault': false, 'access: books a seat with the keyboard': true })
})

test('axe says nothing about a div, and the keyboard does', async () => {
  const div = await boxOffice({ 'box-office.tsx': ['button', 'div'] })
  expect(await run(div, 'mistake-axe-wrong', 'mistake-axe-right')).toEqual({
    'mistake-axe-wrong: the box office is accessible': true,
    'mistake-axe-right: axe finds no fault in the box office': true, 'mistake-axe-right: Pay is a button that the Tab key reaches': false,
  })
})

test('pictures: the first run fails, the second passes, and then each change is found or not', async () => {
  const names = ['picture', 'recap', 'mistake-page-wrong', 'mistake-page-right', 'mistake-loose-wrong', 'mistake-loose-right', 'question-spot']
  const right = await boxOffice()
  expect(all(await run(right, ...names))).toEqual([false])
  expect(all(await run(right, ...names))).toEqual([true])

  const part = 'mistake-page-right: Pay looks right', whole = 'mistake-page-wrong: Pay looks right', loose = 'mistake-loose-wrong: the page looks right', strict = 'mistake-loose-right: the page looks right'
  expect(await run(await boxOffice({}, 11), ...names)).toEqual({
    'picture: Pay, while there are seats': true, 'picture: Pay, when all is sold out': true, 'picture: the page, whatever the number of seats': true,
    'recap: a seat can be booked, and it looks right': true,
    [whole]: false, [part]: true, [loose]: true, [strict]: true, 'question-spot: the box office looks right': false,
  })
  const red = await run(await boxOffice({ 'box-office.tsx': ["background: '#1f5fd6'", "background: '#c62828'"] }), ...names)
  expect([red[part], red[whole], red[strict], red[loose], red['picture: Pay, while there are seats']]).toEqual([false, false, false, true, false])
  const oneStep = await run(await boxOffice({ 'box-office.tsx': ["background: '#1f5fd6'", "background: '#1f5fd7'"] }), 'picture')
  expect(all(oneStep)).toEqual([true])
})
