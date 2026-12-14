import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, test, vi } from 'vitest'
import { logRuns, takeRuns } from '@/test/run-log'
import { Page as Actions } from './samples/actions'
import { App as Starter } from './samples/challenge/starter/app'
import { ProfileForm as FieldsRight } from './samples/mistake-fields-right'
import { ProfileForm as FieldsWrong } from './samples/mistake-fields-wrong'
import { Page as HighRight } from './samples/mistake-high-right'
import { Page as HighWrong } from './samples/mistake-high-wrong'
import { Page as ObjectRight } from './samples/mistake-object-right'
import { Page as ObjectWrong } from './samples/mistake-object-wrong'
import { BasketBadge as SilentRight, BasketContext as RightContext } from './samples/mistake-silent-right'
import { BasketBadge as SilentWrong, BasketContext as WrongContext } from './samples/mistake-silent-wrong'
import { Page as StaleRight } from './samples/mistake-stale-right'
import { Page as StaleWrong } from './samples/mistake-stale-wrong'
import { BasketBadge as AddBadge, BasketProvider as AddProvider, ProductCard as AddCard } from './samples/question-add'
import { Page as Dark } from './samples/question-dark'
import { AddButton, BasketBadge as RecapBadge, BasketProvider as RecapProvider } from './samples/recap'
import { BasketProvider, useBasket, useBasketDispatch, type BasketAction } from './samples/reducer'
import { App as Recommended } from './samples/shop'
import { Page as Shop1 } from './samples/shop-1'
import { Page as Shop2 } from './samples/shop-2'
import { Page as Shop3 } from './samples/shop-3'
import { Page as Split } from './samples/split'
import { SaveButton, ToastProvider } from './samples/toasts'

vi.mock('react', async (original) => (await import('@/test/run-log')).logMemo(original))
vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))
beforeEach(() => void takeRuns())

const click = (name: string) => fireEvent.click(screen.getByRole('button', { name }))
const times = (runs: string[], name: string) => runs.filter((run) => run === name).length

describe('the problem', () => {
  test.each([['1: one value', Shop1], ['2: even with memo on the cards', Shop2], ['3: even with useMemo on the value', Shop3]])('%s, adding Tea runs every reader', (_, Page) => {
    render(<Page />)
    takeRuns()
    click('Add Tea')
    const runs = takeRuns()
    expect(runs.slice(0, 4)).toEqual(['ShopProvider', 'Header', 'DarkModeButton', 'BasketBadge'])
    expect(times(runs, 'ProductCard')).toBe(6)
    expect(screen.getByRole('status')).toHaveTextContent('Basket: 1')
  })
})

describe('implementations', () => {
  test('basic: dark mode runs only its own provider and reader', () => {
    render(<Split />)
    takeRuns()
    click('Dark mode')
    expect(takeRuns()).toEqual(['DarkProvider', 'DarkModeButton'])
  })
  test('improved: adding runs the provider and the badge, and no card', () => {
    render(<Actions />)
    takeRuns()
    click('Add Tea')
    click('Add Coffee')
    expect(takeRuns()).toEqual(['BasketProvider', 'BasketBadge', 'BasketProvider', 'BasketBadge'])
    expect(screen.getByRole('status')).toHaveTextContent('Basket: 2')
  })
  test('recommended: the app shows six products and a working basket', () => {
    render(<Recommended />)
    expect(screen.getAllByRole('listitem')).toHaveLength(6)
    click('Add Mugs')
    expect(screen.getByRole('status')).toHaveTextContent('Basket: 1')
  })
  test('typescript: one dispatch for every action, the same at every render', () => {
    const seen: unknown[] = []
    function Controls() {
      const dispatch = useBasketDispatch()
      seen.push(dispatch)
      const basket = useBasket()
      return (
        <>
          <p>{basket.join(', ') || 'Empty'}</p>
          <button onClick={() => dispatch({ type: 'add', name: 'Tea' })}>Add</button>
          <button onClick={() => dispatch({ type: 'remove', name: 'Tea' })}>Remove</button>
          <button onClick={() => dispatch({ type: 'clear' })}>Clear</button>
        </>
      )
    }
    render(<BasketProvider><Controls /></BasketProvider>)
    click('Add')
    click('Add')
    expect(screen.getByText('Tea, Tea')).toBeInTheDocument()
    click('Remove')
    expect(screen.getByText('Empty')).toBeInTheDocument()
    expect(new Set(seen).size).toBe(1)
    // @ts-expect-error An action that does not exist.
    const unknown: BasketAction = { type: 'buy' }
    expect(unknown).toBeDefined()
  })
  test('typescript: the hook says where it belongs', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    function Lost() {
      useBasketDispatch()
      return null
    }
    expect(() => render(<Lost />)).toThrow('useBasketDispatch must be used inside BasketProvider.')
  })
  test('real world: saving shows a toast, and the button does not run again', () => {
    render(<ToastProvider><SaveButton /></ToastProvider>)
    takeRuns()
    click('Save')
    expect(takeRuns()).toEqual(['ToastProvider', 'ToastList'])
    expect(screen.getByRole('listitem')).toHaveTextContent('Saved')
  })
  test('recap: adding runs the provider and the badge', () => {
    render(<RecapProvider><RecapBadge /><AddButton name="Tea" /></RecapProvider>)
    takeRuns()
    click('Add Tea')
    expect(takeRuns()).toEqual(['BasketProvider', 'BasketBadge'])
  })
  test('the challenge starter shows its products', () => {
    render(<Starter />)
    expect(screen.getAllByRole('listitem')).toHaveLength(4)
  })
})

