import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { StrictMode, useLayoutEffect, useRef } from 'react'
import { flushSync } from 'react-dom'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { renderToString } from 'react-dom/server'
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, test, vi } from 'vitest'
import { AquariumMap } from './samples/aquarium-map'
import { TankLabel as Label1 } from './samples/code-1'
import { TankLabel as Label2 } from './samples/code-2'
import { FeedingLog } from './samples/feeding-log'
import { BigLetters as LettersRight, Sign as SignRight } from './samples/mistake-css-right'
import { BigLetters as LettersWrong, Sign as SignWrong } from './samples/mistake-css-wrong'
import { SignWidth as LoopRight } from './samples/mistake-loop-right'
import { SignWidth as LoopWrong } from './samples/mistake-loop-wrong'
import { TankLabel as PlaceWrong } from './samples/mistake-place-wrong'
import { TankPage as UnseenRight } from './samples/mistake-unseen-right'
import { TankPage as UnseenWrong } from './samples/mistake-unseen-wrong'
import { OpenLabel } from './samples/open-label'
import { TankLabel as InsertionLabel } from './samples/question-insertion'
import { AquariumMap as OrderMap } from './samples/question-order'
import { TankLabel } from './samples/tank-label'
import { tanks } from './samples/tanks'
import { Sign } from './samples/use-css'

// jsdom has no layout. Here a letter is 7 pixels wide, or 14 in big letters, and the map 300. What Edge paints is in e2e/layout-effects.spec.ts.

const mapWidth = 300
const real = ['offsetWidth', 'clientWidth', 'offsetParent'].map((name) => [name, Object.getOwnPropertyDescriptor(HTMLElement.prototype, name) ?? Object.getOwnPropertyDescriptor(Element.prototype, name)] as const)
const letters = (node: HTMLElement) => (node.closest('.big') && [...document.querySelectorAll('style')].some((s) => s.textContent.includes('.big')) ? 14 : 7)
/** Where the label starts and ends, from its own style. */
function rect(this: HTMLElement) {
  if (!this.style.top) return { left: 0, right: mapWidth } as DOMRect
  const per = (side: string) => (Number(/([\d.]+)%/.exec(side)![1]) / 100) * mapWidth + 20
  const left = this.style.left ? per(this.style.left) : mapWidth - per(this.style.right) - this.offsetWidth
  return { left, right: left + this.offsetWidth } as DOMRect
}
beforeAll(() => {
  Object.defineProperties(HTMLElement.prototype, {
    offsetWidth: { configurable: true, get(this: HTMLElement) { return this.textContent.length * letters(this) } },
    clientWidth: { configurable: true, get: () => mapWidth },
    offsetParent: { configurable: true, get(this: HTMLElement) { return this.parentElement } },
  })
})
afterAll(() => { for (const [name, was] of real) { Reflect.deleteProperty(HTMLElement.prototype, name); if (was) Object.defineProperty(HTMLElement.prototype, name, was) } })
beforeEach(() => { vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(rect) })
afterEach(() => { vi.restoreAllMocks() })

const [jellyfish, rays, sharks] = tanks as [typeof tanks[0], typeof tanks[0], typeof tanks[0]]
const at = (text: string) => { const { left, right } = screen.getByText(text).getBoundingClientRect(); return left >= 0 && right <= mapWidth ? 'fits' : 'cut off' }

/** Renders as a browser does, without act, and says where the label was before any other task could run. */
async function firstPlace(Label: typeof TankLabel) {
  const flag = globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
  const was = flag.IS_REACT_ACT_ENVIRONMENT
  flag.IS_REACT_ACT_ENVIRONMENT = false
  const box = document.body.appendChild(document.createElement('div')), root = createRoot(box)
  try {
    flushSync(() => root.render(<Label tank={sharks} />))
    const first = at(sharks.text)
    await vi.waitFor(() => expect(at(sharks.text)).toBe('fits'))
    return first
  } finally {
    root.unmount(); box.remove()
    flag.IS_REACT_ACT_ENVIRONMENT = was
  }
}

describe('the label', () => {
  test('always on the right, it is cut off at the edge', () => {
    render(<Label1 tank={sharks} />)
    expect(at(sharks.text)).toBe('cut off')
  })
  test('measured in an effect, it is in the wrong place first; in a layout effect, never', async () => {
    expect(await firstPlace(Label2)).toBe('cut off')
    expect(await firstPlace(TankLabel)).toBe('fits')
  })
  test('on the map every label fits, in any order of clicks', async () => {
    const user = userEvent.setup()
    render(<AquariumMap />)
    for (const tank of [jellyfish, sharks, rays, sharks, jellyfish]) {
      await user.click(screen.getByRole('button', { name: `Tank ${tank.id}` }))
      expect(at(tank.text)).toBe('fits')
      expect(screen.getByText(tank.text).style[tank === sharks ? 'right' : 'left']).not.toBe('')
    }
  })
})

test('the log stands at its end after each new entry', () => {
  vi.spyOn(HTMLElement.prototype, 'scrollHeight', 'get').mockImplementation(function (this: HTMLElement) { return this.children.length * 20 })
  const { rerender } = render(<FeedingLog entries={['a', 'b']} />)
  expect(screen.getByRole('list').scrollTop).toBe(40)
  rerender(<FeedingLog entries={['a', 'b', 'c']} />)
  expect(screen.getByRole('list').scrollTop).toBe(60)
})

