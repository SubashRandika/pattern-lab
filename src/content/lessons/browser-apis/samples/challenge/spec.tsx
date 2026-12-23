import { useState } from 'react'
import type { Check, CheckTools } from '@/content/challenge'
import type * as Solution from './solution/long-read'

const title = 'What the bees know'
const url = 'https://magazine.example/what-the-bees-know'
const all = [
  { id: 'dance', heading: 'The waggle dance', text: 'A forager tells the hive where the flowers are.' },
  { id: 'maps', heading: 'Maps in a small brain', text: 'Bees find the way home.' },
  { id: 'counting', heading: 'Counting to four', text: 'Bees choose the card with four shapes.' },
]

/** Stands in for IntersectionObserver. The check decides what is in view. */
function observers() {
  const made: { watching: Set<Element>; report: (element: Element, inView: boolean) => void }[] = []
  class StandIn {
    watching = new Set<Element>()
    constructor(private callback: IntersectionObserverCallback) { made.push(this) }
    observe(element: Element) { this.watching.add(element) }
    unobserve(element: Element) { this.watching.delete(element) }
    disconnect() { this.watching.clear() }
    takeRecords() { return [] }
    report(element: Element, inView: boolean) {
      this.callback([{ target: element, isIntersecting: inView } as IntersectionObserverEntry], this as unknown as IntersectionObserver)
    }
  }
  const real = window.IntersectionObserver
  window.IntersectionObserver = StandIn as unknown as typeof IntersectionObserver
  return { made, restore: () => { window.IntersectionObserver = real } }
}

/** Replaces a property of `navigator`, also on its prototype, and gives back a function that puts both back. */
function replace(name: 'share' | 'clipboard', value: unknown) {
  const own = Object.getOwnPropertyDescriptor(navigator, name)
  const inherited = Object.getOwnPropertyDescriptor(Navigator.prototype, name)
  if (inherited) delete (Navigator.prototype as unknown as Record<string, unknown>)[name]
  if (value === undefined) delete (navigator as unknown as Record<string, unknown>)[name]
  else Object.defineProperty(navigator, name, { value, configurable: true, writable: true })
  return () => {
    delete (navigator as unknown as Record<string, unknown>)[name]
    if (own) Object.defineProperty(navigator, name, own)
    if (inherited) Object.defineProperty(Navigator.prototype, name, inherited)
  }
}

