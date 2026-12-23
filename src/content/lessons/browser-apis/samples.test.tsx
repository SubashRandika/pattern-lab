import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { installObservers } from './observer-stand-in'
import { Contents as Contents1 } from './samples/contents-1'
import { useCurrentSection as useCurrentSection2 } from './samples/contents-2'
import { LongReadPage } from './samples/long-read'
import { Contents as ColourRight } from './samples/mistake-colour-right'
import { Contents as ColourWrong } from './samples/mistake-colour-wrong'
import { ReadingMode as CopyRight } from './samples/mistake-copy-right'
import { ReadingMode as CopyWrong } from './samples/mistake-copy-wrong'
import { FactBox as CssRight } from './samples/mistake-css-right'
import { FactBox as CssWrong } from './samples/mistake-css-wrong'
import { HiveDiagram as ObserverRight } from './samples/mistake-observer-right'
import { HiveDiagram as ObserverWrong } from './samples/mistake-observer-wrong'
import { Footnotes } from './samples/question-late'
import { share as recapShare, useCurrentSection as useRecapSection } from './samples/recap'
import { sections } from './samples/sections'
import { ShareButton as Share1 } from './samples/share-1'
import { ShareButton } from './samples/share-button'
import { why } from './samples/share-errors'
import { HiveDiagram } from './samples/use-in-view'
import { useCurrentSection } from './samples/use-current-section'

let observers: ReturnType<typeof installObservers>
/** Waits in short steps, so that React shows each render between them, as a browser would. */
const waitInSteps = async (steps: number) => { for (let i = 0; i < steps; i++) await act(() => new Promise((resolve) => setTimeout(resolve, 5))) }
beforeEach(() => { observers = installObservers() })
afterEach(() => observers.restore())

/** Replaces `navigator.share` or `navigator.clipboard` for one test; `undefined` takes it away. */
function replace(name: 'share' | 'clipboard', value: unknown) {
  const own = Object.getOwnPropertyDescriptor(navigator, name)
  if (value === undefined) delete (navigator as unknown as Record<string, unknown>)[name]
  else Object.defineProperty(navigator, name, { value, configurable: true, writable: true })
  return () => {
    delete (navigator as unknown as Record<string, unknown>)[name]
    if (own) Object.defineProperty(navigator, name, own)
  }
}
const refusing = (name: string) => async () => { throw new DOMException('No.', name) }
const putBack: (() => void)[] = []
afterEach(() => { while (putBack.length) putBack.pop()!() })

/** The sections of a page, as a hook gives them to it. */
function Article({ use, all = sections }: { use: () => { current: string | null; watch: (section: HTMLElement | null) => void }; all?: typeof sections }) {
  const { current, watch } = use()
  return (
    <article>
      <p aria-label="Current">{current ?? 'none'}</p>
      {all.map((section) => <section key={section.id} id={section.id} ref={watch}><h2>{section.heading}</h2></section>)}
    </article>
  )
}

