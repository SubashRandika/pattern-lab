import { act, fireEvent, render, screen } from '@testing-library/react'
import * as React from 'react'
import { Component, createContext, createElement, forwardRef, memo, StrictMode, useContext, type ComponentType, type ReactNode } from 'react'
import * as ReactDOM from 'react-dom'
import { createRoot } from 'react-dom/client'
import * as testUtils from 'react-dom/test-utils'
import { afterEach, describe, expect, test, vi } from 'vitest'
import { AuctionPrice } from './samples/auction-price'
import { CurrencyContext } from './samples/currency'
import { Invoice as CheckRight } from './samples/mistake-check-right'
import { Invoice as CheckWrong } from './samples/mistake-check-wrong'
import { openBasket } from './samples/mistake-root-right'
import { showBasket } from './samples/mistake-root-wrong'
import { NoteField as UnsafeRight } from './samples/mistake-unsafe-right'
import { NoteField as UnsafeWrong } from './samples/mistake-unsafe-wrong'
import { OfferForm } from './samples/offer-form'
import { OfferForm as OldForm } from './samples/offer-form-1'
import { OfferForm as RepairedForm } from './samples/offer-form-2'
import { PriceTag } from './samples/price-tag'
import { Postage } from './samples/question-spot'
import { StampRow } from './samples/question-tags'
import { start } from './samples/recap'
import { Total } from './samples/total'

const text = () => document.body.textContent
const listen = () => ({ error: vi.spyOn(console, 'error').mockImplementation(() => {}), warn: vi.spyOn(console, 'warn').mockImplementation(() => {}) })
const said = (spy: ReturnType<typeof listen>['error']) => spy.mock.calls.map((call) => call.join(' ')).join('\n')
const field = () => screen.getByRole<HTMLInputElement>('textbox')
afterEach(() => { vi.restoreAllMocks(); document.body.innerHTML = '' })

describe('silent', () => {
  test('defaultProps of a function, of memo and of forwardRef are ignored, and those of a class work', () => {
    const { error, warn } = listen()
    const defaults = { defaultProps: { currency: '€' } }
    const Memo = Object.assign(memo(function Memo({ currency }: { currency?: string }) { return <i>{currency}1</i> }), defaults)
    const Forward = Object.assign(forwardRef<HTMLElement, { currency?: string }>(function Forward({ currency }, ref) { return <i ref={ref}>{currency}2</i> }), defaults)
    render(<StrictMode><StampRow /><Memo /><Forward /></StrictMode>)
    expect(text()).toBe('Now 12, at the auction €3012')
    expect(error).not.toHaveBeenCalled()
    expect(warn).not.toHaveBeenCalled()
  })
  test('propTypes are never called', () => {
    const { error } = listen()
    const check = vi.spyOn(Total.propTypes.amount as unknown as { call: () => null }, 'call')
    render(<CheckWrong row={{ amount: '12' }} />)
    expect(text()).toBe('With postage: €123')
    expect(check).not.toHaveBeenCalled()
    expect(error).not.toHaveBeenCalled()
  })
  test('a mixin in a class does nothing', () => {
    const { error, warn } = listen()
    const mounted = vi.fn()
    class Part extends Component { mixins = [{ componentDidMount: mounted }]; render() { return null } }
    render(<Part />)
    expect(mounted).not.toHaveBeenCalled()
    expect(error).not.toHaveBeenCalled()
    expect(warn).not.toHaveBeenCalled()
  })
})