export default function checks({ LongRead }: typeof Solution): Check[] {
  function Page({ later = false }: { later?: boolean }) {
    const [sections, setSections] = useState(later ? [] : all)
    const [shown, setShown] = useState(true)
    return (
      <>
        <button onClick={() => setSections(all)}>Load the sections</button>
        <button onClick={() => setShown(!shown)}>{shown ? 'Leave the article' : 'Come back'}</button>
        {shown && <LongRead title={title} url={url} sections={sections} />}
      </>
    )
  }

  /** Runs a check with a stand-in observer, and puts the real one back, whatever happens. */
  async function withStandIns(_: CheckTools, work: (made: ReturnType<typeof observers>['made']) => Promise<void>) {
    const { made, restore } = observers()
    try {
      await work(made)
    } finally {
      restore()
    }
  }

  const section = (id: string) => document.getElementById(id)
  const watchers = (made: ReturnType<typeof observers>['made'], element: Element | null) => made.filter((observer) => element !== null && observer.watching.has(element))

  return [
    {
      name: 'The contents marks the section in view',
      async run(t) {
        await withStandIns(t, async (made) => {
          t.render(<Page />)
          const maps = section('maps')
          t.expect(maps !== null, 'There is no section with the id “maps”.')
          const watching = watchers(made, maps)
          t.expect(watching.length > 0, 'No IntersectionObserver watches the section “Maps in a small brain”.')
          watching[0]!.report(maps!, true)
          await t.settle()
          const link = t.screen.getByRole('link', { name: 'Maps in a small brain' })
          t.expect(link.getAttribute('aria-current') === 'true', 'The observer reported “Maps in a small brain” in view, and its link in the contents has no aria-current="true".')
        })
      },
    },
    {
      name: 'Sections that arrive after the page are watched too',
      async run(t) {
        await withStandIns(t, async (made) => {
          t.render(<Page later />)
          await t.user.click(t.screen.getByRole('button', { name: 'Load the sections' }))
          const missed = all.filter(({ id }) => watchers(made, section(id)).length === 0).map(({ heading }) => heading)
          t.expect(missed.length === 0, `The sections arrived after the page, and nothing watches ${missed.join(', ')}.`)
        })
      },
    },
    {
      name: 'One observer watches every section, and it is made once',
      async run(t) {
        await withStandIns(t, async (made) => {
          t.render(<Page />)
          for (const { id } of all) {
            const element = section(id)
            for (const observer of watchers(made, element)) observer.report(element!, true)
            await t.settle()
          }
          t.expect(made.length === 1, `The page made ${made.length} observers while the reader moved through three sections. One is enough, made once.`)
        })
      },
    },
    {
      name: 'When the article leaves, nothing is watched any more',
      async run(t) {
        await withStandIns(t, async (made) => {
          t.render(<Page />)
          t.expect(made.some((observer) => observer.watching.size > 0), 'Nothing watches the sections at all.')
          await t.user.click(t.screen.getByRole('button', { name: 'Leave the article' }))
          const left = made.reduce((count, observer) => count + observer.watching.size, 0)
          t.expect(left === 0, `The article has left, and observers still watch ${left} of its sections.`)
        })
      },
    },
    {
      name: 'Share hands the title and the address to the share sheet',
      async run(t) {
        const shared: ShareData[] = []
        const putBack = replace('share', async (data: ShareData) => { shared.push(data) })
        try {
          await withStandIns(t, async () => {
            t.render(<Page />)
            await t.user.click(t.screen.getByRole('button', { name: 'Share' }))
            await t.settle()
            t.expect(shared.length === 1, `Share was clicked, and navigator.share was called ${shared.length} times.`)
            t.expect(shared[0]!.title === title && shared[0]!.url === url, `navigator.share got ${JSON.stringify(shared[0])}, without the title and the address of the article.`)
          })
        } finally {
          putBack()
        }
      },
    },
    {
      name: 'Where there is no share sheet, Share copies the address',
      async run(t) {
        const copied: string[] = []
        const putBackShare = replace('share', undefined)
        const putBackClipboard = replace('clipboard', { writeText: async (text: string) => { copied.push(text) } })
        try {
          await withStandIns(t, async () => {
            t.render(<Page />)
            await t.user.click(t.screen.getByRole('button', { name: 'Share' }))
            await t.settle()
            t.expect(copied.includes(url), 'This browser has no navigator.share, and Share did not copy the address.')
            t.expect(t.shown('Link copied'), 'The address was copied, and the page does not say “Link copied”.')
          })
        } finally {
          putBackClipboard()
          putBackShare()
        }
      },
    },
    {
      name: 'Closing the share sheet shows nothing, and a refusal offers to copy',
      async run(t) {
        let answer = 'AbortError'
        const putBack = replace('share', async () => { throw new DOMException('The reader closed the sheet.', answer) })
        try {
          await withStandIns(t, async () => {
            t.render(<Page />)
            await t.user.click(t.screen.getByRole('button', { name: 'Share' }))
            await t.settle()
            const offer = () => t.screen.queryByRole('button', { name: /copy/i })
            const said = t.screen.queryByRole('status')?.textContent ?? ''
            t.expect(offer() === null && said === '', `The reader closed the share sheet, and the page shows ${offer() ? 'a button to copy' : `“${said}”`}.`)
            answer = 'NotAllowedError'
            await t.user.click(t.screen.getByRole('button', { name: 'Share' }))
            await t.settle()
            t.expect(offer() !== null, 'The browser refused to share, and the page offers no button to copy the link.')
          })
        } finally {
          putBack()
        }
      },
    },
  ]
}
