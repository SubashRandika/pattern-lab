import { fireEvent, render, screen } from '@testing-library/react'
import { Profiler, type ReactNode } from 'react'
import { describe, expect, test, vi } from 'vitest'
import { Basket as Basket1 } from './samples/basket-1'
import { Basket as Basket2 } from './samples/basket-2'
import { Basket as Basket3 } from './samples/basket-3'
import { App as Starter } from './samples/challenge/starter/app'
import { Checkout } from './samples/checkout'
import { Products } from './samples/chosen-id'
import { Delivery } from './samples/delivery'
import { Address as ChainRight } from './samples/mistake-chain-right'
import { Address as ChainWrong } from './samples/mistake-chain-wrong'
import { Price as MemoRight } from './samples/mistake-memo-right'
import { Price as MemoWrong } from './samples/mistake-memo-wrong'
import { Products as ObjectRight } from './samples/mistake-object-right'
import { Products as ObjectWrong } from './samples/mistake-object-wrong'
import { Find as QuietRight } from './samples/mistake-quiet-right'
import { Find as QuietWrong } from './samples/mistake-quiet-wrong'
import { Photos as RangeRight } from './samples/mistake-range-right'
import { Photos as RangeWrong } from './samples/mistake-range-wrong'
import { Statistics as SlowRight } from './samples/mistake-slow-right'
import { Statistics as SlowWrong } from './samples/mistake-slow-wrong'
import { Offer } from './samples/question-discount'
import { Basket as Recap } from './samples/recap'
import { summaryOf } from './samples/summary'
import { Names } from './samples/table'

const click = (name?: string) => fireEvent.click(screen.getByRole('button', name ? { name } : undefined))
const type = (value: string) => fireEvent.change(screen.getByRole('textbox'), { target: { value } })
const items = () => screen.queryAllByRole('listitem').map((li) => li.textContent)

/** Renders, and writes down what the page said after every commit. */
function watch(ui: ReactNode) {
  const seen: (string | undefined)[] = []
  render(<Profiler id="watched" onRender={() => { seen.push(document.querySelector('p')?.textContent) }}>{ui}</Profiler>)
  return seen
}

describe('the problem', () => {
  test('1: adding keeps the total right', () => {
    render(<Basket1 />)
    click()
    expect(screen.getByText('4 items, total: 22')).toBeVisible()
  })
  test('2: removing does not', () => {
    render(<Basket2 />)
    click('Remove the last one')
    expect(screen.getByText('2 items, total: 19')).toBeVisible()
  })
  test('3: an effect is right in the end, and wrong before that', () => {
    const seen = watch(<Basket3 />)
    expect(seen).toEqual(['3 items, total: 0', '3 items, total: 19'])
    click('Remove the last one')
    expect(seen.slice(2)).toEqual(['2 items, total: 19', '2 items, total: 10'])
  })
})

describe('implementations', () => {
  test('what is missing follows from the price', () => {
    render(<Delivery />)
    expect(screen.getByText('Spend 30 more for free delivery')).toBeVisible()
    click()
    click()
    expect(screen.getByText('Delivery is free')).toBeVisible()
  })
  test('the summary knows all the rules, without React', () => {
    const item = (price: number) => ({ name: 'x', price })
    expect(summaryOf([])).toEqual({ count: 0, total: 0, shipping: 0, toPay: 0 })
    expect(summaryOf([item(20)])).toEqual({ count: 1, total: 20, shipping: 5, toPay: 25 })
    expect(summaryOf([item(20), item(30)])).toEqual({ count: 2, total: 50, shipping: 0, toPay: 50 })
    render(<Checkout items={[item(20)]} />)
    expect(screen.getByText('1 items for 20, shipping 5, to pay: 25')).toBeVisible()
  })
  test('a page that no longer exists is never shown, and the names of the parent keep their order', () => {
    const names = ['Dora', 'Ada', 'Carl', 'Bea', 'Adam']
    render(<Names names={names} />)
    expect(items()).toEqual(['Ada', 'Adam'])
    click('Next page')
    click('Next page')
    expect(screen.getByText('Page 3 of 3')).toBeVisible()
    expect(items()).toEqual(['Dora'])
    type('ad')
    expect(screen.getByText('Page 1 of 1')).toBeVisible()
    expect(items()).toEqual(['Ada', 'Adam'])
    type('nobody')
    expect(screen.getByText('Page 1 of 1')).toBeVisible()
    expect(names).toEqual(['Dora', 'Ada', 'Carl', 'Bea', 'Adam'])
  })
  test('the recap works', () => {
    render(<Recap />)
    expect(screen.getByText('2 items, total: 10')).toBeVisible()
    click()
    expect(screen.getByText('3 items, total: 20, with free delivery')).toBeVisible()
  })
  test('the challenge starts with a tick that nobody can see', () => {
    render(<Starter />)
    fireEvent.click(screen.getByRole('checkbox', { name: 'Bake' }))
    expect(screen.getByRole('checkbox', { name: 'Bake' })).not.toBeChecked()
    expect(screen.getByText('1 open')).toBeVisible()
  })
})

