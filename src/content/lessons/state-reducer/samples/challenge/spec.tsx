import { useState } from 'react'
import type { Check } from '@/content/challenge'
import type * as Parts from './solution/use-quantity'

export default function checks({ quantityReducer, useQuantity }: typeof Parts): Check[] {
  type Rule = Parts.QuantityReducer

  function Cart({ rule }: { rule?: Rule }) {
    const { quantity, add, remove, clear } = useQuantity(rule)
    return (
      <>
        <p>{`Quantity: ${quantity}`}</p>
        <button onClick={() => add()}>Add</button>
        <button onClick={() => { add(); add() }}>Add two</button>
        <button onClick={() => remove()}>Remove</button>
        <button onClick={() => clear()}>Clear</button>
      </>
    )
  }
  const upTo = (most: number): Rule => (state, action) => {
    const next = quantityReducer(state, action)
    return next.quantity > most ? state : next
  }

  return [
    {
      name: 'Works as before when there is no rule',
      async run({ render, screen, user, shown, expect }) {
        const click = (name: string) => user.click(screen.getByRole('button', { name }))
        render(<Cart />)
        expect(shown('Quantity: 1'), 'The quantity should start at 1.')
        await click('Add')
        expect(shown('Quantity: 2'), 'Add should raise the quantity by one.')
        await click('Remove')
        await click('Remove')
        await click('Remove')
        expect(shown('Quantity: 0'), 'Remove should lower the quantity by one, and never below zero.')
        await click('Add')
        await click('Clear')
        expect(shown('Quantity: 0'), 'Clear should set the quantity to zero.')
      },
    },
    {
      name: 'quantityReducer works out the next state without changing the old one',
      run({ expect }) {
        const before = Object.freeze({ quantity: 2 })
        let after: { quantity: number } | null = null
        try {
          after = quantityReducer(before, { type: 'add' })
        } catch {
          // changing a frozen object throws
        }
        expect(after?.quantity === 3, 'quantityReducer({ quantity: 2 }, { type: "add" }) should return { quantity: 3 } and leave the first object alone.')
        expect(quantityReducer(before, { type: 'remove' }).quantity === 1, 'quantityReducer should handle "remove" too.')
        expect(quantityReducer(before, { type: 'clear' }).quantity === 0, 'quantityReducer should handle "clear" too.')
      },
    },
    {
      name: 'Two changes in one click both count',
      async run({ render, screen, user, shown, expect }) {
        render(<Cart />)
        await user.click(screen.getByRole('button', { name: 'Add two' }))
        expect(shown('Quantity: 3'), 'Calling add twice in one click should add two.')
      },
    },
    {
      name: 'A rule can refuse a change',
      async run({ render, screen, user, shown, expect }) {
        render(<Cart rule={upTo(2)} />)
        await user.click(screen.getByRole('button', { name: 'Add' }))
        await user.click(screen.getByRole('button', { name: 'Add' }))
        expect(shown('Quantity: 2'), 'With a rule of two at most, the quantity should stop at 2.')
      },
    },
    {
      name: 'A rule can choose a different result',
      async run({ render, screen, user, shown, expect }) {
        render(<Cart rule={(state, action) => (action.type === 'clear' ? { quantity: 5 } : quantityReducer(state, action))} />)
        await user.click(screen.getByRole('button', { name: 'Clear' }))
        expect(shown('Quantity: 5'), 'The state should become whatever the rule returns.')
      },
    },
    {
      name: 'A rule sees the state before the change, and the action',
      async run({ render, screen, user, expect }) {
        const seen: string[] = []
        render(<Cart rule={(state, action) => { seen.push(`${state.quantity} ${action.type}`); return quantityReducer(state, action) }} />)
        await user.click(screen.getByRole('button', { name: 'Add' }))
        expect(seen.length > 0, 'The rule was never called.')
        expect(seen.every((entry) => entry === '1 add'), 'When the quantity is 1 and the user adds, the rule should receive { quantity: 1 } and { type: "add" }.')
      },
    },
    {
      name: 'A rule that changes applies straight away',
      async run({ render, screen, user, shown, expect }) {
        function Page() {
          const [most, setMost] = useState(1)
          return <><button onClick={() => setMost(2)}>More stock</button><Cart rule={upTo(most)} /></>
        }
        render(<Page />)
        await user.click(screen.getByRole('button', { name: 'Add' }))
        expect(shown('Quantity: 1'), 'The first rule allows one at most.')
        await user.click(screen.getByRole('button', { name: 'More stock' }))
        await user.click(screen.getByRole('button', { name: 'Add' }))
        expect(shown('Quantity: 2'), 'After the rule changes to allow two, adding should work.')
      },
    },
  ]
}
