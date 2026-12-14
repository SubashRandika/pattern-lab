import { fireEvent, render, screen, within } from '@testing-library/react'
import type { ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { afterEach, describe, expect, test, vi } from 'vitest'
import { ExportPage } from './samples/basic'
import { createReportPage } from './samples/challenge/solution/report'
import { App as Starter } from './samples/challenge/starter/app'
import { NoteTitle as TinyRight } from './samples/mistake-tiny-right'
import { NoteTitle as TinyWrong } from './samples/mistake-tiny-wrong'
import { Notes as InsideRight } from './samples/mistake-inside-right'
import { Notes as InsideWrong } from './samples/mistake-inside-wrong'
import { ExportPanel as SilentRight } from './samples/mistake-silent-right'
import { ExportPanel as SilentWrong } from './samples/mistake-silent-wrong'
import { ExportPanel as Named } from './samples/named'
import { Notes } from './samples/notes'
import { Notes as Notes1 } from './samples/notes-1'
import { Notes as Notes2 } from './samples/notes-2'
import { Notes as Notes3 } from './samples/notes-3'
import { Notes as OnDemand } from './samples/on-demand'
import { Settings } from './samples/panels'
import { Dashboard } from './samples/question-boundary'
import { Report } from './samples/question-inside'
import { Notes as Recap } from './samples/recap'

const click = (name: string) => fireEvent.click(screen.getByRole('button', { name }))
const status = () => screen.queryByRole('status')
const exporter = () => screen.findByRole('region', { name: 'Export' })
const note = () => screen.queryByRole('textbox', { name: 'Note' })

/**
 * Renders without act, as a browser does, and counts how often a loading message appears.
 * Some of React's waiting is different inside act, so the claims about timing are tested here.
 */
async function asInABrowser(ui: ReactNode) {
  const wasAct = (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = false
  const host = document.body.appendChild(document.createElement('div'))
  let loadingMessages = 0
  let showing = false
  const watcher = new MutationObserver(() => {
    const now = host.querySelector('[role="status"]') !== null
    if (now && !showing) loadingMessages++
    showing = now
  })
  watcher.observe(host, { childList: true, subtree: true })
  const root = createRoot(host)
  root.render(ui)
  const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))
  await wait(400)
  return {
    host, wait,
    takeLoadingMessages: () => { const n = loadingMessages; loadingMessages = 0; return n },
    type(field: HTMLTextAreaElement, value: string) {
      Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value')!.set!.call(field, value)
      field.dispatchEvent(new Event('input', { bubbles: true }))
    },
    done() {
      watcher.disconnect()
      root.unmount()
      host.remove()
      ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = wasAct
    },
  }
}

afterEach(() => vi.restoreAllMocks())

describe('the problem', () => {
  test('1: imported at the top, the exporter is there at once, because it was downloaded with the page', () => {
    render(<Notes1 />)
    click('Export as PDF')
    expect(screen.getByRole('region', { name: 'Export' })).toHaveTextContent('“Buy milk” as a PDF')
  })

  test('2: lazy without Suspense: after the click, nothing changes until the code arrives', async () => {
    render(<Notes2 />)
    click('Export as PDF')
    expect(screen.queryByRole('region', { name: 'Export' })).toBeNull()
    expect(status()).toBeNull()
    expect(note()).toHaveValue('Buy milk')
    expect(await exporter()).toHaveTextContent('“Buy milk” as a PDF')
  })

  test('3: Suspense around everything hides the note while the exporter loads', async () => {
    render(<Notes3 />)
    click('Export as PDF')
    expect(status()).toHaveTextContent('Loading…')
    expect(note()).toBeNull()
    await exporter()
    expect(note()).toHaveValue('Buy milk')
  })
})

