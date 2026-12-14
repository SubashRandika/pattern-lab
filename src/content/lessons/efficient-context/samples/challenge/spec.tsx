import type { Check, CheckTools } from '@/content/challenge'
import type * as Parts from './solution/shop'

const data = [
  { id: 1, name: 'Tea', price: 4 },
  { id: 2, name: 'Coffee', price: 6 },
  { id: 3, name: 'Cocoa', price: 5 },
]

/** A user and products that count how often they are read while rendering: the header reads the user's name, and each card its product's price. */
function counted() {
  const reads = { header: 0, cards: 0 }
  const user: Parts.User = { get name() { reads.header++; return 'Ada' } }
  const products: Parts.Product[] = data.map(({ price, ...rest }) => ({ ...rest, get price() { reads.cards++; return price } }))
  return { user, products, reads }
}

type Tools = Pick<CheckTools, 'screen' | 'user'>
const add = ({ screen, user }: Tools, name: string) => user.click(screen.getByRole('button', { name: `Add ${name}` }))
const toggleDark = ({ screen, user }: Tools) => user.click(screen.getByRole('button', { name: 'Dark mode' }))

export default function checks({ Shop }: typeof Parts): Check[] {
  const setUp = (render: CheckTools['render']) => {
    const shop = counted()
    render(<Shop user={shop.user} products={shop.products} />)
    return shop.reads
  }
  const unchanged = async (tools: Tools & Pick<CheckTools, 'render'>, act: (tools: Tools) => Promise<void>, part: 'header' | 'cards') => {
    const reads = setUp(tools.render)
    const before = reads[part]
    await act(tools)
    return reads[part] === before
  }

  return [
    {
      name: 'Shows the user and the products',
      run({ render, screen, shown, expect }) {
        setUp(render)
        expect(shown('Hello, Ada'), 'The header should say “Hello, Ada”.')
        const missing = data.filter(({ name }) => !screen.queryByRole('button', { name: `Add ${name}` })).map(({ name }) => name)
        expect(missing.length === 0, `Each product should have a button “Add …”. Missing: ${missing.join(', ')}.`)
      },
    },
    {
      name: 'Adding products counts them',
      async run({ render, shown, expect, ...tools }) {
        setUp(render)
        await add(tools, 'Tea')
        await add(tools, 'Coffee')
        expect(shown('Basket: 2'), 'After adding Tea and Coffee, the badge should say “Basket: 2”. Does adding still see the latest basket?')
      },
    },
    {
      name: 'Dark mode switches the page',
      async run({ render, screen, expect, ...tools }) {
        setUp(render)
        await toggleDark({ screen, user: tools.user })
        const button = screen.getByRole('button', { name: 'Dark mode' })
        expect(button.getAttribute('aria-pressed') === 'true' && !!button.closest('.dark'), 'After a click on “Dark mode”, the button should have aria-pressed="true", and the page around it the class “dark”.')
      },
    },
    {
      name: 'Adding to the basket runs no product card',
      async run({ expect, ...tools }) {
        expect(await unchanged(tools, (t) => add(t, 'Tea'), 'cards'), 'Adding Tea ran the product cards. They only need the function that adds, and it does not change.')
      },
    },
    {
      name: 'Adding to the basket does not run the header',
      async run({ expect, ...tools }) {
        expect(await unchanged(tools, (t) => add(t, 'Tea'), 'header'), 'Adding Tea ran the header, which shows only the user’s name.')
      },
    },
    {
      name: 'Dark mode runs no product card',
      async run({ expect, ...tools }) {
        expect(await unchanged(tools, toggleDark, 'cards'), 'Switching to dark mode ran the product cards. The class on the page is enough for their colours.')
      },
    },
    {
      name: 'Dark mode does not run the header',
      async run({ expect, ...tools }) {
        expect(await unchanged(tools, toggleDark, 'header'), 'Switching to dark mode ran the header, which shows only the user’s name.')
      },
    },
  ]
}
