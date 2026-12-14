import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { summarize } from './samples/csv'
import { SalesImport } from './samples/csv-import'
import { CountryPicker as SmallRight } from './samples/mistake-small-right'
import { CountryPicker as SmallWrong } from './samples/mistake-small-wrong'
import { ProductSearch as CopyWrong } from './samples/mistake-copy-wrong'
import { ProductSearch as FunctionWrong } from './samples/mistake-function-wrong'
import { ProductSearch as RenderWrong } from './samples/mistake-render-wrong'
import { ProductSearch as Recommended } from './samples/product-search'
import { names } from './samples/products'
import { ProductSearch as Closure } from './samples/question-closure'
import { rank, score } from './samples/rank'
import { ProductSearch as Recap } from './samples/recap'
import { ProductSearch as Search1 } from './samples/search-1'
import { ProductSearch as Search2 } from './samples/search-2'
import { ProductSearch as Search3 } from './samples/search-3'
import { ProductSearch as Improved } from './samples/search-worker'

vi.mock('./samples/rank', async (original) => {
  const actual = await original<typeof import('./samples/rank')>()
  return { ...actual, rank: vi.fn(actual.rank) }
})

/**
 * jsdom has no workers. This one keeps what the page sends, and replies only when a test says so.
 * Like a browser, it copies each message with the structured clone algorithm, so a message that
 * cannot be copied throws. Files are passed as they are: jsdom’s File cannot be cloned in Node.
 */
class FakeWorker {
  static all: FakeWorker[] = []
  sent: unknown[] = []
  terminated = false
  onmessage: ((event: MessageEvent) => void) | null = null
  constructor(readonly url: URL) {
    FakeWorker.all.push(this)
  }
  postMessage(data: unknown) {
    this.sent.push(data instanceof Blob ? data : structuredClone(data))
  }
  terminate() {
    this.terminated = true
  }
  reply(data: unknown) {
    act(() => this.onmessage?.(new MessageEvent('message', { data })))
  }
}

beforeEach(() => {
  FakeWorker.all = []
  vi.stubGlobal('Worker', FakeWorker)
  vi.mocked(rank).mockClear()
})
afterEach(() => vi.unstubAllGlobals())

const type = (text: string, name = 'Search products') => fireEvent.change(screen.getByRole('textbox', { name }), { target: { value: text } })
const shown = () => screen.queryAllByRole('listitem').map((item) => item.textContent)
const only = () => {
  expect(FakeWorker.all).toHaveLength(1)
  return FakeWorker.all[0]!
}
/** Replies as the real worker would, to the message sent `at` that place. */
const answer = (worker: FakeWorker, at: number) => {
  const { query } = worker.sent[at] as { query: string }
  worker.reply({ query, names: rank(names, query) })
}

describe('ranking', () => {
  test('letters in order score, side by side score more', () => {
    expect(score('Red Tea 1', 'tea')).toBe(5)
    expect(score('Red Tea 1', 'rta')).toBe(4)
    expect(score('Red Tea 1', 'tex')).toBe(0)
  })
  test('the best matches first, at most twenty', () => {
    const found = rank(names, 'teapot')
    expect(found).toHaveLength(20)
    expect(found.every((name) => name.includes('Teapot'))).toBe(true)
    expect(rank(names, '')).toEqual([])
  })
})

describe('the problem', () => {
  test.each([['1: in render', Search1], ['2: even with useMemo', Search2]])('%s, every letter ranks all 100,000 products', (_, Search) => {
    render(<Search />)
    vi.mocked(rank).mockClear()
    for (const text of ['t', 'te', 'tea']) type(text)
    expect(vi.mocked(rank).mock.calls.map(([items, query]) => [items.length, query])).toEqual([[100000, 't'], [100000, 'te'], [100000, 'tea']])
    expect(shown()).toHaveLength(20)
  })
  test('3: waiting for a pause ranks once, after the last letter', () => {
    vi.useFakeTimers()
    try {
      render(<Search3 />)
      vi.mocked(rank).mockClear()
      for (const text of ['t', 'te', 'tea']) {
        type(text)
        act(() => void vi.advanceTimersByTime(100))
      }
      expect(rank).not.toHaveBeenCalled()
      act(() => void vi.advanceTimersByTime(300))
      expect(vi.mocked(rank).mock.calls.map(([, query]) => query)).toEqual(['tea'])
    } finally {
      vi.useRealTimers()
    }
  })
})

