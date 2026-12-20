import { type ReactNode, startTransition, Suspense, use, useState, ViewTransition } from 'react'
import { flushSync } from 'react-dom'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { Collection as Basic } from './samples/basic'
import { Collection as Plain } from './samples/collection-1'
import { Collection as ByHand } from './samples/collection-2'
import { Collection } from './samples/collection'
import { neighbour, objects } from './samples/museum-data'
import { Collection as Shared } from './samples/shared'
import { css, enterFrom, exitTo } from './samples/slides'
import { Search } from './samples/search'
import { Viewer as Recap } from './samples/recap'
import { Collection as PlainWrong } from './samples/mistake-plain-wrong'
import { Collection as PlainRight } from './samples/mistake-plain-right'
import { Grid as NameWrong } from './samples/mistake-name-wrong'
import { Grid as NameRight } from './samples/mistake-name-right'
import { Notes as InsideWrong } from './samples/mistake-inside-wrong'
import { Notes as InsideRight } from './samples/mistake-inside-right'
import { css as motionWrong } from './samples/mistake-motion-wrong'
import { css as motionRight } from './samples/mistake-motion-right'
import { Filters as QuestionBug } from './samples/question-bug'
import { installViewTransitions, named } from './view-transition-api'

// View transitions start between tasks, which act hides: these tests render as a browser does.
const act = globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
let api: ReturnType<typeof installViewTransitions>
const roots: Root[] = []
beforeEach(() => {
  act.IS_REACT_ACT_ENVIRONMENT = false
  api = installViewTransitions()
})
afterEach(() => {
  api.finishAll()
  for (const root of roots.splice(0)) root.unmount()
  api.restore()
  act.IS_REACT_ACT_ENVIRONMENT = true
  document.body.innerHTML = ''
})

/** The view transition React started, in order. */
const nth = (i: number) => {
  const call = api.started[i]
  if (!call) throw new Error(`No view transition ${i + 1}`)
  return call
}
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))
async function show(ui: ReactNode) {
  const host = document.body.appendChild(document.createElement('div'))
  const root = createRoot(host)
  roots.push(root)
  root.render(ui)
  await wait(50)
  return host
}
function button(host: HTMLElement, name: string) {
  const found = [...host.querySelectorAll('button')].find((b) => b.textContent?.trim() === name)
  if (!found) throw new Error(`No button “${name}”`)
  return found
}
async function press(host: HTMLElement, name: string) {
  button(host, name).click()
  await wait(50)
}
const heading = (host: HTMLElement) => host.querySelector('h2')?.textContent ?? null
const size = (n: { element: HTMLElement }) => n.element.style.width

describe('the problem', () => {
  test('a plain update replaces the grid in one frame, and starts no view transition', async () => {
    const host = await show(<Plain />)
    button(host, 'Tea bowl').click()
    expect(heading(host)).toBe(null)
    await wait(0)
    expect(heading(host)).toBe('Tea bowl')
    expect(host.querySelector('[aria-label="Collection"]')).toBe(null)
    expect(api.started).toEqual([])
  })

  test('the fade written by hand holds back every click for 250 ms', async () => {
    const host = await show(<ByHand />)
    button(host, 'Tea bowl').click()
    await wait(150)
    expect(heading(host)).toBe(null)
    expect((host.firstElementChild as HTMLElement).style.opacity).toBe('0')
    await wait(200)
    expect(heading(host)).toBe('Tea bowl')
    expect((host.firstElementChild as HTMLElement).style.opacity).toBe('1')
  })

  test('a second click during the fade opens the first object, and then the second', async () => {
    const host = await show(<ByHand />)
    button(host, 'Tea bowl').click()
    await wait(100)
    button(host, 'Blue jug').click()
    await wait(200)
    expect(heading(host)).toBe('Tea bowl')
    await wait(150)
    expect(heading(host)).toBe('Blue jug')
  })
})