describe('the problem', () => {
  test('1: at every scroll event, the scroll handler measures every section', () => {
    render(<>{sections.map((section) => <section key={section.id} id={section.id} />)}<Contents1 sections={sections} /></>)
    const measure = vi.spyOn(Element.prototype, 'getBoundingClientRect')
    for (let i = 0; i < 3; i++) act(() => { window.dispatchEvent(new Event('scroll')) })
    expect(measure).toHaveBeenCalledTimes(3 * sections.length)
  })

  test('2: an observer started in an effect never sees sections that arrive later', async () => {
    function Page() {
      const [all, setAll] = useState<typeof sections>([])
      const current = useCurrentSection2()
      return (
        <article>
          <button onClick={() => setAll(sections)}>Load</button>
          <p aria-label="Current">{current ?? 'none'}</p>
          {all.map((section) => <section key={section.id} id={section.id} />)}
        </article>
      )
    }
    const user = userEvent.setup()
    render(<Page />)
    await user.click(screen.getByRole('button', { name: 'Load' }))
    expect(observers.watched()).toBe(0)
    act(() => observers.report(document.getElementById('maps')!))
    expect(screen.getByLabelText('Current')).toHaveTextContent('none')
  })

  test('2: the same effect sees sections that are there when it runs', () => {
    render(<Article use={() => ({ current: useCurrentSection2(), watch: () => {} })} />)
    expect(observers.watched()).toBe(sections.length)
  })

  test.each([
    ['there is no share sheet', undefined],
    ['the browser refuses', refusing('NotAllowedError')],
    ['the reader closes the sheet', refusing('AbortError')],
  ])('3: “Sharing failed” when %s', async (_, share) => {
    putBack.push(replace('share', share))
    const user = userEvent.setup()
    render(<Share1 title="t" url="https://magazine.example/bees" />)
    await user.click(screen.getByRole('button', { name: 'Share' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('Sharing failed')
  })
})

describe('implementations', () => {
  test('basic: the diagram moves while it is in view, and its observer stops when it leaves', () => {
    const { unmount } = render(<HiveDiagram />)
    const figure = screen.getByRole('figure')
    expect(figure).toHaveAttribute('data-moving', 'false')
    act(() => observers.report(figure, true))
    expect(figure).toHaveAttribute('data-moving', 'true')
    unmount()
    expect(observers.watched()).toBe(0)
  })

  test('improved: one observer, made once, watches every section; a section that leaves is let go', () => {
    const { rerender } = render(<Article use={useCurrentSection} />)
    act(() => observers.report(document.getElementById('maps')!))
    expect(screen.getByLabelText('Current')).toHaveTextContent('maps')
    act(() => observers.report(document.getElementById('dance')!))
    rerender(<Article use={useCurrentSection} all={sections.slice(0, 2)} />)
    expect(observers.made).toHaveLength(1)
    expect(observers.observed()).toBe(sections.length)
    expect(observers.watched()).toBe(2)
  })

  test('improved: a section out of view changes nothing', () => {
    render(<Article use={useCurrentSection} />)
    act(() => observers.report(document.getElementById('maps')!, false))
    expect(screen.getByLabelText('Current')).toHaveTextContent('none')
  })

  test('typescript: why tells a closed sheet from a refusal and from anything else', () => {
    expect(why(new DOMException('x', 'AbortError'))).toBe('cancelled')
    expect(why(new DOMException('x', 'NotAllowedError'))).toBe('refused')
    expect(why(new DOMException('x', 'DataError'))).toBe('failed')
    expect(why(new TypeError('navigator.share is not a function'))).toBe('failed')
  })

  test('recommended: Share hands the title and the address to the share sheet', async () => {
    const shared: ShareData[] = []
    putBack.push(replace('share', async (data: ShareData) => { shared.push(data) }))
    const user = userEvent.setup()
    render(<ShareButton title="What the bees know" url="https://magazine.example/bees" />)
    await user.click(screen.getByRole('button', { name: 'Share' }))
    expect(shared).toEqual([{ title: 'What the bees know', url: 'https://magazine.example/bees' }])
  })

  test('recommended: without a share sheet, Share copies the link and says so', async () => {
    const copied: string[] = []
    putBack.push(replace('share', undefined))
    const user = userEvent.setup()
    putBack.push(replace('clipboard', { writeText: async (text: string) => { copied.push(text) } }))
    render(<ShareButton title="t" url="https://magazine.example/bees" />)
    await user.click(screen.getByRole('button', { name: 'Share' }))
    expect(await screen.findByText('Link copied')).toBeInTheDocument()
    expect(copied).toEqual(['https://magazine.example/bees'])
  })

  test('recommended: a closed sheet shows nothing; a refusal offers to copy, and a refused copy says where the address is', async () => {
    let answer = 'AbortError'
    putBack.push(replace('share', async () => { throw new DOMException('No.', answer) }))
    const user = userEvent.setup()
    putBack.push(replace('clipboard', { writeText: refusing('NotAllowedError') }))
    render(<ShareButton title="t" url="https://magazine.example/bees" />)
    await user.click(screen.getByRole('button', { name: 'Share' }))
    expect(screen.queryByRole('button', { name: 'Copy the link instead' })).toBeNull()
    expect(screen.getByRole('status')).toHaveTextContent('')
    answer = 'NotAllowedError'
    await user.click(screen.getByRole('button', { name: 'Share' }))
    await user.click(await screen.findByRole('button', { name: 'Copy the link instead' }))
    expect(await screen.findByText('The browser did not let us copy. The address is in the address bar.')).toBeInTheDocument()
  })

  test('the page: the sections arrive after it, and the contents marks the one the observer reports', async () => {
    let arrive!: (loaded: typeof sections) => void
    render(<LongReadPage load={() => new Promise((resolve) => { arrive = resolve })} />)
    expect(screen.getByText('Loading the article…')).toBeInTheDocument()
    await act(async () => arrive(sections))
    act(() => observers.report(document.getElementById('counting')!))
    expect(screen.getByRole('link', { name: 'Counting to four', current: true })).toBeInTheDocument()
  })
})

describe('mistakes', () => {
  test('an observer made at every render counts without end while the diagram is in view', async () => {
    observers.restore()
    observers = installObservers({ reportOnObserve: true })
    const { unmount } = render(<ObserverWrong />)
    await waitInSteps(20)
    const reached = Number(screen.getByRole('figure').getAttribute('data-reached'))
    unmount()
    expect(reached).toBeGreaterThan(10)
    expect(observers.made.length).toBeGreaterThan(10)
  })

  test('made once, it counts one arrival', async () => {
    observers.restore()
    observers = installObservers({ reportOnObserve: true })
    render(<ObserverRight />)
    await waitInSteps(20)
    expect(screen.getByRole('figure')).toHaveAttribute('data-reached', '1')
    expect(observers.made).toHaveLength(1)
  })

  test('a size hook draws one column first, and two only after the browser has measured', () => {
    let report!: (width: number) => void
    class StandIn {
      constructor(private callback: ResizeObserverCallback) {}
      observe(element: Element) { report = (width) => this.callback([{ target: element, contentRect: { width } } as ResizeObserverEntry], this as unknown as ResizeObserver) }
      disconnect() {}
    }
    vi.stubGlobal('ResizeObserver', StandIn)
    render(<CssWrong facts={['60,000 bees in a hive', 'Six-sided cells']} />)
    expect(screen.getByRole('list')).toHaveStyle({ gridTemplateColumns: '1fr' })
    act(() => report(600))
    expect(screen.getByRole('list')).toHaveStyle({ gridTemplateColumns: '1fr 1fr' })
    vi.unstubAllGlobals()
  })

  test('a container query needs no JavaScript: the rule is in the page from the first render', () => {
    render(<CssRight facts={['60,000 bees in a hive', 'Six-sided cells']} />)
    expect(document.querySelector('style')!.textContent).toContain('@container (min-width: 400px)')
  })

  describe('reading mode', () => {
    let element: Element | null = null
    beforeEach(() => {
      element = null
      Object.defineProperty(document, 'fullscreenElement', { configurable: true, get: () => element })
      const change = (to: Element | null) => async () => { element = to; document.dispatchEvent(new Event('fullscreenchange')) }
      Object.defineProperty(document.documentElement, 'requestFullscreen', { configurable: true, value: change(document.documentElement) })
      Object.defineProperty(document, 'exitFullscreen', { configurable: true, value: change(null) })
    })
    afterEach(() => {
      delete (document as unknown as Record<string, unknown>).fullscreenElement
      delete (document.documentElement as unknown as Record<string, unknown>).requestFullscreen
      delete (document as unknown as Record<string, unknown>).exitFullscreen
    })
    /** What the browser does on Escape: it leaves full screen, and says so. */
    const pressEscape = () => act(() => { element = null; document.dispatchEvent(new Event('fullscreenchange')) })

    test('a copy of the browser’s state says “Leave” after the browser has left on its own', async () => {
      const user = userEvent.setup()
      render(<CopyWrong />)
      await user.click(screen.getByRole('button', { name: 'Reading mode' }))
      expect(screen.getByRole('button')).toHaveTextContent('Leave reading mode')
      pressEscape()
      expect(screen.getByRole('button')).toHaveTextContent('Leave reading mode')
    })

    test('read from the browser, the button follows it', async () => {
      const user = userEvent.setup()
      render(<CopyRight />)
      await user.click(screen.getByRole('button', { name: 'Reading mode' }))
      expect(await screen.findByRole('button', { name: 'Leave reading mode' })).toBeInTheDocument()
      pressEscape()
      expect(screen.getByRole('button')).toHaveTextContent('Reading mode')
    })

    test('a refusal says so', async () => {
      Object.defineProperty(document.documentElement, 'requestFullscreen', { configurable: true, value: async () => { throw new TypeError('Disallowed by permissions policy') } })
      const user = userEvent.setup()
      render(<CopyRight />)
      await user.click(screen.getByRole('button', { name: 'Reading mode' }))
      expect(await screen.findByRole('status')).toHaveTextContent('This page may not fill the screen.')
    })
  })

  test('a colour alone marks nothing for a screen reader; aria-current does', () => {
    const { unmount } = render(<ColourWrong sections={sections} current="maps" />)
    expect(screen.queryByRole('link', { current: true })).toBeNull()
    unmount()
    render(<ColourRight sections={sections} current="maps" />)
    expect(screen.getByRole('link', { current: true })).toHaveTextContent('Maps in a small brain')
  })
})

describe('questions', () => {
  test('late: the effect runs while the notes are loading, so it watches nothing', async () => {
    let arrive!: (notes: string[]) => void
    const load = () => new Promise<string[]>((resolve) => { arrive = resolve })
    render(<Footnotes load={load} />)
    await act(async () => arrive(['Von Frisch, 1967', 'Chittka, 2022']))
    expect(screen.getByRole('list')).toHaveAttribute('data-read', 'false')
    expect(observers.observed()).toBe(0)
  })
})

describe('recap', () => {
  test('the recap watches each section once, and its share offers a way round for no and for a missing sheet', async () => {
    render(<Article use={useRecapSection} />)
    act(() => observers.report(document.getElementById('future')!))
    expect(screen.getByLabelText('Current')).toHaveTextContent('future')
    expect(observers.made).toHaveLength(1)
    const refused = vi.fn()
    putBack.push(replace('share', refusing('AbortError')))
    await recapShare('t', 'u', refused)
    expect(refused).not.toHaveBeenCalled()
    putBack.pop()!()
    putBack.push(replace('share', refusing('NotAllowedError')))
    await recapShare('t', 'u', refused)
    putBack.pop()!()
    putBack.push(replace('share', undefined))
    await recapShare('t', 'u', refused)
    expect(refused).toHaveBeenCalledTimes(2)
  })
})
