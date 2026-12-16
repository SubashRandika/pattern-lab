import type { Check, CheckTools } from '@/content/challenge'
import type * as Parts from './solution/categories'
import type { Category } from './solution/categories'

const shop: Category[] = [
  { id: 'a', name: 'Books', products: 1, children: [
    { id: 'b', name: 'Novels', products: 2, children: [
      { id: 'c', name: 'Crime', products: 3, children: [{ id: 'd', name: 'Nordic', products: 4, children: [{ id: 'e', name: 'Signed', products: 5 }] }] },
    ] },
    { id: 'f', name: 'New', products: 6, children: [{ id: 'g', name: 'Poems', products: 1 }] },
  ] },
  { id: 'h', name: 'Music', products: 0, children: [
    { id: 'i', name: 'New', products: 7, children: [{ id: 'j', name: 'Jazz', products: 8 }] },
    { id: 'k', name: 'Vinyl', products: 9, children: [] },
  ] },
  { id: 'l', name: 'Gifts', products: 10 },
]

/** Clicks a category, found by the start of its name. */
async function open({ screen, user, expect }: CheckTools, name: string, which = 0) {
  const button = screen.queryAllByRole('button', { name: new RegExp(`^${name}`) })[which]
  expect(button !== undefined, `“${name}” has something inside, so it should be a button that opens it.`)
  await user.click(button!)
}

/** The part of the page that holds this name. */
const placeOf = ({ screen }: CheckTools, name: string) => screen.queryAllByText(new RegExp(`^${name}`)).at(0)
const isShown = (tools: CheckTools, name: string) => {
  const place = placeOf(tools, name)
  return place !== undefined && place.closest('[hidden]') === null
}

export default function checks({ Categories }: typeof Parts): Check[] {
  return [
    {
      name: 'Shows categories at every depth',
      async run(tools) {
        tools.render(<Categories categories={shop} />)
        for (const name of ['Books', 'Novels', 'Crime', 'Nordic']) await open(tools, name)
        tools.expect(isShown(tools, 'Signed'), '“Signed” is five levels down, and it is not on the page. A category should show its children in the same way as itself.')
      },
    },
    {
      name: 'Puts each list inside its category',
      async run(tools) {
        tools.render(<Categories categories={shop} />)
        await open(tools, 'Books')
        tools.expect(isShown(tools, 'Novels'), 'After a click on “Books”, “Novels” should be on the page.')
        const inner = placeOf(tools, 'Novels')!.closest('li')
        const outer = inner?.parentElement?.closest('li')
        tools.expect(outer !== null && outer !== undefined && outer.contains(placeOf(tools, 'Books')!), 'The list item of “Novels” should be in a list inside the list item of “Books”. Screen readers use this to say how deep it is.')
      },
    },
    {
      name: 'Has a button only where there is something inside',
      async run(tools) {
        tools.render(<Categories categories={shop} />)
        await open(tools, 'Music')
        for (const name of ['Gifts', 'Vinyl']) {
          tools.expect(isShown(tools, name), `“${name}” is not on the page.`)
          tools.expect(tools.screen.queryByRole('button', { name: new RegExp(`^${name}`) }) === null, `“${name}” has nothing inside, so it should be plain text. A list of children can also be empty.`)
        }
      },
    },
    {
      name: 'Opens only the category that was clicked',
      async run(tools) {
        tools.render(<Categories categories={shop} />)
        await open(tools, 'Books')
        await open(tools, 'Music')
        tools.expect(isShown(tools, 'Novels') && isShown(tools, 'Vinyl'), 'Two categories can be open at the same time.')
        await open(tools, 'New', 0)
        tools.expect(isShown(tools, 'Poems'), 'A click on “New” in “Books” should show what is inside it.')
        tools.expect(!isShown(tools, 'Jazz'), 'Two categories are called “New”, and both opened. Each one should open for itself.')
      },
    },
    {
      name: 'Counts the products of everything inside',
      async run(tools) {
        tools.render(<Categories categories={shop} />)
        const count = (name: string) => Number(/\((\d+)\)/.exec(placeOf(tools, name)?.textContent ?? '')?.[1])
        tools.expect(count('Gifts') === 10, '“Gifts” has 10 products and nothing inside, so it should say “Gifts (10)”.')
        tools.expect(count('Music') === 24, '“Music” should say 24: none of its own, and 7, 8 and 9 further down.')
        tools.expect(count('Books') === 22, '“Books” should say 22. Add up the products at every depth, not only in the next list.')
      },
    },
    {
      name: 'Closes again, and says whether it is open',
      async run(tools) {
        tools.render(<Categories categories={shop} />)
        const state = () => tools.screen.queryByRole('button', { name: /^Books/ })?.getAttribute('aria-expanded')
        tools.expect(state() === 'false' && !isShown(tools, 'Novels'), 'Every category starts closed, and its button says so with aria-expanded.')
        await open(tools, 'Books')
        tools.expect(state() === 'true', 'After a click, aria-expanded should be “true”.')
        await open(tools, 'Books')
        tools.expect(state() === 'false' && !isShown(tools, 'Novels'), 'A second click should close the category.')
      },
    },
    {
      name: 'Makes what is inside only when it is opened',
      async run(tools) {
        let reads = 0
        const inside: Category = { id: 'inside', products: 1, get name() { reads++; return 'Inside' } }
        tools.render(<Categories categories={[{ id: 'box', name: 'Box', products: 0, children: [inside] }]} />)
        const before = reads
        await open(tools, 'Box')
        tools.expect(isShown(tools, 'Inside'), 'After a click on “Box”, “Inside” should be on the page.')
        tools.expect(before === 0, 'The name of a category inside a closed one was already read. Do not hide the list: leave it out until it is opened.')
      },
    },
  ]
}
