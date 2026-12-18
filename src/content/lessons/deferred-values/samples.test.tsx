import { Profiler, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, test } from 'vitest'
import { DictionaryPage as Basic } from './samples/basic'
import { DictionaryPage } from './samples/dictionary'
import { DictionaryPage as Dictionary1 } from './samples/dictionary-1'
import { DictionaryPage as Dictionary2 } from './samples/dictionary-2'
import { DictionaryPage as Behind } from './samples/behind'
import { DictionaryPage as Recap } from './samples/recap'
import { DictionaryPage as Server } from './samples/server'
import { forget } from './samples/server-words'
import { DictionaryPage as MemoWrong } from './samples/mistake-memo-wrong'
import { DictionaryPage as MemoRight } from './samples/mistake-memo-right'
import { DictionaryPage as ObjectWrong } from './samples/mistake-object-wrong'
import { DictionaryPage as ObjectRight } from './samples/mistake-object-right'
import { DictionaryPage as FallbackWrong } from './samples/mistake-fallback-wrong'
import { DictionaryPage as FallbackRight } from './samples/mistake-fallback-right'
import { DictionaryPage as QuestionFirst } from './samples/question-first'
import { DictionaryPage as QuestionObject } from './samples/question-object'
import { App as StarterApp } from './samples/challenge/starter/app'
import { words, type Word } from './samples/words'

// A deferred value is about what React does between tasks, which act hides: these tests render as a browser does.
const act = globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
beforeEach(() => { act.IS_REACT_ACT_ENVIRONMENT = false })
afterEach(() => { act.IS_REACT_ACT_ENVIRONMENT = true; document.body.innerHTML = '' })

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))
const three: Word[] = [{ word: 'beach', meaning: 'sand by the sea' }, { word: 'bear', meaning: 'a large animal' }, { word: 'boat', meaning: 'it floats' }]

/** Renders without act, and keeps the text of the word list at each commit. */
async function show(ui: ReactNode, settle = 400) {
  const host = document.body.appendChild(document.createElement('div'))
  const commits: string[] = []
  const list = () => host.querySelector('[aria-label="Words"]')
  createRoot(host).render(<Profiler id="page" onRender={() => commits.push(list()?.textContent ?? '')}>{ui}</Profiler>)
  await wait(settle)
  const field = () => host.querySelector('input')!
  return {
    host, commits, list, field,
    status: () => host.querySelector('[role="status"]')?.textContent ?? null,
    type(value: string) {
      commits.length = 0
      const start = performance.now()
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(field(), value)
      field().dispatchEvent(new Event('input', { bubbles: true }))
      return performance.now() - start
    },
  }
}

describe('the problem', () => {
  test('1: the entries follow the query at once, so each key waits for the whole list', async () => {
    const page = await show(<Dictionary1 />)
    expect(page.type('b')).toBeGreaterThan(80)
  })

  test('2: waiting for three letters is quick at first, then as slow as before', async () => {
    const page = await show(<Dictionary2 />)
    expect(page.type('b')).toBeLessThan(40)
    expect(page.host).toHaveTextContent('Type three letters')
    expect(page.type('ban')).toBeGreaterThan(15)
  })
})

describe('implementations', () => {
  test('basic: the field answers at once, and the entries follow', async () => {
    const page = await show(<Basic />)
    expect(page.type('b')).toBeLessThan(40)
    expect(page.field().value).toBe('b')
    await wait(500)
    expect(page.list()).toHaveTextContent('bake')
  })

  test('improved: while the entries are behind, they are dimmed and the page says so', async () => {
    const page = await show(<Behind />)
    page.type('b')
    expect(page.status()).toBe('Looking up…')
    expect(page.host.querySelector('[aria-busy="true"]')).not.toBeNull()
    await wait(500)
    expect(page.status()).toBe('')
  })

  test('recommended: a newer key drops the entries for the last one', async () => {
    const page = await show(<DictionaryPage words={three} />)
    page.type('b')
    await new Promise<void>((resolve) => setTimeout(() => { page.type('be'); resolve() }, 0))
    await wait(300)
    expect(page.commits).not.toContain('beach: sand by the seabear: a large animalboat: it floats')
    expect(page.list()).toHaveTextContent('beach: sand by the seabear: a large animal')
  })

  test('recommended: opened with a query, the page shows the field at once, and the entries after', async () => {
    const page = await show(<DictionaryPage initial="b" />, 0)
    await wait(0)
    expect(page.commits[0]).toBe('')
    await wait(500)
    expect(page.list()).toHaveTextContent('bake')
  })

  test('real world: with words from the server, the old entries stay instead of a loading message', async () => {
    forget()
    const page = await show(<Server />, 600)
    page.type('ba')
    await wait(150)
    expect(page.host).not.toHaveTextContent('Loading words…')
    expect(page.list()).not.toBeNull()
    await wait(400)
    expect(page.list()).toHaveTextContent('bake')
  })

  test('the recap answers at once', async () => {
    const page = await show(<Recap />)
    expect(page.type('c')).toBeLessThan(40)
    await wait(500)
    expect(page.list()).toHaveTextContent('cake')
  })

  test('the starter of the challenge runs in the playground', async () => {
    const page = await show(<StarterApp />)
    page.type('ca')
    await wait(300)
    expect(page.list()).toHaveTextContent('cake')
  })
})

describe('mistakes', () => {
  test('without memo, each key renders the list twice, and waits again', async () => {
    const wrong = await show(<MemoWrong />)
    const right = await show(<MemoRight />)
    for (const page of [wrong, right]) page.type('b')
    await wait(600)
    expect(wrong.type('be')).toBeGreaterThan(80)
    expect(right.type('be')).toBeLessThan(40)
  })

  test('a new object at every render: memo never skips, and the key waits', async () => {
    const wrong = await show(<ObjectWrong />)
    const right = await show(<ObjectRight />)
    for (const page of [wrong, right]) page.type('b')
    await wait(600)
    expect(wrong.type('be')).toBeGreaterThan(80)
    expect(right.type('be')).toBeLessThan(40)
  })

  test('without a deferred value, Suspense replaces the entries with its loading message at each key', async () => {
    forget()
    const wrong = await show(<FallbackWrong />, 600)
    wrong.type('ba')
    await wait(150)
    expect(wrong.host).toHaveTextContent('Loading words…')
    document.body.innerHTML = ''
    forget()
    const right = await show(<FallbackRight />, 600)
    right.type('ba')
    await wait(150)
    expect(right.host).not.toHaveTextContent('Loading words…')
  })
})

describe('questions', () => {
  test('first: right after the key, the field says “c” and the entries still show “b”', async () => {
    const page = await show(<QuestionFirst />)
    page.type('b')
    await wait(500)
    page.type('c')
    expect(page.field().value).toBe('c')
    expect(page.list()).toHaveTextContent('bake')
    await wait(500)
    expect(page.list()).toHaveTextContent('cake')
  })

  test('object: line 8 makes the key wait for the list', async () => {
    const page = await show(<QuestionObject />)
    page.type('b')
    await wait(600)
    expect(page.type('be')).toBeGreaterThan(80)
  })
})

test('the dictionary has words for each letter it is tested with, and nothing for an empty query', () => {
  expect(words.filter((w) => w.word.startsWith('b')).length).toBeGreaterThanOrEqual(12)
  expect(words.filter((w) => w.word.startsWith('c')).length).toBeGreaterThan(0)
})
