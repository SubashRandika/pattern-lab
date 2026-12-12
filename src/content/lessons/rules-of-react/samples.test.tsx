import { StrictMode } from 'react'
import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, test, vi } from 'vitest'
import { OrderList as HooksList } from './samples/list-hooks'
import { OrderList as PureList } from './samples/list-pure'
import { OrderList as ReadonlyList } from './samples/list-readonly'
import { OrderRows as CallRight } from './samples/mistake-call-right'
import { OrderRows as CallWrong } from './samples/mistake-call-wrong'
import { PerCustomer as CopyRight } from './samples/mistake-copy-right'
import { PerCustomer as CopyWrong } from './samples/mistake-copy-wrong'
import { AddressForm as FocusRight } from './samples/mistake-focus-right'
import { AddressForm as FocusWrong } from './samples/mistake-focus-wrong'
import { DeliveryNote as HookRight } from './samples/mistake-hook-right'
import { DeliveryNote as HookWrong } from './samples/mistake-hook-wrong'
import { Hints as RandomRight } from './samples/mistake-random-right'
import { Hints as RandomWrong } from './samples/mistake-random-wrong'
import { PackButton as SendRight } from './samples/mistake-send-right'
import { PackButton as SendWrong } from './samples/mistake-send-wrong'
import { orders, type Order } from './samples/orders'
import { App as EarlyPage } from './samples/orders-early'
import { Total } from './samples/question-hooks'
import { OrderList as Recap } from './samples/recap'
import { Root } from './samples/strict-root'

const rows = () => screen.getAllByRole('listitem').map((li) => li.textContent)
const type = (name: string, text: string) => userEvent.type(screen.getByRole('textbox', { name }), text)
const click = (name: string) => userEvent.click(screen.getByRole('button', { name }))
const some = (): Order[] => orders.map((order) => ({ ...order }))
const moreHooks = /Rendered more hooks than during the previous render/

// Some samples keep state outside React, so each test loads them afresh.
beforeEach(() => vi.resetModules())
const quietly = () => vi.spyOn(console, 'error').mockImplementation(() => {})

describe('the problem', () => {
  test('the numbers are right at first, and wrong once the page renders again', async () => {
    const { App } = await import('./samples/orders-numbered')
    render(<App />)
    expect(rows()).toEqual(['1. Ada', '2. Bo', '3. Cleo'])
    await type('Note', 'x')
    expect(rows()).toEqual(['4. Ada', '5. Bo', '6. Cleo'])
  })
  test('sorting in one component changes another, on the next render', async () => {
    const { App } = await import('./samples/orders-sorted')
    render(<App />)
    expect(rows()).toEqual(['Cleo', 'Bo', 'Ada'])
    expect(screen.getByText('Pack first: Ada')).toBeVisible()
    await type('Note', 'x')
    expect(screen.getByText('Pack first: Cleo')).toBeVisible()
  })
  test('the early return crashes the page when the first orders arrive', async () => {
    quietly()
    render(<EarlyPage />)
    expect(screen.getByText('No orders yet')).toBeVisible()
    await expect(act(async () => screen.getByRole('button', { name: 'Receive orders' }).click())).rejects.toThrow(moreHooks)
  })
})

describe('implementations', () => {
  test('the first attempt breaks all three rules', async () => {
    const { OrderList } = await import('./samples/list-broken')
    const mine = some()
    const { rerender } = render(<OrderList orders={mine} />)
    expect(rows()[0]).toMatch(/^1\. Cleo/)
    expect(mine[0]?.customer).toBe('Cleo')
    rerender(<OrderList orders={mine} />)
    expect(rows()[0]).toMatch(/^4\. Cleo/)
    // Its only hook comes after the early return. React does not crash then: it forgets the state.
    await userEvent.click(screen.getAllByRole('button', { name: 'Pack' })[0]!)
    expect(screen.getByText(/Packed/)).toBeVisible()
    rerender(<OrderList orders={[]} />)
    rerender(<OrderList orders={mine} />)
    expect(screen.queryByText(/Packed/)).toBeNull()
  })
  test.each([['pure', PureList], ['read-only', ReadonlyList]])('the %s list gives the same answer every time, and leaves its props alone', (_, List) => {
    const mine = some()
    const { rerender } = render(<List orders={mine} />)
    for (let i = 0; i < 2; i++) {
      expect(rows()).toEqual(['1. Cleo', '2. Bo', '3. Ada'])
      rerender(<List orders={mine} />)
    }
    expect(mine).toEqual(orders)
  })
  test('with hooks first, the list can become empty and come back', async () => {
    const pack = vi.fn()
    const { rerender } = render(<HooksList orders={some()} onPack={pack} />)
    await userEvent.click(screen.getAllByRole('button', { name: 'Pack' })[0]!)
    expect(pack).toHaveBeenCalledExactlyOnceWith('c3')
    rerender(<HooksList orders={[]} onPack={pack} />)
    expect(screen.getByText('No orders yet')).toBeVisible()
    rerender(<HooksList orders={some()} onPack={pack} />)
    expect(rows()[0]).toBe('1. Cleo Packed')
  })
  test('Strict Mode changes nothing for a pure list', () => {
    render(<Root />)
    expect(rows()).toEqual(['1. Cleo', '2. Bo', '3. Ada'])
  })
})