describe('the worker files', () => {
  test('the search worker ranks in its own scope, and replies with the query', async () => {
    const scope = { onmessage: null as ((event: { data: unknown }) => void) | null, postMessage: vi.fn() }
    vi.stubGlobal('self', scope)
    await import('./samples/search.worker')
    scope.onmessage!({ data: { query: 'teapot' } })
    expect(scope.postMessage).toHaveBeenCalledWith({ query: 'teapot', names: rank(names, 'teapot') })
  })
  test('the CSV worker reads the file itself, and replies with a summary', async () => {
    const scope = { onmessage: null as ((event: { data: unknown }) => Promise<void>) | null, postMessage: vi.fn() }
    vi.stubGlobal('self', scope)
    await import('./samples/csv.worker')
    await scope.onmessage!({ data: { text: async () => 'id,amount\n1,10\n2,5.5\n' } })
    expect(scope.postMessage).toHaveBeenCalledWith({ rows: 2, total: 15.5 })
  })
  test('the filter worker returns the items that contain the text', async () => {
    const scope = { onmessage: null as ((event: { data: unknown }) => void) | null, postMessage: vi.fn() }
    vi.stubGlobal('self', scope)
    await import('./samples/filter.worker')
    scope.onmessage!({ data: { query: 'land', items: ['Finland', 'France', 'Iceland'] } })
    expect(scope.postMessage).toHaveBeenCalledWith({ query: 'land', names: ['Finland', 'Iceland'] })
  })
  test('summarize counts rows and adds up the amount, whatever its column', () => {
    expect(summarize('amount,id\n3,1\n4,2')).toEqual({ rows: 2, total: 7 })
  })
})

describe('what a message can carry', () => {
  test('data is copied, and a copy is a different object', () => {
    const message = { query: 'tea', when: new Date(0), seen: new Set(['t']), bytes: new Uint8Array([1, 2]) }
    const copy = structuredClone(message)
    expect([copy.query, copy.when.getTime(), copy.seen.has('t'), [...copy.bytes]]).toEqual(['tea', 0, true, [1, 2]])
    expect(copy).not.toBe(message)
    expect(copy.seen).not.toBe(message.seen)
  })
  // A DOM element cannot be copied either, in a browser. jsdom’s elements are plain objects to Node, so it is not tested here.
  test.each([
    ['a function', { keep: (name: string) => name }],
    ['a React element', { row: <li>Tea</li> }],
  ])('%s cannot be copied', (_, message) => expect(() => structuredClone(message)).toThrow(expect.objectContaining({ name: 'DataCloneError' })))
  test('a transferred ArrayBuffer moves, and the page’s one is left empty', () => {
    const buffer = new ArrayBuffer(1024)
    const moved = structuredClone(buffer, { transfer: [buffer] })
    expect([moved.byteLength, buffer.byteLength]).toEqual([1024, 0])
  })
})