describe('mistakes', () => {
  test.each([['effects need three steps', ChainWrong, ['Paris in France', 'Paris in Italy', 'Paris in Italy', 'Rome in Italy']], ['the handler needs one', ChainRight, ['Paris in France', 'Rome in Italy']]])('%s', (_, Address, expected) => {
    const seen = watch(<Address />)
    click()
    expect(seen).toEqual(expected)
  })
  test.each([['a copy keeps the old price', ObjectWrong, 'Tea costs 4'], ['an id finds the new one', ObjectRight, 'Tea costs 5'], ['so does the typed one', Products, 'Tea costs 5']])('%s', (_, List, text) => {
    const { rerender } = render(<List products={[{ id: 1, name: 'Tea', price: 4 }]} />)
    click()
    rerender(<List products={[{ id: 1, name: 'Tea', price: 5 }]} />)
    expect(screen.getByText(text)).toBeVisible()
  })
  test.each([['a stored position points nowhere', RangeWrong, 'Nothing to see'], ['a derived one shows the last photo', RangeRight, 'Sea']])('%s', (_, Photos, text) => {
    const { rerender } = render(<Photos photos={['Sea', 'Sky', 'Sun']} />)
    click()
    click()
    expect(screen.getByText('Sun')).toBeVisible()
    rerender(<Photos photos={['Sea']} />)
    expect(screen.getByText(text)).toBeVisible()
  })
  test('with and without useMemo, the sum is the same', () => {
    render(<><MemoWrong net={10} tax={2} /><MemoRight net={10} tax={2} /></>)
    expect(screen.getAllByText('12 euros')).toHaveLength(2)
  })
  test.each([['without useMemo, the help runs the analysis', SlowWrong, 2], ['with it, it does not', SlowRight, 1]])('%s', (_, Statistics, times) => {
    const analyse = vi.fn(() => 42)
    const sales = [1, 2, 3]
    const { rerender } = render(<Statistics sales={sales} analyse={analyse} />)
    click()
    expect(analyse).toHaveBeenCalledTimes(times)
    rerender(<Statistics sales={[4]} analyse={analyse} />)
    expect(analyse).toHaveBeenCalledTimes(times + 1)
  })
  test('only the better search says how many it found', () => {
    const { unmount } = render(<QuietWrong names={['Ada', 'Bea']} />)
    type('A')
    expect(items()).toEqual(['Ada'])
    expect(screen.queryByRole('status')).toBeNull()
    unmount()
    render(<QuietRight names={['Ada', 'Bea']} />)
    type('A')
    expect(screen.getByRole('status')).toHaveTextContent('1 found')
  })
})

test('the question is right: a stored price does not follow', () => {
  render(<Offer />)
  expect(screen.getByRole('button')).toHaveTextContent('1 for 10, or 10')
  click()
  expect(screen.getByRole('button')).toHaveTextContent('2 for 10, or 20')
})
