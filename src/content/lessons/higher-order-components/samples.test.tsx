import { act, fireEvent, render, screen } from '@testing-library/react'
import { readFileSync } from 'node:fs'
import { ESLint } from 'eslint'
import { Component, createRef, forwardRef, lazy, memo, type ComponentType, type Ref } from 'react'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { compile } from '@/test/react-compiler.mjs'
import { takeRuns, logged } from '@/test/run-log'
import { CostumeCard as WithHooks } from './samples/costume-card-hook'
import { CostumeCard } from './samples/costume-card'
import { CostumeCard as Swapped } from './samples/costume-card-swapped'
import { InfoPage as FrameRight } from './samples/mistake-frame-right'
import { InfoPage as FrameWrong } from './samples/mistake-frame-wrong'
import { withHire as hireRight } from './samples/mistake-memo-right'
import { withHire as hireWrong } from './samples/mistake-memo-wrong'
import { HireButton as PropsRight } from './samples/mistake-props-right'
import { HireButton as PropsWrong } from './samples/mistake-props-wrong'
import { NotePage as NoteRight } from './samples/mistake-render-right'
import { NotePage as NoteWrong } from './samples/mistake-render-wrong'
import { PriceTag as SpreadRight } from './samples/mistake-spread-right'
import { PriceTag as SpreadWrong } from './samples/mistake-spread-wrong'
import { ShopSign } from './samples/question-order'
import { FittingRoom } from './samples/question-spot'
import { Badge } from './samples/recap'
import { changeLeft, CustomerContext, stockOf, type Id } from './samples/shop'
import { withStock as bridge } from './samples/with-stock-bridge'
import { withStock as fromClass } from './samples/with-stock-class'
import { StockShelf } from './samples/with-stock-safe'

const folder = 'src/content/lessons/higher-order-components/samples'
const change = (id: string, by: number) => act(() => changeLeft(id, by))
const text = () => document.body.textContent
beforeEach(() => {
  changeLeft('Pirate', 3 - stockOf('Pirate').left)
  changeLeft('Witch', 1 - stockOf('Witch').left)
})
afterEach(() => vi.restoreAllMocks())

describe('the price', () => {
  test('is the one of the last wrapper, and nothing complains', () => {
    const errors = vi.spyOn(console, 'error')
    render(<CostumeCard id="Pirate" />)
    expect(text()).toBe('Pirate: €180 a day, 3 left')
    expect(errors).not.toHaveBeenCalled()
  })
  test('is right in another order', () => { render(<Swapped id="Pirate" />); expect(text()).toBe('Pirate: €12 a day, 3 left') })
  test('is right with hooks, also for a member', () => {
    render(<CustomerContext value={true}><WithHooks id="Pirate" /></CustomerContext>)
    expect(text()).toBe('Pirate: €10 a day, 3 left')
    change('Pirate', -1)
    expect(text()).toBe('Pirate: €10 a day, 2 left')
  })
  test('of the page is replaced by a spread record, and stays beside a named one', () => {
    const { unmount } = render(<SpreadWrong id="Pirate" price={12} />)
    expect(text()).toBe('€180 a day, 3 left')
    unmount()
    render(<SpreadRight id="Pirate" price={12} />)
    expect(text()).toBe('€12 a day, 3 left')
  })
})

describe.each<[string, ComponentType<Id>]>([
  ['the wrapper as a class', fromClass<Id>(({ id, left }) => <p>{id} {left}</p>)],
  ['the wrapper around the hook', bridge<Id>(({ id, left }) => <p>{id} {left}</p>)],
])('%s', (_, Part) => {
  test('follows the number and the costume', () => {
    const { rerender } = render(<Part id="Pirate" />)
    change('Pirate', -1)
    expect(text()).toBe('Pirate 2')
    rerender(<Part id="Witch" />)
    expect(text()).toBe('Witch 1')
  })
})

test('the safe wrapper gives one prop, and says in its name what it wraps', () => {
  render(<StockShelf id="Pirate" />)
  expect(text()).toBe('Pirate: 3 on the shelf, €180 if lost')
  expect(StockShelf.displayName).toBe('withStock(Shelf)')
})

test('the recap works', () => { render(<Badge id="Witch" />); expect(text()).toBe('1 left') })

