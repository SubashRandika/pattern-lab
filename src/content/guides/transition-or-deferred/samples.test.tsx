import type { ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { afterEach, beforeEach, expect, test } from 'vitest'
import { MusicApp } from './samples/both'
import { SongBrowser as Start } from './samples/start'
import { SongBrowser as WithTransition } from './samples/with-transition'
import { SearchPage as WithDeferred } from './samples/with-deferred'

// Both approaches are about what React does between tasks, which act hides: these tests render as a browser does.
const act = globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
beforeEach(() => { act.IS_REACT_ACT_ENVIRONMENT = false })
afterEach(() => { act.IS_REACT_ACT_ENVIRONMENT = true; document.body.innerHTML = '' })

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

async function show(ui: ReactNode) {
  const host = document.body.appendChild(document.createElement('div'))
  createRoot(host).render(ui)
  await wait(300)
  const fields = () => host.querySelectorAll('input')
  return {
    host,
    list: (name = 'Songs') => host.querySelector(`[aria-label="${name}"]`),
    type(value: string, index = 0) {
      const field = fields()[index]!
      const start = performance.now()
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(field, value)
      field.dispatchEvent(new Event('input', { bubbles: true }))
      return performance.now() - start
    },
  }
}

test('the start: each key waits for the slow list', async () => {
  const page = await show(<Start />)
  expect(page.type('l')).toBeGreaterThan(60)
})

test('with useTransition, where the component owns the filter: the key is quick, and the list follows', async () => {
  const page = await show(<WithTransition />)
  expect(page.type('l')).toBeLessThan(40)
  await wait(500)
  expect(page.list()).toHaveTextContent('Lullaby')
})

test('with useDeferredValue, where the results receive the query: the key is quick, and the list follows', async () => {
  const page = await show(<WithDeferred />)
  expect(page.type('l')).toBeLessThan(40)
  await wait(500)
  expect(page.list('Results')).toHaveTextContent('Lullaby')
})

test('both in one app: each screen uses the one that fits', async () => {
  const page = await show(<MusicApp />)
  expect(page.type('l', 0)).toBeLessThan(40)
  expect(page.type('l', 1)).toBeLessThan(40)
  await wait(800)
  expect(page.list()).toHaveTextContent('Lullaby')
  expect(page.list('Results')).toHaveTextContent('Lullaby')
})