describe('what animates', () => {
  test('an update in a transition starts a view transition, and React changes the page inside it', async () => {
    const host = await show(<Basic />)
    await press(host, 'Tea bowl')
    expect(api.started).toHaveLength(1)
    const call = nth(0)
    expect(call.before).toHaveLength(1)
    expect(call.before[0]!.element.textContent).toContain('Blue jug')
    expect(call.after.map((n) => n.name)).toEqual([call.before[0]!.name])
    expect(heading(host)).toBe('Tea bowl')
  })

  test('when the animation is over, no names are left', async () => {
    const host = await show(<Basic />)
    await press(host, 'Tea bowl')
    expect(nth(0).after).toHaveLength(1)
    api.finishAll()
    await wait(50)
    expect(named(host)).toEqual([])
  })

  test('a plain update and flushSync start none, even inside a ViewTransition', async () => {
    let set: (n: number) => void = () => {}
    function Counter() {
      const [n, setN] = useState(0)
      set = setN
      return <ViewTransition><p>{n}</p></ViewTransition>
    }
    const host = await show(<Counter />)
    set(1)
    await wait(50)
    flushSync(() => set(2))
    await wait(50)
    expect(host.textContent).toBe('2')
    expect(api.started).toEqual([])
    startTransition(() => set(3))
    await wait(50)
    expect(api.started).toHaveLength(1)
  })

  test('without any ViewTransition, a transition starts none', async () => {
    let set: (n: number) => void = () => {}
    function Counter() {
      const [n, setN] = useState(0)
      set = setN
      return <p>{n}</p>
    }
    const host = await show(<Counter />)
    startTransition(() => set(1))
    await wait(50)
    expect(host.textContent).toBe('1')
    expect(api.started).toEqual([])
  })

  test('a deferred value catching up starts one; the field changes at once, outside it', async () => {
    const host = await show(<Search />)
    const field = host.querySelector('input')!
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(field, 'clock')
    field.dispatchEvent(new Event('input', { bubbles: true }))
    expect(field.value).toBe('clock')
    await wait(50)
    expect(api.started).toHaveLength(1)
    // Every result is named, so the four that go can fade out. Those that stay move only if their place
    // changes, which jsdom cannot measure: Edge showed them moving (D-91).
    expect(nth(0).before.map((n) => n.element.textContent)).toEqual(objects.map((o) => ` ${o.title}`))
    expect(host.querySelectorAll('li')).toHaveLength(2)
  })

  test('a Suspense boundary showing its content starts one', async () => {
    let arrive: (text: string) => void = () => {}
    const notes = new Promise<string>((resolve) => { arrive = resolve })
    function Notes() { return <p>{use(notes)}</p> }
    const host = await show(<ViewTransition><Suspense fallback={<p>Loading the notes…</p>}><Notes /></Suspense></ViewTransition>)
    expect(host.textContent).toBe('Loading the notes…')
    arrive('Glazed in tin.')
    await wait(400)
    expect(host.textContent).toBe('Glazed in tin.')
    expect(api.started).toHaveLength(1)
  })

  test('without the browser API, the update is applied at once, without an error', async () => {
    api.restore()
    const errors = vi.spyOn(console, 'error').mockImplementation(() => {})
    const host = await show(<Basic />)
    await press(host, 'Tea bowl')
    expect(heading(host)).toBe('Tea bowl')
    expect(errors).not.toHaveBeenCalled()
    api = installViewTransitions()
  })

  test('className is refused, with a message that it is now called default', async () => {
    const errors = vi.spyOn(console, 'error').mockImplementation(() => {})
    await show(<ViewTransition {...({ className: 'from-right' } as object)}><p>x</p></ViewTransition>)
    expect(errors.mock.calls.map((c) => String(c[0])).join('\n')).toContain('doesn\'t accept a "className" prop. It has been renamed to "default"')
  })

  test('and the class given as className is not used', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    let set: (n: number) => void = () => {}
    function Counter() {
      const [n, setN] = useState(0)
      set = setN
      return <ViewTransition {...({ className: 'slide' } as object)}><p>{n}</p></ViewTransition>
    }
    await show(<Counter />)
    startTransition(() => set(1))
    await wait(50)
    expect(nth(0).after.map((n) => n.className)).toEqual([null])
  })
})

describe('a picture that moves', () => {
  test('opening an object: the small picture in the grid and the large one on the page share a name', async () => {
    const host = await show(<Shared />)
    await press(host, 'Tea bowl')
    const call = nth(0)
    expect(call.before.map((n) => [n.name, size(n)])).toContainEqual(['picture-2', '96px'])
    expect(call.after.map((n) => [n.name, size(n)])).toEqual([['picture-2', '240px']])
    expect(heading(host)).toBe('Tea bowl')
  })

  test('back to the grid: the same name, the other way round', async () => {
    const host = await show(<Shared />)
    await press(host, 'Tea bowl')
    api.finishAll()
    await wait(50)
    await press(host, 'Back to the collection')
    const call = nth(1)
    expect(call.before.map((n) => [n.name, size(n)])).toEqual([['picture-2', '240px']])
    expect(call.after.map((n) => [n.name, size(n)])).toContainEqual(['picture-2', '96px'])
  })

  test('only the picture with a partner on the new page is named; the other cards go with the page', async () => {
    const host = await show(<Shared />)
    await press(host, 'Tea bowl')
    expect(nth(0).before.map((n) => n.name)).toEqual(['picture-2'])
  })
})

