// A file of its own: the exporter is evaluated once per test file, and samples.test.tsx imports it at the start.
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import type { ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { expect, test, vi } from 'vitest'
import { ExportButton as WaitRight } from './samples/mistake-wait-right'
import { ExportButton as WaitWrong } from './samples/mistake-wait-wrong'

/** Counts how often the exporter's module is evaluated, which is once per download. */
const downloads = vi.hoisted(() => ({ count: 0 }))
vi.mock('./samples/pdf-export', async (original) => {
  downloads.count++
  return original()
})

const settle = () => new Promise((resolve) => setTimeout(resolve, 50))

test('wait: only the right version starts the download when the pointer reaches the button', async () => {
  render(<WaitWrong title="Rent" />)
  fireEvent.pointerEnter(screen.getByRole('button', { name: 'Export as PDF' }))
  fireEvent.focus(screen.getByRole('button', { name: 'Export as PDF' }))
  await settle()
  expect(downloads.count).toBe(0)
  cleanup()

  render(<WaitRight title="Rent" />)
  fireEvent.pointerEnter(screen.getByRole('button', { name: 'Export as PDF' }))
  await settle()
  expect(downloads.count).toBe(1)
  fireEvent.click(screen.getByRole('button', { name: 'Export as PDF' }))
  expect(await screen.findByRole('region', { name: 'Export' })).toHaveTextContent('“Rent” as a PDF')
  expect(downloads.count).toBe(1)
})

test('wait: when the code is already there, only the right version shows the exporter without a loading message', async () => {
  // Without act, as in a browser: inside act, React does not wait for the code the way it does on a page.
  const wasAct = (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = false
  const quiet = vi.spyOn(console, 'error').mockImplementation(() => {})
  const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))
  const messagesAfterClick = async (ui: ReactNode) => {
    const host = document.body.appendChild(document.createElement('div'))
    let messages = 0
    const watcher = new MutationObserver(() => { if (host.querySelector('[role="status"]')) messages++ })
    watcher.observe(host, { childList: true, subtree: true })
    const root = createRoot(host)
    root.render(ui)
    await wait(50)
    const button = host.querySelector('button')!
    button.dispatchEvent(new PointerEvent('pointerover', { bubbles: true }))
    button.dispatchEvent(new PointerEvent('pointerenter'))
    await wait(200)
    button.click()
    await wait(600)
    const shown = host.querySelector('section[aria-label="Export"]') !== null
    watcher.disconnect()
    root.unmount()
    host.remove()
    return { messages, shown }
  }
  expect(await messagesAfterClick(<WaitWrong title="Rent" />)).toEqual({ messages: 1, shown: true })
  expect(await messagesAfterClick(<WaitRight title="Rent" />)).toEqual({ messages: 0, shown: true })
  quiet.mockRestore()
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = wasAct
})