describe('implementations', () => {
  test('improved: one worker, which gets each text and ranks off the page', () => {
    const { unmount } = render(<Improved />)
    const worker = only()
    expect(String(worker.url)).toMatch(/search\.worker\.ts/)
    for (const text of ['t', 'te', 'tea']) type(text)
    expect(rank).not.toHaveBeenCalled()
    expect(worker.sent).toEqual([{ query: 't' }, { query: 'te' }, { query: 'tea' }])
    expect(screen.getByRole('textbox', { name: 'Search products' })).toHaveValue('tea')
    answer(worker, 2)
    expect(shown()).toEqual(rank(names, 'tea'))
    unmount()
    expect(worker.terminated).toBe(true)
  })
  test('recommended: shows that it is searching, and keeps the last matches meanwhile', () => {
    render(<Recommended />)
    const worker = only()
    type('t')
    expect(screen.getByRole('status')).toHaveTextContent('Searching…')
    answer(worker, 0)
    expect(screen.getByRole('status')).toHaveTextContent('20 best matches')
    type('te')
    type('tea')
    answer(worker, 1)
    expect(screen.getByRole('status')).toHaveTextContent('Searching…')
    expect(shown()).toEqual(rank(names, 'te'))
    expect(screen.getByRole('list')).toHaveAttribute('aria-busy', 'true')
    answer(worker, 2)
    expect(shown()).toEqual(rank(names, 'tea'))
    expect(screen.getByRole('list')).toHaveAttribute('aria-busy', 'false')
  })
  test('recommended: says when nothing matches', () => {
    render(<Recommended />)
    type('xyz')
    answer(only(), 0)
    expect(screen.getByRole('status')).toHaveTextContent('No products match')
  })
  test('real world: the file goes to the worker unread, and the summary comes back', () => {
    const { unmount } = render(<SalesImport />)
    const worker = only()
    const file = new File(['id,amount\n1,10\n2,5.5\n'], 'sales.csv', { type: 'text/csv' })
    fireEvent.change(screen.getByLabelText('Sales file'), { target: { files: [file] } })
    expect(worker.sent).toEqual([file])
    expect(screen.getByRole('status')).toHaveTextContent('Reading the file…')
    worker.reply({ rows: 2, total: 15.5 })
    expect(screen.getByRole('status')).toHaveTextContent('2 sales, 15.5 in total')
    unmount()
    expect(worker.terminated).toBe(true)
  })
  test('recap: one worker, and the matches of the last reply', () => {
    render(<Recap />)
    const worker = only()
    type('tea')
    expect(screen.getByRole('list')).toHaveAttribute('aria-busy', 'true')
    answer(worker, 0)
    expect(shown()).toEqual(rank(names, 'tea'))
  })
})

describe('mistakes', () => {
  test('a worker made while rendering: a new one at every letter, and none stopped', () => {
    const { unmount } = render(<RenderWrong />)
    for (const text of ['t', 'te', 'tea']) type(text)
    expect(FakeWorker.all).toHaveLength(4)
    unmount()
    expect(FakeWorker.all.filter((worker) => worker.terminated)).toEqual([])
  })
  test('sending the whole list copies 100,000 names at every letter', () => {
    render(<CopyWrong />)
    const worker = only()
    for (const text of ['t', 'te', 'tea']) type(text)
    expect(worker.sent.map((message) => (message as { items: string[] }).items.length)).toEqual([100000, 100000, 100000])
  })
  test('the right version sends only the text', () => {
    render(<Improved />)
    type('tea')
    expect(only().sent).toEqual([{ query: 'tea' }])
  })
  test('a function cannot be sent: postMessage throws a DataCloneError', () => {
    const errors: unknown[] = []
    const keep = (event: ErrorEvent) => {
      event.preventDefault()
      errors.push(event.error)
    }
    window.addEventListener('error', keep)
    try {
      render(<FunctionWrong />)
      type('tea')
    } finally {
      window.removeEventListener('error', keep)
    }
    expect(errors).toEqual([expect.objectContaining({ name: 'DataCloneError' })])
    expect(only().sent).toEqual([])
  })
  test('a worker for 30 countries: the matches come only after a reply', () => {
    render(<SmallWrong />)
    type('land', 'Country')
    expect(shown()).toHaveLength(30)
    only().reply({ query: 'land', names: ['Finland', 'Iceland', 'Ireland', 'Netherlands', 'Poland', 'Switzerland'] })
    expect(shown()).toHaveLength(6)
  })
  test('filtering 30 countries while rendering: the matches are there at once', () => {
    render(<SmallRight />)
    type('land', 'Country')
    expect(shown()).toEqual(['Finland', 'Iceland', 'Ireland', 'Netherlands', 'Poland', 'Switzerland'])
    expect(FakeWorker.all).toEqual([])
  })
})

describe('questions', () => {
  test('closure: the handler compares with the first text, so no reply is ever shown', () => {
    render(<Closure />)
    const worker = only()
    type('tea')
    answer(worker, 0)
    expect(shown()).toEqual([])
  })
})
