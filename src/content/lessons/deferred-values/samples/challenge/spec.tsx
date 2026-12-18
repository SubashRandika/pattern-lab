import { Profiler, type ComponentType } from 'react'
import { createRoot } from 'react-dom/client'
import type { Check } from '@/content/challenge'
import type * as Solution from './solution/dictionary'

type Word = { word: string; meaning: string }
const words: Word[] = ['bake', 'band', 'bank', 'beach', 'bear', 'bell', 'boat', 'cake', 'cave'].map((word) => ({ word, meaning: word.toUpperCase() }))
const listFor = (query: string) => (query ? words.filter((w) => w.word.startsWith(query)).map((w) => `${w.word}: ${w.meaning}`).join('') : '')

/** Keeps the browser busy, as laying out a long entry would. */
function layOut(ms: number) {
  const end = performance.now() + ms
  while (performance.now() < end) {
    // busy
  }
}

/** Each entry takes 40 ms to lay out, so a list takes long enough to notice. */
function SlowEntry({ entry }: { entry: Word }) {
  layOut(40)
  return <li>{entry.word}: {entry.meaning}</li>
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))
type Page = { host: HTMLElement; commits: string[]; list: () => Element | null; type: (value: string) => number }

/** A deferred value is about what React does between tasks, which act hides: the checks render as a browser does. */
async function inABrowser(createDictionary: typeof Solution.createDictionary, test: (page: Page) => Promise<void>, initial = '') {
  const flag = globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
  const before = flag.IS_REACT_ACT_ENVIRONMENT
  flag.IS_REACT_ACT_ENVIRONMENT = false
  const DictionaryPage = createDictionary(words, SlowEntry) as ComponentType<{ initial?: string }>
  const host = document.body.appendChild(document.createElement('div'))
  const commits: string[] = []
  const list = () => host.querySelector('[aria-label="Words"]')
  const root = createRoot(host)
  root.render(<Profiler id="check" onRender={() => commits.push(list()?.textContent ?? '')}><DictionaryPage initial={initial} /></Profiler>)
  try {
    const field = () => host.querySelector('input')!
    await test({
      host, commits, list,
      type(value) {
        const start = performance.now()
        Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(field(), value)
        field().dispatchEvent(new Event('input', { bubbles: true }))
        return performance.now() - start
      },
    })
    await wait(600)
  } finally {
    root.unmount()
    host.remove()
    flag.IS_REACT_ACT_ENVIRONMENT = before
  }
}

export default function checks({ createDictionary }: typeof Solution): Check[] {
  return [
    {
      name: 'A key does not wait for the entries',
      run: ({ expect }) => inABrowser(createDictionary, async (page) => {
        await wait(100)
        page.type('b')
        await wait(700)
        const busy = page.type('be')
        expect(busy < 60, `The key kept the browser busy for ${Math.round(busy)} ms, while the entries for “b” were drawn again. Give the list a deferred copy of the query, and wrap it in memo, so that the urgent render skips it.`)
      }),
    },
    {
      name: 'Shows the entries for the last query',
      run: ({ expect }) => inABrowser(createDictionary, async (page) => {
        await wait(100)
        page.type('ca')
        await wait(500)
        expect(page.list()?.textContent === listFor('ca'), 'After typing “ca”, the list should show the words that start with “ca”.')
      }),
    },
    {
      name: 'A newer key drops the entries for the last one',
      run: ({ expect }) => inABrowser(createDictionary, async (page) => {
        await wait(100)
        page.commits.length = 0
        page.type('b')
        await new Promise<void>((resolve) => setTimeout(() => { page.type('be'); resolve() }, 0))
        await wait(700)
        expect(!page.commits.includes(listFor('b')), 'The entries for “b” were drawn and shown, although “be” was typed before they were done. With a deferred value, React drops that work and goes on with “be”.')
        expect(page.list()?.textContent === listFor('be'), 'After typing “be”, the list should show the words that start with “be”.')
      }),
    },
    {
      name: 'Says that the entries are behind',
      run: ({ expect }) => inABrowser(createDictionary, async (page) => {
        await wait(100)
        page.type('b')
        const status = page.host.querySelector('[role="status"]')?.textContent ?? ''
        expect(status.trim() !== '', 'While the entries are behind the query, an element with role="status" should say so, such as “Looking up…”. Compare the query with its deferred copy.')
      }),
    },
    {
      name: 'Keeps the old entries on screen while behind',
      run: ({ expect }) => inABrowser(createDictionary, async (page) => {
        await wait(100)
        page.type('b')
        await wait(700)
        page.type('be')
        expect(page.list()?.textContent === listFor('b'), 'While the entries for “be” were on their way, the entries for “b” disappeared. Keep them on screen, dimmed.')
      }),
    },
    {
      name: 'Marks the entries as busy while behind',
      run: ({ expect }) => inABrowser(createDictionary, async (page) => {
        await wait(100)
        page.type('b')
        const busy = page.host.querySelector('[aria-busy="true"]')
        expect(!!busy && !!page.list() && busy.contains(page.list()), 'While the entries are behind, put the list inside an element with aria-busy="true".')
      }),
    },
    {
      name: 'Opens with a query without waiting for the entries',
      run: ({ expect }) => inABrowser(createDictionary, async (page) => {
        await wait(700)
        expect(page.commits[0] === '' && page.list()?.textContent === listFor('b'), 'Opened with “b”, the page drew all the entries before it showed anything. Give useDeferredValue an initial value, such as \'\', so that the first render is quick and the entries follow.')
      }, 'b'),
    },
  ]
}
