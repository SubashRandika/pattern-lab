import { act, fireEvent, render, screen } from '@testing-library/react'
import NextLink from 'next/link'
import { StrictMode, use, useState } from 'react'
import { renderToString } from 'react-dom/server'
import { beforeEach, describe, expect, test, vi } from 'vitest'
import { describeSample } from '@/test/describe-sample'
import { App } from './samples/app'
import { counterScale } from './samples/counter-scale'
import * as containerRight from './samples/mistake-container-right'
import * as containerWrong from './samples/mistake-container-wrong'
import * as defaultRight from './samples/mistake-default-right'
import * as defaultWrong from './samples/mistake-default-wrong'
import { Counter as RenderRight } from './samples/mistake-render-right'
import { Counter as RenderWrong } from './samples/mistake-render-wrong'
import { Price as PriceRight } from './samples/mistake-rule-right'
import { Price as PriceWrong } from './samples/mistake-rule-wrong'
import { PayButton } from './samples/pay-button'
import { createPracticeScale, practiceScale } from './samples/practice-scale'
import { priceOf } from './samples/price-of'
import { ProductCard } from './samples/product-card'
import { Weight as DefaultQuestion } from './samples/question-default'
import { Weight as SpotQuestion } from './samples/question-spot'
import * as recap from './samples/recap'
import { ScaleContext, useWeight } from './samples/scale-context'
import { connectScale } from './samples/scale-driver'
import { SellButton } from './samples/sell-button'
import { Till as Till1 } from './samples/till-1'
import { Till as Till2 } from './samples/till-2'
import { Till as TillProp } from './samples/till-prop'

let log = vi.spyOn(console, 'log')
beforeEach(() => { log = vi.spyOn(console, 'log').mockImplementation(() => {}); counterScale.put(0); practiceScale.put(0) })
const click = (name: string) => fireEvent.click(screen.getByRole('button', { name }))
const connections = () => log.mock.calls.filter(([text]) => String(text).startsWith('Connected')).length

describe('the three tills', () => {
  test('1: imports the device, so it always shows the real scale', () => {
    render(<Till1 />)
    act(() => { practiceScale.put(400); counterScale.put(250) })
    expect(screen.getByText('€6.00')).toBeInTheDocument()
  })
  test('2: a flag chooses between two that it knows', () => {
    render(<Till2 practice />)
    act(() => { practiceScale.put(400); counterScale.put(250) })
    expect(screen.getByText('€9.60')).toBeInTheDocument()
  })
  test('3: takes any scale, and moves to another one', () => {
    const a = createPracticeScale(100), b = createPracticeScale(200)
    const { rerender } = render(<TillProp scale={a} />)
    expect(screen.getByText('100 g')).toBeInTheDocument()
    rerender(<TillProp scale={b} />)
    act(() => a.put(999))
    expect(screen.getByText('200 g')).toBeInTheDocument()
  })
})

test('without a scale, the hook complains', () => {
  const Lost = () => <>{useWeight()}</>
  expect(() => renderToString(<Lost />)).toThrow('useWeight needs a scale in ScaleContext')
})

test('the playground: practice does not touch the real scale, and the other way round', () => {
  render(<StrictMode><App /></StrictMode>)
  click('Put 250 g on the real scale')
  expect(screen.getByText('€6.00')).toBeInTheDocument()
  click('Practise')
  expect(screen.getByText('€0.00')).toBeInTheDocument()
  click('Pretend that 400 g are on it')
  expect(screen.getByText('You get 400 g')).toBeInTheDocument()
  click('Back to selling')
  expect(screen.getByText('€6.00')).toBeInTheDocument()
})

describeSample('the test of the till', () => import('./samples/till.test'), ['passes'])

test('the recap', () => {
  const scale = createPracticeScale(70)
  render(<recap.ScaleContext value={scale}><recap.Till /></recap.ScaleContext>)
  expect(screen.getByText('70 g')).toBeInTheDocument()
})