describe('mistakes', () => {
  test('a new object as the value runs the dark mode button when the basket changes', () => {
    render(<ObjectWrong />)
    takeRuns()
    click('Add Tea')
    expect(takeRuns()).toEqual(['ShopProvider', 'DarkModeButton'])
  })
  test('the same object while dark mode is the same', () => {
    render(<ObjectRight />)
    takeRuns()
    click('Add Tea')
    expect(takeRuns()).toEqual(['ShopProvider'])
    click('Dark mode')
    expect(screen.getByRole('button', { name: 'Dark mode' })).toHaveAttribute('aria-pressed', 'true')
  })
  test('a function that adds to the first basket loses the earlier products', () => {
    render(<StaleWrong />)
    click('Add Tea')
    click('Add Coffee')
    expect(screen.getByRole('status')).toHaveTextContent('Basket: 1')
  })
  test('an updater function adds to the latest basket', () => {
    render(<StaleRight />)
    click('Add Tea')
    click('Add Coffee')
    expect(screen.getByRole('status')).toHaveTextContent('Basket: 2')
  })
  test.each([['two contexts', FieldsWrong], ['one state', FieldsRight]])('the profile form with %s works the same', (_, Form) => {
    render(<Form />)
    fireEvent.change(screen.getByRole('textbox', { name: 'Name' }), { target: { value: 'Ada' } })
    fireEvent.change(screen.getByRole('textbox', { name: 'Email' }), { target: { value: 'ada@example.com' } })
    expect([screen.getByRole('textbox', { name: 'Name' }), screen.getByRole('textbox', { name: 'Email' })].map((i) => (i as HTMLInputElement).value)).toEqual(['Ada', 'ada@example.com'])
  })
  test('reading the basket high runs everything below it', () => {
    render(<HighWrong />)
    takeRuns()
    click('Add Tea')
    const runs = takeRuns()
    expect(runs.slice(0, 3)).toEqual(['BasketProvider', 'Store', 'Catalogue'])
    expect(times(runs, 'ProductCard')).toBe(6)
  })
  test('reading it where it is shown runs only that part', () => {
    render(<HighRight />)
    takeRuns()
    click('Add Tea')
    expect(takeRuns()).toEqual(['BasketProvider', 'BasketCount'])
    expect(screen.getByRole('status')).toHaveTextContent('Basket: 1')
  })
  test('a count without a status role is not announced', () => {
    render(<WrongContext value={['Tea']}><SilentWrong /></WrongContext>)
    expect(screen.queryByRole('status')).toBeNull()
  })
  test('with role="status", the new count is read out', () => {
    render(<RightContext value={['Tea']}><SilentRight /></RightContext>)
    expect(screen.getByRole('status')).toHaveTextContent('Basket: 1')
  })
})

describe('questions', () => {
  test('dark: only the dark provider and its reader run', () => {
    render(<Dark />)
    takeRuns()
    click('Dark mode')
    expect(takeRuns()).toEqual(['DarkProvider', 'DarkModeButton'])
  })
  test('add: a new function at every render runs every card', () => {
    render(<AddProvider><AddBadge /><ul><AddCard name="Tea" /><AddCard name="Coffee" /></ul></AddProvider>)
    takeRuns()
    click('Add Tea')
    expect(takeRuns()).toEqual(['BasketProvider', 'BasketBadge', 'ProductCard', 'ProductCard'])
  })
})
