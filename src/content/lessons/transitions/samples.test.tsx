import { Profiler, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { PhotoLibrary as Basic } from './samples/basic'
import { PhotoLibrary } from './samples/library'
import { PhotoLibrary as Library1 } from './samples/library-1'
import { PhotoLibrary as Library2 } from './samples/library-2'
import { PhotoLibrary as Pending } from './samples/pending'
import { library, type Photo } from './samples/photos'
import { PhotoLibrary as Recap } from './samples/recap'
import { ProfileTabs } from './samples/tabs'
import { PhotoLibrary as InputWrong } from './samples/mistake-input-wrong'
import { PhotoLibrary as InputRight } from './samples/mistake-input-right'
import { PhotoLibrary as HideWrong } from './samples/mistake-hide-wrong'
import { PhotoLibrary as HideRight } from './samples/mistake-hide-right'
import { PhotoLibrary as LongWrong } from './samples/mistake-long-wrong'
import { PhotoLibrary as LongRight } from './samples/mistake-long-right'
import { PhotoLibrary as QuestionDrop } from './samples/question-drop'
import { PhotoLibrary as QuestionInput } from './samples/question-input'
import { App as StarterApp } from './samples/challenge/starter/app'

// Transitions are about what React does between tasks, which act hides: these tests render as a browser does.
const act = globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
beforeEach(() => { act.IS_REACT_ACT_ENVIRONMENT = false })
afterEach(() => { act.IS_REACT_ACT_ENVIRONMENT = true; document.body.innerHTML = '' })

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))
const three: Photo[] = [{ id: 1, title: 'Beach at dawn' }, { id: 2, title: 'Boat at dusk' }, { id: 3, title: 'Castle at dawn' }]

/** Renders without act, and keeps the text of the photo grid at each commit. */
async function show(ui: ReactNode) {
  const host = document.body.appendChild(document.createElement('div'))
  const commits: string[] = []
  const grid = () => host.querySelector('[aria-label="Photos"]')
  createRoot(host).render(<Profiler id="page" onRender={() => commits.push(grid()?.textContent ?? '')}>{ui}</Profiler>)
  await wait(400)
  commits.length = 0
  const field = () => host.querySelector('input')!
  return {
    host, commits, grid, field,
    status: () => host.querySelector('[role="status"]')?.textContent ?? null,
    /** Types the whole value at once, as one key would, and says how long the browser was busy. */
    type(value: string) {
      const start = performance.now()
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(field(), value)
      field().dispatchEvent(new Event('input', { bubbles: true }))
      return performance.now() - start
    },
  }
}

/** Types one key, then the next as soon as the browser is free, and says how long the next key waited. */
async function typeTwoKeys(page: Awaited<ReturnType<typeof show>>, first = 'b', second = 'be') {
  page.type(first)
  const asked = performance.now()
  const waited = await new Promise<number>((resolve) => setTimeout(() => { const late = performance.now() - asked; page.type(second); resolve(late) }, 0))
  await wait(800)
  return waited
}

describe('the problem', () => {
  test('1: without a transition, each key waits for the whole grid', async () => {
    const page = await show(<Library1 />)
    expect(page.type('at')).toBeGreaterThan(150)
    expect(page.field().value).toBe('at')
  })

  test('2: a smaller grid is quicker, but shows six photos only', async () => {
    const page = await show(<Library2 />)
    expect(page.type('a')).toBeLessThan(100)
    expect(page.grid()!.querySelectorAll('li')).toHaveLength(6)
    expect(page.host).toHaveTextContent('Showing 6 of')
  })
})