describe('mistakes', () => {
  test('made while rendering: a connection for each render', () => {
    render(<RenderWrong />)
    click('Help'); click('Help'); click('Help')
    expect(connections()).toBe(4)
  })
  test('made once, outside: no new connection', () => {
    render(<RenderRight />)
    click('Help'); click('Help'); click('Help')
    expect(connections()).toBe(0) // it connected when its file was loaded
  })
  test('made in a useState initializer: once, and twice in Strict Mode', () => {
    const Page = () => { useState(() => connectScale('USB 1')); const [n, set] = useState(0); return <button onClick={() => set(n + 1)}>more</button> }
    const { unmount } = render(<Page />)
    click('more')
    expect(connections()).toBe(1)
    unmount()
    log.mockClear()
    render(<StrictMode><Page /></StrictMode>)
    expect(connections()).toBe(2)
  })
  test('the real one as the default: forgotten, and the device is used', () => {
    let found: unknown
    const Wrong = () => { found = defaultWrong.useScale(); return null }
    const Right = () => { defaultRight.useScale(); return null }
    render(<Wrong />)
    expect(found).toBe(counterScale)
    expect(() => renderToString(<Right />)).toThrow('useScale needs a scale in ScaleContext')
  })
  test('a container: the button wants a printer, and has to be given a scale and a bank', () => {
    const printer = { print: vi.fn() }
    const { unmount } = render(<containerWrong.PrintButton text="Brie" />)
    click('Print') // nothing happens, and nothing says why
    unmount()
    const more = render(<containerWrong.ServicesContext value={{ printer, scale: practiceScale, bank: { pay: async () => {} } }}><containerWrong.PrintButton text="Brie" /></containerWrong.ServicesContext>)
    click('Print')
    more.unmount()
    render(<containerRight.PrintButton text="Gouda" printer={printer} />)
    click('Print')
    expect(printer.print.mock.calls).toEqual([['Brie'], ['Gouda']])
    // @ts-expect-error a test cannot leave out what the button does not use
    void (<containerWrong.ServicesContext value={{ printer }} />)
  })
  test('a rule that is handed over gives the same price', () => {
    render(<><PriceWrong grams={250} priceOf={priceOf} /><PriceRight grams={250} /></>)
    expect(screen.getAllByText('€6.00')).toHaveLength(2)
  })
})

describe('applications', () => {
  test('a card takes the link of the app, and next/link fits', () => {
    render(<><ProductCard name="Brie" href="/brie" /><ProductCard name="Feta" href="/feta" Link={({ href, children }) => <a href={href} data-router>{children}</a>} /></>)
    const [plain, own] = screen.getAllByRole('link')
    expect(plain).toHaveAttribute('href', '/brie')
    expect(plain).not.toHaveAttribute('data-router')
    expect(own).toHaveAttribute('data-router')
    void (<ProductCard name="Brie" href="/brie" Link={NextLink} />)
  })
  test('a clock that stands still', () => {
    const onSell = vi.fn()
    render(<SellButton cheese="Brie" onSell={onSell} now={() => 7} />)
    click('Sell Brie')
    expect(onSell).toHaveBeenCalledWith({ cheese: 'Brie', at: 7 })
  })
  test.each([[true, 'Paid'], [false, 'The card was refused']])('a card reader that says %s', async (paid, text) => {
    render(<PayButton cents={600} reader={{ pay: async () => paid }} />)
    await act(async () => click('Pay by card'))
    expect(screen.getByRole('status')).toHaveTextContent(text)
  })
})

describe('questions', () => {
  test('a default that connects: once for each render', () => {
    const { rerender } = render(<DefaultQuestion />)
    rerender(<DefaultQuestion />)
    rerender(<DefaultQuestion />)
    expect(connections()).toBe(3)
  })
  test('kept in state: the first scale stays', () => {
    const a = createPracticeScale(100), b = createPracticeScale(200)
    const { rerender } = render(<SpotQuestion scale={a} />)
    rerender(<SpotQuestion scale={b} />)
    expect(screen.getByText('100 g')).toBeInTheDocument()
  })
  test('the nearest scale counts: two counters on one page', () => {
    const Here = () => <p>{use(ScaleContext) === practiceScale ? 'practice' : 'real'}</p>
    render(<ScaleContext value={counterScale}><Here /><ScaleContext value={practiceScale}><Here /></ScaleContext></ScaleContext>)
    expect(screen.getAllByText(/practice|real/).map((p) => p.textContent)).toEqual(['real', 'practice'])
  })
})