test('wrapped while rendering, the typed text is lost at the next render of the page', () => {
  const field = () => screen.getByRole<HTMLInputElement>('textbox')
  const type = () => fireEvent.change(field(), { target: { value: 'too long' } })
  for (const [Page, kept] of [[NoteWrong, ''], [NoteRight, 'too long']] as const) {
    const { rerender, unmount } = render(<Page id="Pirate" />)
    type()
    rerender(<Page id="Pirate" />)
    expect(field().value).toBe(kept)
    unmount()
  }
  render(<FittingRoom />)
  type()
  fireEvent.click(screen.getByRole('button', { name: 'Light' }))
  expect(field().value).toBe('')
})

test('the lint rules of React report a wrapper made while rendering', async () => {
  const eslint = new ESLint({ overrideConfig: { files: ['**/*.tsx'], rules: { 'react-hooks/static-components': 'error' } } })
  const [report] = await eslint.lintFiles(`${folder}/mistake-render-wrong.tsx`)
  expect(report!.messages.map((m) => m.ruleId)).toContain('react-hooks/static-components')
}, 60_000)

test('a wrapper that picks its props loses the others', () => {
  const log = vi.spyOn(console, 'log').mockImplementation(() => {})
  const { unmount } = render(<PropsWrong disabled aria-label="Hire the witch">Hire</PropsWrong>)
  expect(screen.getByRole('button')).toBeEnabled()
  expect(screen.getByRole('button')).not.toHaveAttribute('aria-label')
  unmount()
  const onClick = vi.fn()
  const { rerender } = render(<PropsRight disabled aria-label="Hire the witch">Hire</PropsRight>)
  expect(screen.getByRole('button', { name: 'Hire the witch' })).toBeDisabled()
  rerender(<PropsRight onClick={onClick}>Hire</PropsRight>)
  fireEvent.click(screen.getByRole('button'))
  expect([onClick, log].map((f) => f.mock.calls.length)).toEqual([1, 1])
})

test('a new function in each render makes memo useless', () => {
  const runs = (withHire: typeof hireWrong) => {
    const Part = withHire<Id>(memo(logged(function Picture() { return null })))
    takeRuns()
    const { rerender } = render(<Part id="Pirate" />)
    rerender(<Part id="Pirate" />)
    return takeRuns().length
  }
  expect([runs(hireWrong), runs(hireRight)]).toEqual([2, 1])
})

test('a frame needs no wrapper: both pages are the same', () => {
  const { container, unmount } = render(<FrameWrong />)
  const wrapped = container.innerHTML
  unmount()
  expect(render(<FrameRight />).container.innerHTML).toBe(wrapped)
})

test('of two wrappers that give the same prop, the inner one wins', () => { render(<ShopSign />); expect(text()).toBe('Sale') })

describe('what the lesson says about wrappers in React 19', () => {
  type FieldProps = Id & { ref?: Ref<HTMLInputElement> }
  const Field = ({ ref }: FieldProps) => <input ref={ref} />

  test('a ref goes through a function, and stops at a class', () => {
    const ref = createRef<HTMLInputElement>()
    const Through = bridge<FieldProps>(Field)
    const { unmount } = render(<Through id="Witch" ref={ref} />)
    expect(ref.current).toBeInstanceOf(HTMLInputElement)
    unmount()
    const outer = createRef<unknown>()
    const Stops = fromClass<Id>(Field) as unknown as ComponentType<Id & { ref: Ref<unknown> }>
    render(<Stops id="Witch" ref={outer} />)
    expect(outer.current).toBeInstanceOf(Component)
  })

  test('functions and values on the component inside do not come along', () => {
    const Page = Object.assign(({ id }: Id) => <p>{id}</p>, { title: 'Costumes' })
    expect(bridge<Id>(Page)).not.toHaveProperty('title')
  })

  test('memo, lazy and forwardRef take a component or a function, and return something to render', () => {
    const Part = () => <p>here</p>
    for (const Wrapped of [memo(Part), forwardRef<HTMLParagraphElement>(Part)]) {
      const { unmount } = render(<Wrapped />)
      expect(text()).toBe('here')
      unmount()
    }
    expect(lazy(async () => ({ default: Part }))).toHaveProperty('$$typeof')
  })

  test('the React Compiler does not change a component that a function returns', async () => {
    const compiled = async (file: string) => (await compile(readFileSync(`${folder}/${file}`, 'utf8'), file)).code.includes('react/compiler-runtime')
    expect([await compiled('wrappers.tsx'), await compiled('costume-card-hook.tsx')]).toEqual([false, true])
  })
})