test('the server runs no layout effect and says nothing about it: the label is in the HTML, hidden until it is measured', async () => {
  const error = vi.spyOn(console, 'error').mockImplementation(() => {})
  const html = renderToString(<OpenLabel tank={sharks} />)
  expect(html).toContain('visibility:hidden')
  expect(renderToString(<TankLabel tank={sharks} />)).toContain('left:calc(90% + 20px)')
  const box = document.body.appendChild(document.createElement('div'))
  box.innerHTML = html
  const root = await act(async () => hydrateRoot(box, <OpenLabel tank={sharks} />))
  expect(screen.getByText(sharks.text)).toBeVisible()
  expect(at(sharks.text)).toBe('fits')
  expect(error).not.toHaveBeenCalled()
  act(() => root.unmount())
  box.remove()
})

describe('the style library', () => {
  test('adds the CSS once for many signs, also in Strict Mode, and before a layout effect measures', () => {
    let seen: number | undefined
    const rules = () => [...document.head.querySelectorAll('style')].filter((s) => s.textContent.includes('font-size: 32px')).length
    function Reader() {
      useLayoutEffect(() => { seen ??= rules() }, [])
      return null
    }
    render(<StrictMode><Reader /><Sign>Rays</Sign><Sign>Sharks</Sign></StrictMode>)
    expect(seen).toBe(1)
    expect(rules()).toBe(1)
    expect(screen.getByText('Rays')).toHaveStyle({ fontSize: '32px' })
  })
  test('on the server it adds nothing', () =>
    expect(renderToString(<Sign>Rays</Sign>)).toMatch(/^<strong class="css-\w+">Rays<\/strong>$/))
  test('React puts a style with href and precedence into the head once, and into the HTML of the server', () => {
    const style = <style href="sign" precedence="default">{'.sign { color: red }'}</style>
    expect(renderToString(<p>{style}Rays</p>)).toContain('.sign { color: red }')
    render(<>{style}{style}</>)
    expect(document.head.querySelectorAll('[data-href="sign"]')).toHaveLength(1)
  })
})

describe('the mistakes', () => {
  test('unseen work: in a layout effect it runs with the page; started later, it runs once, and not for a tank that was left', async () => {
    const tour = vi.fn()
    const { unmount } = render(<UnseenWrong tank={rays} prepareTour={tour} />)
    expect(tour).toHaveBeenCalledTimes(1)
    unmount()
    tour.mockClear()
    const { rerender } = render(<UnseenRight tank={rays} prepareTour={tour} />)
    expect(tour).not.toHaveBeenCalled()
    rerender(<UnseenRight tank={sharks} prepareTour={tour} />)
    await vi.waitFor(() => expect(tour).toHaveBeenCalled())
    expect(tour.mock.calls).toEqual([[sharks]])
  })
  test('a new object after every render never ends; a number and a list do', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    expect(() => render(<LoopWrong text="Sharks" />)).toThrow('Maximum update depth exceeded')
    const { rerender } = render(<LoopRight text="Sharks" />)
    expect(screen.getByText(/needs a board/)).toHaveTextContent('42 pixels')
    rerender(<LoopRight text="Rays" />)
    expect(screen.getByText(/needs a board/)).toHaveTextContent('28 pixels')
  })
  test('measured where it is now, the label stays on the left after the sharks', () => {
    const { rerender } = render(<PlaceWrong tank={sharks} />)
    expect(at(sharks.text)).toBe('fits')
    rerender(<PlaceWrong tank={jellyfish} />)
    expect(at(jellyfish.text)).toBe('cut off')
  })
  test('CSS added in a layout effect comes after the sign inside was measured', () => {
    const wrong = render(<LettersWrong><SignWrong text="Sharks" /></LettersWrong>)
    expect(screen.getByRole('status')).toHaveTextContent('42 pixels')
    wrong.unmount()
    render(<LettersRight><SignRight text="Sharks" /></LettersRight>)
    expect(screen.getByRole('status')).toHaveTextContent('84 pixels')
  })
})

describe('the questions', () => {
  test('the order: both layout effects, the child first, and then both effects', () => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => {})
    render(<OrderMap />)
    expect(log.mock.calls.flat()).toEqual(['Label: layout', 'AquariumMap: layout', 'Label: effect', 'AquariumMap: effect'])
  })
  test('in an insertion effect a new label is not in its ref, and later React does not allow the state', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {})
    const long = { ...sharks, text: 'x'.repeat(50) }
    const { rerender } = render(<InsertionLabel tank={long} />)
    expect(screen.getByText(long.text)).toHaveClass('beside')
    rerender(<InsertionLabel tank={{ ...long }} />)
    expect(error).toHaveBeenCalledWith('useInsertionEffect must not schedule updates.')
  })
  test('a ref is set in a layout effect', () => {
    let seen = false
    function Part() {
      const ref = useRef<HTMLParagraphElement>(null)
      useLayoutEffect(() => { seen = ref.current !== null }, [])
      return <p ref={ref} />
    }
    render(<Part />)
    expect(seen).toBe(true)
  })
})