describe('implementations', () => {
  test('basic: the field answers at once, and the grid follows', async () => {
    const page = await show(<Basic />)
    expect(page.type('lake')).toBeLessThan(40)
    expect(page.field().value).toBe('lake')
    await wait(800)
    expect(page.grid()).toHaveTextContent('Lake at dawnLake at dusk')
  })

  test('improved: while the grid is behind, it is dimmed and the page says so', async () => {
    const page = await show(<Pending />)
    page.type('lake')
    expect(page.status()).toBe('Updating the photos…')
    expect(page.host.querySelector('[aria-busy="true"]')).not.toBeNull()
    await wait(800)
    expect(page.status()).toBe('')
    expect(page.host.querySelector('[aria-busy="true"]')).toBeNull()
  })

  test('recommended: a newer key drops the grid for the last one, which is never shown', async () => {
    const page = await show(<PhotoLibrary photos={three} />)
    await typeTwoKeys(page)
    expect(page.commits).not.toContain('Beach at dawnBoat at dusk')
    expect(page.commits.at(-1)).toBe('Beach at dawn')
    expect(page.field().value).toBe('be')
  })

  test('real world: a slow tab opens in a transition, and clicking another tab drops it', async () => {
    const host = document.body.appendChild(document.createElement('div'))
    const panels: string[] = []
    createRoot(host).render(<Profiler id="tabs" onRender={() => panels.push(host.querySelector('[role="tabpanel"]')?.textContent ?? '')}><ProfileTabs /></Profiler>)
    await wait(100)
    host.querySelector<HTMLButtonElement>('[role="tab"]:nth-of-type(2)')!.click()
    await Promise.resolve()
    expect(host.querySelector('[role="tab"]:nth-of-type(2)')!.textContent).toBe('Albums…')
    await wait(0)
    host.querySelector<HTMLButtonElement>('[role="tab"]:nth-of-type(3)')!.click()
    await wait(600)
    expect(panels.some((p) => p.startsWith('Album'))).toBe(false)
    expect(host.querySelector('[role="tabpanel"]')).toHaveTextContent('Ana, Tom and 4 others')
  })

  test('the recap keeps the field quick', async () => {
    const page = await show(<Recap />)
    expect(page.type('lake')).toBeLessThan(40)
    await wait(800)
    expect(page.grid()).toHaveTextContent('Lake at dawn')
  })

  test('the starter of the challenge runs in the playground', async () => {
    const page = await show(<StarterApp />)
    page.type('castle')
    await wait(200)
    expect(page.grid()).toHaveTextContent('Castle at dawn')
  })
})

describe('mistakes', () => {
  test('the field’s own value in a transition: the letter is not there after the key', async () => {
    const wrong = await show(<InputWrong photos={three} />)
    wrong.type('b')
    expect(wrong.field().value).toBe('')
    await wait(400)
    expect(wrong.field().value).toBe('b')
    const right = await show(<InputRight photos={three} />)
    right.type('b')
    expect(right.field().value).toBe('b')
  })

  test('hiding the grid while it is behind: the photos disappear at every key', async () => {
    const wrong = await show(<HideWrong />)
    wrong.type('lake')
    expect(wrong.grid()).toBeNull()
    const right = await show(<HideRight />)
    right.type('lake')
    expect(right.grid()).not.toBeNull()
  })

  test('one long component: the next key waits for the whole grid, even in a transition', async () => {
    const wrong = await show(<LongWrong />)
    const right = await show(<LongRight />)
    const waitedWrong = await typeTwoKeys(wrong, 'a', 'at')
    const waitedRight = await typeTwoKeys(right, 'a', 'at')
    expect(waitedWrong).toBeGreaterThan(150)
    expect(waitedRight).toBeLessThan(50)
  })
})

describe('questions', () => {
  test('drop: the grid is shown for “be” only', async () => {
    const page = await show(<QuestionDrop />)
    await typeTwoKeys(page)
    expect(page.commits).not.toContain('Beach at dawnBoat at dusk')
    expect(page.commits.at(-1)).toBe('Beach at dawn')
  })

  test('input: the letter typed does not appear', async () => {
    const page = await show(<QuestionInput />)
    page.type('b')
    expect(page.field().value).toBe('')
  })
})

test('the library has 32 photos, two of each place', () => {
  expect(library).toHaveLength(32)
  vi.useRealTimers()
})