test('in the playground, Strict Mode shows the mistake at once', async () => {
  const { App } = await import('./samples/playground')
  render(<App />)
  expect(rows()).toEqual(['4. Ada', '5. Bo', '6. Cleo'])
})

describe('mistakes', () => {
  test('a hook in a condition crashes when the condition changes', () => {
    quietly()
    const { rerender } = render(<HookWrong canEdit={false} />)
    expect(() => rerender(<HookWrong canEdit />)).toThrow(moreHooks)
  })
  test('in its own component, the hook is safe', async () => {
    const { rerender } = render(<HookRight canEdit={false} />)
    rerender(<HookRight canEdit />)
    await type('Note', '!')
    await click('Save')
    rerender(<HookRight canEdit={false} />)
    expect(screen.getByText('Ring the bell!')).toBeVisible()
  })
  test('called as functions, the rows lend their hooks to the list, which crashes when it grows', () => {
    quietly()
    const { rerender } = render(<CallWrong orders={some().slice(0, 2)} />)
    expect(() => rerender(<CallWrong orders={some()} />)).toThrow(moreHooks)
  })
  test('as elements, each row keeps its own state', async () => {
    const { rerender } = render(<CallRight orders={some().slice(0, 2)} />)
    await click('Ada')
    rerender(<CallRight orders={some()} />)
    expect(screen.getAllByRole('button').map((b) => b.getAttribute('aria-pressed'))).toEqual(['true', 'false', 'false'])
  })
  test.each([['while rendering, every render sends again', SendWrong, 4], ['in the handler, it sends once', SendRight, 1]])('%s', async (_, Button, times) => {
    const send = vi.fn()
    const page = () => <StrictMode><Button id="a1" send={send} /></StrictMode>
    const { rerender } = render(page())
    await click('Pack')
    rerender(page())
    expect(send).toHaveBeenCalledTimes(times)
  })
  test.each([['a new key every time loses what was typed', RandomWrong, ''], ['the order’s own id keeps it', RandomRight, 'Fragile']])('%s', async (_, Hints, kept) => {
    const { rerender } = render(<Hints orders={some()} />)
    await type('Hint for Ada', 'Fragile')
    rerender(<Hints orders={some()} />)
    expect(screen.getByRole('textbox', { name: 'Hint for Ada' })).toHaveValue(kept)
  })
  test.each([['while rendering, the focus is taken at every letter', FocusWrong, 'Street'], ['in the handler, the learner keeps typing', FocusRight, 'City']])('%s', async (_, Form, focused) => {
    render(<Form />)
    await click('Save')
    await type('City', 'O')
    expect(screen.getByRole('textbox', { name: focused })).toHaveFocus()
  })
  test('both ways to count give the same result, and leave the orders alone', () => {
    for (const PerCustomer of [CopyWrong, CopyRight]) {
      const mine = [...some(), { id: 'd4', customer: 'Ada', placed: 4 }]
      const before = structuredClone(mine)
      const { unmount } = render(<PerCustomer orders={mine} />)
      expect(rows()).toEqual(['Ada: 2', 'Bo: 1', 'Cleo: 1'])
      expect(mine).toEqual(before)
      unmount()
    }
  })
})

test('the component in the question crashes once its amount arrives', () => {
  quietly()
  const { rerender } = render(<Total amount={null} />)
  expect(() => rerender(<Total amount={10} />)).toThrow(moreHooks)
})
test('the recap works', async () => {
  const pack = vi.fn()
  const mine = Object.freeze(['Bo', 'Ada'])
  const { rerender } = render(<Recap orders={[]} onPack={pack} />)
  rerender(<Recap orders={mine} onPack={pack} />)
  await userEvent.click(screen.getAllByRole('button')[0]!)
  expect(pack).toHaveBeenCalledExactlyOnceWith('Ada')
  expect(screen.getByText('Packed: 1')).toBeVisible()
})