describe('gone', () => {
  test.each(['render', 'hydrate', 'findDOMNode', 'unmountComponentAtNode'])('ReactDOM.%s', (name) => expect(name in ReactDOM).toBe(false))
  test.each(['createClass', 'createFactory', 'PropTypes'])('React.%s', (name) => expect(name in React).toBe(false))
  test('of the test utils, all but act', () => expect(Object.keys(testUtils).filter((name) => name !== 'default')).toEqual(['act']))
  test('a string as a ref', () => {
    listen()
    expect(() => render(createElement('i', { ref: 'field' } as object))).toThrow('Expected ref to be a function')
  })
  test('legacy context: no value, and an error in the console', () => {
    const { error } = listen()
    class Shop extends Component<{ children: ReactNode }> {
      static childContextTypes = { currency: () => null }
      getChildContext() { return { currency: 'CHF' } }
      render() { return this.props.children }
    }
    render(<Shop><OldForm stamp="Blue Swan" price={40} /></Shop>)
    expect(text()).toBe('Your offer for Blue Swan, in ')
    expect(said(error)).toContain('legacy contextTypes API which was removed in React 19')
  })
  test('a javascript: address, replaced by one that throws', () => {
    listen()
    render(createElement('a', { href: 'javascript:void(0)' }, 'x'))
    expect(document.querySelector('a')!.getAttribute('href')).toContain('React has blocked a javascript: URL')
  })
})

describe('warned about, and still running', () => {
  test('the methods with Will in their names', () => {
    const { warn } = listen()
    const ran: string[] = []
    class Part extends Component<{ n: number }> { render() { return null } }
    const names = ['componentWillMount', 'componentWillReceiveProps', 'componentWillUpdate']
    for (const name of names) Object.assign(Part.prototype, { [name]: () => { ran.push(name) } })
    render(<Part n={1} />).rerender(<Part n={2} />)
    expect(ran).toEqual(names)
    for (const name of names) expect(said(warn)).toContain(`${name} has been renamed`)
  })
  test('with UNSAFE_, only Strict Mode says something', () => {
    const { error, warn } = listen()
    render(<UnsafeWrong note="a" />).unmount()
    expect(error).not.toHaveBeenCalled()
    expect(warn).not.toHaveBeenCalled()
    render(<StrictMode><UnsafeWrong note="a" /></StrictMode>)
    expect(said(error)).toContain('UNSAFE_componentWillReceiveProps in strict mode is not recommended')
  })
  test('useFormState', () => {
    const { error } = listen()
    function Part() { const [state] = ReactDOM.useFormState((old: string) => old, 'ready'); return <p>{state}</p> }
    render(<Part />)
    expect(text()).toBe('ready')
    expect(said(error)).toContain('renamed to React.useActionState')
  })
  test('element.ref', () => {
    const { error } = listen()
    const ref = () => {}
    const element = <i ref={ref} /> as unknown as { ref: unknown; props: { ref: unknown } }
    expect(element.ref).toBe(ref)
    expect(element.props.ref).toBe(ref)
    expect(said(error)).toContain('Accessing element.ref was removed in React 19')
  })
})

test('fine, without a word: a class, forwardRef and a Provider', () => {
  const { error, warn } = listen()
  const Words = createContext('')
  const Field = forwardRef<HTMLInputElement>(function Field(_, ref) { return <input ref={ref} /> })
  const ref = React.createRef<HTMLInputElement>()
  render(<Words.Provider value="yes"><Words.Consumer>{(word) => word}</Words.Consumer><Field ref={ref} /><AuctionPrice amount={3} /></Words.Provider>)
  expect(text()).toBe('yes€3')
  expect(ref.current).toBeInstanceOf(HTMLInputElement)
  expect(error).not.toHaveBeenCalled()
  expect(warn).not.toHaveBeenCalled()
})

