import { act, fireEvent, render, screen } from '@testing-library/react'
import type { ReactNode } from 'react'
import { renderToString } from 'react-dom/server'
import { afterEach, describe, expect, test, vi } from 'vitest'
import { renderServer } from '@/test/render-server'
import { Fold } from './samples/fold'
import HutPage1 from './samples/hut-1'
import HutPage2 from './samples/hut-2'
import HutPage from './samples/hut-page'
import { getHut } from './samples/huts'
import HutsPage from './samples/huts-page'
import ClickRight from './samples/mistake-click-right'
import ClickWrong from './samples/mistake-click-wrong'
import { RouteFold as ImportRight } from './samples/mistake-import-right'
import { RouteFold as ImportWrong } from './samples/mistake-import-wrong'
import { ShareHut as WindowRight } from './samples/mistake-window-right'
import { ShareHut as WindowWrong } from './samples/mistake-window-wrong'
import { PrintButton } from './samples/print-button'
import { NightCounter } from './samples/question-log'
import Recap from './samples/recap'
import { Height, UnitsProvider } from './samples/units'

// What Next.js does, such as which files it sends to the browser, was checked in real builds: see D-102.
afterEach(() => vi.unstubAllGlobals())

/** Runs a page on the server, and shows in the browser what arrived. */
async function visit(page: ReactNode, client: Record<string, unknown> = {}) {
  const { payload, errors, page: read } = await renderServer(page, client)
  expect(errors).toEqual([])
  render(await read())
  return payload
}
const press = (name: string) => fireEvent.click(screen.getByRole('button', { name }))
const warning = 'Take care: Loose rock after rain.'

describe('the problem', () => {
  test('1: the page reads the hut on the server, and needs no client part', async () => {
    const payload = await visit(<HutPage1 />)
    expect(screen.getByRole('heading', { name: 'Stone Hut' })).toBeInTheDocument()
    expect(screen.getByText(warning)).toBeInTheDocument()
    expect(payload).not.toContain('I[')
  })
  test('2: as a Client Component, the server can send only “Loading…”', async () => {
    expect(renderToString(<HutPage2 />)).toBe('<p>Loading…</p>')
    vi.stubGlobal('fetch', async () => Response.json(await getHut('stone')))
    render(<HutPage2 />)
    expect(await screen.findByRole('heading', { name: 'Stone Hut' })).toBeInTheDocument()
    press('The way up')
    expect(screen.getByText(warning)).toBeInTheDocument()
  })
})

describe('implementations', () => {
  test.each([['recommended', HutPage], ['recap', Recap]])('%s: the notes are made on the server, and shown by a click', async (_, Page) => {
    const payload = await visit(<Page />, { Fold })
    expect(payload).toContain('Loose rock after rain.')
    expect(screen.queryByText(warning)).not.toBeInTheDocument()
    press('The way up')
    expect(screen.getByText(warning)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'The way up' })).toHaveAttribute('aria-expanded', 'true')
  })
  test('real world: the provider changes every height, also those written by a Server Component', async () => {
    const payload = await visit(<HutsPage />, { UnitsProvider, Height })
    expect(screen.getAllByRole('listitem').map((item) => item.textContent)).toEqual(['Stone Hut, 24 beds, 2140 m', 'Lake Hut, 40 beds, 1650 m'])
    press('Show feet')
    expect(screen.getAllByRole('listitem').map((item) => item.textContent)).toEqual(['Stone Hut, 24 beds, 7021 ft', 'Lake Hut, 40 beds, 5414 ft'])
    expect(payload).toContain('"metres":2140')
  })
})

describe('mistakes', () => {
  test('import: both work, but one makes the notes in the browser', async () => {
    const wrong = (await renderServer(<ImportWrong route="! Snow" />, { RouteFold: ImportWrong })).payload
    const right = (await renderServer(<ImportRight route="! Snow" />, { Fold })).payload
    expect(wrong).toContain('"route":"! Snow"')
    expect(wrong).not.toContain('Take care')
    expect(right).toContain('Take care')
  })
  test('window: a Client Component also runs on the server, where there is none', () => {
    vi.stubGlobal('window', undefined)
    expect(() => renderToString(<WindowWrong name="Stone Hut" />)).toThrow(/window|undefined/)
    expect(renderToString(<WindowRight name="Stone Hut" />)).toContain('Stone Hut</button>')
  })
  test('window: the right one shares the address', () => {
    const share = vi.fn()
    vi.stubGlobal('navigator', { share })
    render(<WindowRight name="Stone Hut" />)
    press('Share Stone Hut')
    expect(share).toHaveBeenCalledWith({ title: 'Stone Hut', url: window.location.href })
  })
  test('click: a Server Component cannot give a button a handler', async () => {
    const { errors } = await renderServer(<ClickWrong />)
    expect(errors).toHaveLength(1)
    expect(errors[0]).toContain('Event handlers cannot be passed to Client Component props.')
    const print = vi.fn()
    vi.stubGlobal('print', print)
    await visit(<ClickRight />, { PrintButton })
    press('Print this list')
    expect(print).toHaveBeenCalledOnce()
  })
})

describe('questions', () => {
  test('log: the counter runs on the server, and again in the browser', async () => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => {})
    const { page } = await renderServer(<NightCounter />, { NightCounter })
    expect(log).toHaveBeenCalledTimes(0) // The payload only refers to it.
    const tree = await page()
    renderToString(tree)
    expect(log).toHaveBeenCalledTimes(1) // The HTML.
    await act(async () => { render(tree) })
    expect(log).toHaveBeenCalledTimes(2) // The browser.
  })
})
