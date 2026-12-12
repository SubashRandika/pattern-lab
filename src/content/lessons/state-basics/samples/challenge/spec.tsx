import type { Check, CheckTools } from '@/content/challenge'
import type * as Parts from './solution/basket'

/** A new list for every check, so that one cannot spoil the next. */
const list = () => [{ name: 'Popcorn', count: 1 }, { name: 'Water', count: 0 }]
const press = ({ user, screen }: Pick<CheckTools, 'user' | 'screen'>, name: string) => user.click(screen.getByRole('button', { name }))

export default function checks({ Basket }: typeof Parts): Check[] {
  return [
    {
      name: 'Shows what the page starts with',
      run({ render, shown, expect }) {
        render(<Basket start={list()} />)
        expect(shown('Popcorn: 1') && shown('Water: 0'), 'The basket should start with “Popcorn: 1” and “Water: 0”.')
      },
    },
    {
      name: 'One more adds one',
      async run({ render, shown, expect, ...tools }) {
        render(<Basket start={list()} />)
        await press(tools, 'One more Popcorn')
        expect(shown('Popcorn: 2'), 'After “One more Popcorn”, the page should say “Popcorn: 2”. If nothing changes, React may have received the same list again.')
      },
    },
    {
      name: 'Two more adds two',
      async run({ render, shown, expect, ...tools }) {
        render(<Basket start={list()} />)
        await press(tools, 'Two more Popcorn')
        expect(shown('Popcorn: 3'), 'After “Two more Popcorn”, the page should say “Popcorn: 3”. The second change has to build on the first.')
      },
    },
    {
      name: 'One less takes one away',
      async run({ render, shown, expect, ...tools }) {
        render(<Basket start={list()} />)
        await press(tools, 'One less Popcorn')
        expect(shown('Popcorn: 0'), 'After “One less Popcorn”, the page should say “Popcorn: 0”.')
      },
    },
    {
      name: 'Never goes below zero',
      async run({ render, shown, expect, ...tools }) {
        render(<Basket start={list()} />)
        await press(tools, 'One less Water')
        expect(shown('Water: 0'), 'There was no water to take away, so the page should still say “Water: 0”.')
      },
    },
    {
      name: 'Leaves the other snacks alone',
      async run({ render, shown, expect, ...tools }) {
        render(<Basket start={list()} />)
        await press(tools, 'One more Popcorn')
        expect(shown('Popcorn: 2'), 'After “One more Popcorn”, the page should say “Popcorn: 2”.')
        expect(shown('Water: 0'), 'Only the popcorn should change. The water should still be there, with 0.')
      },
    },
    {
      name: 'Does not change the list that the page gave',
      async run({ render, expect, ...tools }) {
        const start = list()
        render(<Basket start={start} />)
        await press(tools, 'One more Popcorn')
        expect(JSON.stringify(start) === JSON.stringify(list()), 'The page’s own list has changed. Make new objects, and leave the old ones as they are.')
      },
    },
  ]
}