describe('implementations', () => {
  test('basic: the page shows its heading and a loading message, then the exporter', async () => {
    render(<ExportPage />)
    expect(screen.getByRole('heading', { name: 'Export' })).toBeInTheDocument()
    expect(status()).toHaveTextContent('Loading the exporter…')
    expect(await exporter()).toHaveTextContent('“Shopping list” as a PDF')
  })

  test('on demand: the boundary is around the exporter only, so the note stays', async () => {
    render(<OnDemand />)
    expect(status()).toBeNull()
    click('Export as PDF')
    expect(status()).toHaveTextContent('Loading the exporter…')
    expect(note()).toHaveValue('Buy milk')
    await exporter()
    expect(status()).toBeNull()
  })

  test('the main example: the exporter shows the note, keeps its paper size, and closes', async () => {
    render(<Notes />)
    fireEvent.change(note()!, { target: { value: 'Buy bread' } })
    click('Export as PDF')
    expect(await exporter()).toHaveTextContent('“Buy bread” as a PDF, on A4')
    click('Paper: A4')
    fireEvent.change(note()!, { target: { value: 'Buy rye bread' } })
    expect(screen.getByRole('region', { name: 'Export' })).toHaveTextContent('“Buy rye bread” as a PDF, on Letter')
    click('Close')
    expect(screen.queryByRole('region', { name: 'Export' })).toBeNull()
  })

  test('named: a module without a default export works, and the props still arrive', async () => {
    render(<Named title="Rent" onClose={() => {}} />)
    expect(await exporter()).toHaveTextContent('“Rent” as a PDF')
  })

  test('panels: each panel loads the first time it is opened, and never again', async () => {
    render(<Settings />)
    expect(status()).toHaveTextContent('Loading Profile…')
    expect(await screen.findByRole('region', { name: 'Profile' })).toBeInTheDocument()
    click('Billing')
    expect(status()).toHaveTextContent('Loading Billing…')
    expect(await screen.findByRole('region', { name: 'Billing' })).toBeInTheDocument()
    click('Profile')
    expect(status()).toBeNull()
    expect(screen.getByRole('region', { name: 'Profile' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Profile' })).toHaveAttribute('aria-pressed', 'true')
  })

  test('recap: the button loads and shows the exporter', async () => {
    render(<Recap />)
    click('Export as PDF')
    expect(await exporter()).toHaveTextContent('“Shopping list” as a PDF')
  })

  test('the challenge starter works, slowly: the chart arrives after a second', async () => {
    render(<Starter />)
    click('Show the chart')
    expect(screen.getByText('Loading the chart…')).toBeInTheDocument()
    expect(await screen.findByRole('figure', { name: 'Sales chart' }, { timeout: 3000 })).toBeInTheDocument()
  })
  test('the challenge solution: after an early download, the click shows the chart without the loading message', async () => {
    const slowLoader = () => new Promise((resolve) => setTimeout(resolve, 100)).then(() => import('./samples/challenge/starter/chart'))
    const ReportPage = createReportPage(slowLoader)
    const page = await asInABrowser(<ReportPage />)
    const button = within(page.host).getByRole('button', { name: 'Show the chart' })
    button.dispatchEvent(new PointerEvent('pointerover', { bubbles: true }))
    button.dispatchEvent(new PointerEvent('pointerenter'))
    await page.wait(300)
    page.takeLoadingMessages()
    button.click()
    await page.wait(400)
    expect(page.takeLoadingMessages()).toBe(0)
    expect(within(page.host).getByRole('figure', { name: 'Sales chart' })).toBeInTheDocument()
    page.done()
  })
})

describe('mistakes', () => {
  test('inside: a lazy component made while rendering brings the loading message back while someone types', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    for (const [Sample, expected] of [[InsideWrong, 'again'], [InsideRight, 'never']] as const) {
      const page = await asInABrowser(<Sample />)
      within(page.host).getByRole('button', { name: 'Paper: A4' }).click()
      await page.wait(50)
      page.takeLoadingMessages()
      const field = within(page.host).getByRole('textbox', { name: 'Note' }) as HTMLTextAreaElement
      for (const text of ['Buy milk!', 'Buy milk!!', 'Buy milk!!!', 'Buy milk!!!!', 'Buy milk!!!!!']) {
        page.type(field, text)
        await page.wait(100)
      }
      await page.wait(500)
      const messages = page.takeLoadingMessages()
      if (expected === 'again') expect(messages).toBeGreaterThan(0)
      else expect(messages).toBe(0)
      // React 19 sees that the new lazy component is the same PdfExport, so the paper size stays either way.
      expect(within(page.host).getByRole('region', { name: 'Export' })).toHaveTextContent('“Buy milk!!!!!” as a PDF, on Letter')
      page.done()
    }
  })

  test('tiny: the icon is missing at first when it is lazy, and there at once when imported', async () => {
    const { unmount } = render(<TinyWrong title="Shopping" />)
    expect(screen.getByRole('heading', { name: 'Shopping' })).toBeInTheDocument()
    expect(screen.queryByRole('img', { name: 'Favourite' })).toBeNull()
    expect(await screen.findByRole('img', { name: 'Favourite' })).toBeInTheDocument()
    unmount()
    render(<TinyRight title="Shopping" />)
    expect(screen.getByRole('img', { name: 'Favourite' })).toBeInTheDocument()
  })

  test('silent: a spinner says nothing to a screen reader; a status line does', async () => {
    const { container, unmount } = render(<SilentWrong title="Rent" />)
    expect(status()).toBeNull()
    expect(container.querySelector('.spinner')).not.toBeNull()
    await exporter()
    unmount()
    render(<SilentRight title="Rent" />)
    expect(status()).toHaveTextContent('Loading the exporter…')
    await exporter()
  })
})

describe('questions', () => {
  test('boundary: the heading and “Updated today” stay; only the chart waits', async () => {
    render(<Dashboard />)
    expect(screen.getByRole('heading', { name: 'Sales' })).toBeInTheDocument()
    expect(screen.getByText('Loading the chart…')).toBeInTheDocument()
    expect(screen.getByText('Updated today')).toBeInTheDocument()
    expect(await screen.findByRole('figure', { name: 'Sales chart' })).toBeInTheDocument()
    expect(screen.queryByText('Loading the chart…')).toBeNull()
  })

  test('inside: every new year brings the loading message back, because line 5 makes a new lazy component', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    const page = await asInABrowser(<Report />)
    page.takeLoadingMessages()
    within(page.host).getByRole('button', { name: 'Year before: 2025' }).click()
    await page.wait(500)
    expect(page.takeLoadingMessages()).toBe(1)
    expect(within(page.host).getByRole('figure', { name: 'Sales chart' })).toBeInTheDocument()
    page.done()
  })
})
