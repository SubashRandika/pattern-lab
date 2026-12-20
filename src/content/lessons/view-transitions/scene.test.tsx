import { createRoot } from 'react-dom/client'
import { expect, test, vi } from 'vitest'
import { logRuns, takeRuns } from '@/test/run-log'
import { Collection as Plain } from './samples/collection-1'
import { Collection } from './samples/shared'
import { scene } from './scene'
import { installViewTransitions, named } from './view-transition-api'

vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))

const step = (id: string) => scene.steps.find((s) => s.id === id)!
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))
const press = (host: HTMLElement, name: string) => [...host.querySelectorAll('button')].find((b) => b.textContent?.trim() === name)!.click()

test('React renders first, names the shared picture, lets the browser take its pictures, then changes the page', async () => {
  // View transitions start between tasks, which act hides: this renders as a browser does.
  const act = globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
  act.IS_REACT_ACT_ENVIRONMENT = false
  const api = installViewTransitions()
  const doc = document as unknown as { startViewTransition: (arg: unknown) => unknown }
  const standIn = doc.startViewTransition
  const asked: { runs: string[]; heading: string | null }[] = []
  doc.startViewTransition = (arg) => {
    asked.push({ runs: takeRuns(), heading: document.querySelector('h2')?.textContent ?? null })
    return standIn(arg)
  }

  const host = document.body.appendChild(document.createElement('div'))
  const root = createRoot(host)
  root.render(<Collection />)
  await wait(50)
  takeRuns()

  press(host, 'Tea bowl')
  await wait(50)
  // The click: React rendered the page before asking the browser, and nothing had changed on screen.
  expect(asked).toEqual([{ runs: step('click').runs, heading: null }])
  // Names: only the card's picture, the one with a partner on the new page.
  const call = api.started[0]!
  expect(call.before.map((n) => [n.name, n.element.style.width])).toEqual([['picture-2', '96px']])
  // The update: the page changed inside the browser's call, and the large picture took the name.
  expect(call.after.map((n) => [n.name, n.element.style.width])).toEqual([['picture-2', '240px']])
  expect(host.querySelector('h2')).toHaveTextContent('Tea bowl')
  // The animation renders nothing, and when it is over no names are left.
  api.finishAll()
  await wait(50)
  expect(takeRuns()).toEqual([])
  expect(named(host)).toEqual([])

  root.unmount()
  host.remove()

  // Without a transition: React renders and changes the page at once, and never asks the browser.
  const other = document.body.appendChild(document.createElement('div'))
  const plain = createRoot(other)
  plain.render(<Plain />)
  await wait(50)
  takeRuns()
  press(other, 'Tea bowl')
  await wait(50)
  expect(takeRuns()).toEqual(step('plain').runs)
  expect(other.querySelector('h2')).toHaveTextContent('Tea bowl')
  expect(api.started).toHaveLength(1)

  plain.unmount()
  other.remove()
  api.restore()
  act.IS_REACT_ACT_ENVIRONMENT = true
})

test('steps that render claim what runs, and the others say React renders nothing', () => {
  expect(scene.steps.filter((s) => s.runs).map((s) => s.id)).toEqual(['click', 'plain'])
})
