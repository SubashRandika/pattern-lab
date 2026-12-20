import { createRoot } from 'react-dom/client'
import { expect, test, vi } from 'vitest'
import { logRuns, takeRuns } from '@/test/run-log'
import { SupportDesk } from './samples/basic'
import { SupportDesk as Hidden } from './samples/desk-2'
import { live } from './samples/desk-data'
import { scene } from './scene'

vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))

const step = (id: string) => scene.steps.find((s) => s.id === id)!
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

test('React runs what the visualization says, and keeps Amara’s reply while her connection is closed', async () => {
  // Hidden parts render at idle priority, between tasks, which act changes: this renders as a browser does.
  const act = globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
  act.IS_REACT_ACT_ENVIRONMENT = false
  const host = document.body.appendChild(document.createElement('div'))
  const root = createRoot(host)
  root.render(<SupportDesk />)
  await wait(150)
  takeRuns()
  const amara = () => host.querySelector<HTMLElement>('section[aria-label="Conversation with Amara"]')!
  const press = (name: string) => [...host.querySelectorAll('button')].find((b) => b.textContent === name)!.click()

  // Shown: one connection, Amara's.
  expect(live.open).toBe(1)
  expect(amara().getAttribute('style')).toBe(null)

  // A reply.
  const reply = amara().querySelector('textarea')!
  Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value')!.set!.call(reply, 'Sorry, I')
  reply.dispatchEvent(new Event('input', { bubbles: true }))
  await wait(30)
  expect(takeRuns()).toEqual(step('type').runs)

  // Hidden: the desk and Jonas first; Amara's connection closed and replaced by Jonas's.
  press('Jonas')
  await wait(0)
  expect(takeRuns()).toEqual(step('hide').runs)
  expect(amara().getAttribute('style')).toBe('display: none !important;')
  expect(live.open).toBe(1)

  // Out of sight: the hidden conversations render later, and no effect opens a connection.
  await wait(100)
  expect(takeRuns()).toEqual(step('later').runs)
  expect(live.open).toBe(1)

  // Kept: the state and the DOM.
  expect(amara().querySelector('textarea')!.value).toBe('Sorry, I')

  // Shown again: the effect runs again, and opens a new connection in place of Jonas's.
  press('Amara')
  await wait(100)
  expect(amara().getAttribute('style')).toBe('')
  expect(live.open).toBe(1)
  expect(amara().querySelector('textarea')!.value).toBe('Sorry, I')

  root.unmount()
  host.remove()
  expect(live.open).toBe(0)
  act.IS_REACT_ACT_ENVIRONMENT = true
})

test('with the attribute hidden, React renders every conversation in the same pass as the one in view', async () => {
  const act = globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
  act.IS_REACT_ACT_ENVIRONMENT = false
  const host = document.body.appendChild(document.createElement('div'))
  const root = createRoot(host)
  root.render(<Hidden />)
  await wait(150)
  takeRuns()
  ;[...host.querySelectorAll('button')].find((b) => b.textContent === 'Jonas')!.click()
  await wait(0)
  expect(takeRuns()).toEqual(['SupportDesk', 'Tabs', 'Conversation', 'Conversation', 'Conversation'])
  expect(live.open).toBe(3)
  root.unmount()
  host.remove()
  act.IS_REACT_ACT_ENVIRONMENT = true
})