describe('types and classes', () => {
  test('Next adds the type next: the old page gets to-left and the new one from-right', async () => {
    const host = await show(<Collection />)
    await press(host, 'Tea bowl')
    api.finishAll()
    await wait(50)
    await press(host, 'Next')
    const call = nth(1)
    expect(call.types).toEqual(['next'])
    expect(call.before.map((n) => n.className)).toEqual(['to-left'])
    expect(call.before[0]!.element.textContent).toContain('Tea bowl')
    expect(call.after.map((n) => n.className)).toEqual(['from-right'])
    expect(call.after[0]!.element.textContent).toContain('Carriage clock')
  })

  test('Previous adds the type previous, with the classes for the other way', async () => {
    const host = await show(<Collection />)
    await press(host, 'Tea bowl')
    api.finishAll()
    await wait(50)
    await press(host, 'Previous')
    const call = nth(1)
    expect(call.types).toEqual(['previous'])
    expect(call.before.map((n) => n.className)).toEqual(['to-right'])
    expect(call.after.map((n) => n.className)).toEqual(['from-left'])
    expect(heading(host)).toBe('Blue jug')
  })

  test('opening from the grid has no type: the page slides nowhere, and only the picture moves', async () => {
    const host = await show(<Collection />)
    await press(host, 'Tea bowl')
    const call = nth(0)
    expect(call.types).toEqual([])
    expect(call.after.map((n) => [n.name, size(n)])).toEqual([['picture-2', '240px']])
  })

  test('the class maps and the CSS', () => {
    expect(enterFrom).toEqual({ next: 'from-right', previous: 'from-left', default: 'none' })
    expect(exitTo).toEqual({ next: 'to-left', previous: 'to-right', default: 'none' })
    expect(css).toContain('::view-transition-new(.from-right)')
    expect(css).toContain('::view-transition-old(.to-left)')
    expect(neighbour(6, 1)).toBe(1)
    expect(neighbour(1, -1)).toBe(6)
  })

  test('the CSS stops every animation for people who ask for less motion', () => {
    const style = document.head.appendChild(document.createElement('style'))
    style.textContent = css
    const media = [...style.sheet!.cssRules].filter((r): r is CSSMediaRule => r instanceof CSSMediaRule)
    expect(media.map((r) => r.media.mediaText)).toEqual(['(prefers-reduced-motion: reduce)'])
    expect(media[0]!.cssRules[0]!.cssText).toContain('animation: none !important')
    style.remove()
  })
})

test('the recap: Next slides the title in from the right', async () => {
  const host = await show(<Recap />)
  await press(host, 'Next')
  const call = nth(0)
  expect(call.types).toEqual(['next'])
  expect(call.after.map((n) => [n.className, n.element.textContent])).toEqual([['from-right', 'Tea bowl']])
})

describe('mistakes', () => {
  test('a plain update: nothing animates', async () => {
    const wrong = await show(<PlainWrong />)
    await press(wrong, 'Tea bowl')
    expect(heading(wrong)).toBe('Tea bowl')
    expect(api.started).toEqual([])
    const right = await show(<PlainRight />)
    await press(right, 'Tea bowl')
    expect(api.started).toHaveLength(1)
  })

  test('one name for every card: React reports it, and the right grid has none to report', async () => {
    const errors = vi.spyOn(console, 'error').mockImplementation(() => {})
    await show(<NameWrong onOpen={() => {}} />)
    expect(errors.mock.calls.map((c) => String(c[0])).join('\n')).toContain('There are two <ViewTransition name=%s> components with the same name mounted at the same time')
    errors.mockClear()
    await show(<NameRight onOpen={() => {}} />)
    expect(errors).not.toHaveBeenCalled()
  })

  test('a ViewTransition inside the part that appears: nothing animates', async () => {
    const wrong = await show(<InsideWrong object={objects[0]!} />)
    await press(wrong, 'Read the notes')
    expect(wrong.textContent).toContain('Blue jug, made in Delft')
    expect(api.started).toEqual([])
    const right = await show(<InsideRight object={objects[0]!} />)
    await press(right, 'Read the notes')
    expect(nth(0).after.map((n) => [n.className, n.element.tagName])).toEqual([['slide-down', 'SECTION']])
  })

  test('motion for everyone: only the right CSS has a rule for reduced motion', () => {
    const rules = (text: string) => {
      const style = document.head.appendChild(document.createElement('style'))
      style.textContent = text
      const media = [...style.sheet!.cssRules].filter((r) => r instanceof CSSMediaRule).map((r) => (r as CSSMediaRule).media.mediaText)
      style.remove()
      return media
    }
    expect(rules(motionWrong)).toEqual([])
    expect(rules(motionRight)).toEqual(['(prefers-reduced-motion: reduce)'])
  })
})

test('the question: the Clocks button updates without a transition, so only All animates', async () => {
  const host = await show(<QuestionBug />)
  await press(host, 'Clocks')
  expect(host.querySelectorAll('li')).toHaveLength(2)
  expect(api.started).toEqual([])
  await press(host, 'All')
  expect(host.querySelectorAll('li')).toHaveLength(6)
  expect(api.started).toHaveLength(1)
})