describe('the offer', () => {
  const type = (value: string) => fireEvent.change(screen.getByRole('spinbutton'), { target: { value } })
  const value = () => screen.getByRole<HTMLInputElement>('spinbutton').value
  const page = (Form: ComponentType<{ stamp: string; price: number }>, stamp: string, price: number) => <CurrencyContext value="CHF"><Form key={Form === OfferForm ? stamp : undefined} stamp={stamp} price={price} /></CurrencyContext>
  test('of the old form is lost when the page renders again', () => {
    listen()
    const { rerender } = render(page(OldForm, 'Blue Swan', 40))
    type('55')
    rerender(page(OldForm, 'Blue Swan', 40))
    expect(value()).toBe('40')
  })
  test.each([['the repaired class', RepairedForm], ['the function', OfferForm]])('of %s stays, and starts again for a new stamp', (_, Form) => {
    const { error, warn } = listen()
    const { rerender } = render(page(Form, 'Blue Swan', 40))
    expect(text()).toBe('Your offer for Blue Swan, in CHF')
    type('55')
    rerender(page(Form, 'Blue Swan', 40))
    expect(value()).toBe('55')
    rerender(page(Form, 'Red Fox', 9))
    expect(value()).toBe('9')
    expect(error).not.toHaveBeenCalled()
    expect(warn).not.toHaveBeenCalled()
  })
  test('page starts with a root', async () => {
    document.body.innerHTML = '<div id="offer"></div>'
    await act(() => import('./samples/main'))
    expect(text()).toBe('Your offer for Blue Swan, in CHF')
  })
})

describe('mistakes', () => {
  test('a note is lost with UNSAFE_, and stays without it', () => {
    listen()
    for (const [Field, left] of [[UnsafeWrong, 'old'], [UnsafeRight, 'typed']] as const) {
      const { rerender, unmount } = render(<Field note="old" />)
      fireEvent.change(field(), { target: { value: 'typed' } })
      rerender(<Field note="old" />)
      expect(field().value).toBe(left)
      rerender(<Field note="new" />)
      expect(field().value).toBe('new')
      unmount()
    }
  })
  test('a new root for each count loses the note, with an error', () => {
    const { error } = listen()
    const box = document.body.appendChild(document.createElement('div'))
    act(() => showBasket(box, 1))
    fireEvent.change(field(), { target: { value: 'Gift' } })
    act(() => showBasket(box, 2))
    expect(said(error)).toContain('createRoot() on a container that has already been passed to createRoot()')
    expect(screen.getAllByRole<HTMLInputElement>('textbox').at(-1)!.value).toBe('')
  })
  test('one root keeps it', () => {
    const { error } = listen()
    const show = openBasket(document.body.appendChild(document.createElement('div')))
    act(() => show(1))
    fireEvent.change(field(), { target: { value: 'Gift' } })
    act(() => show(2))
    expect(text()).toBe('2 stamps ')
    expect(field().value).toBe('Gift')
    expect(error).not.toHaveBeenCalled()
  })
  test('a price is turned into a number where it arrives', () => {
    const { rerender } = render(<CheckRight row={{ amount: '12' }} />)
    expect(text()).toBe('With postage: €15')
    rerender(<CheckRight row={{ amount: 'on request' }} />)
    expect(text()).toBe('Please ask us for the price.')
  })
})

test('a class cannot call useContext', () => {
  listen()
  // eslint-disable-next-line react-hooks/rules-of-hooks
  class Part extends Component { render() { return useContext(CurrencyContext) } }
  expect(() => render(<Part />)).toThrow('Invalid hook call')
})
test('two roots do not share a context', () => {
  const [first, second] = [document.createElement('div'), document.createElement('div')]
  const Show = () => useContext(CurrencyContext)
  act(() => { createRoot(first).render(<CurrencyContext value="CHF"><Show /></CurrencyContext>); createRoot(second).render(<Show />) })
  expect([first.textContent, second.textContent]).toEqual(['CHF', '€'])
})
test('the postage is not a number any more', () => {
  render(<Postage weight={20} />)
  expect(text()).toBe('Postage: €NaN')
})
test('the price tag shows a currency that it is given', () => { render(<PriceTag amount={1} currency="$" />); expect(text()).toBe('$1') })
test('the recap starts, and finds its field', () => {
  act(() => start(document.body.appendChild(document.createElement('div'))))
  fireEvent.click(screen.getByRole('button'))
  expect(screen.getByLabelText('Stamp')).toHaveFocus()
  expect(text()).toContain('Prices in €')
})
