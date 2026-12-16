import { useState, type ComponentType } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, test, vi } from 'vitest'
import { logRuns, takeRuns } from '@/test/run-log'
import { App as Starter } from './samples/challenge/starter/app'
import { project, type Entry } from './samples/files'
import { App as Json } from './samples/json-view'
import { Item as CycleRight, type Category } from './samples/mistake-cycle-right'
import { Item as CycleWrong } from './samples/mistake-cycle-wrong'
import { Item as HiddenRight } from './samples/mistake-hidden-right'
import { Item as HiddenWrong } from './samples/mistake-hidden-wrong'
import { Tree as IndentRight } from './samples/mistake-indent-right'
import { Tree as IndentWrong } from './samples/mistake-indent-wrong'
import { Item as MemoRight } from './samples/mistake-memo-right'
import { Item as MemoWrong } from './samples/mistake-memo-wrong'
import { Menu as MenuRight } from './samples/mistake-menu-right'
import { Menu as MenuWrong } from './samples/mistake-menu-wrong'
import { Tree as NameRight } from './samples/mistake-name-right'
import { Tree as NameWrong } from './samples/mistake-name-wrong'
import { App as Echo } from './samples/question-echo'
import { App as Photos } from './samples/question-files'
import { App as Recap } from './samples/recap'
import { Tree as Tree1 } from './samples/tree-1'
import { Tree as Tree2 } from './samples/tree-2'
import { Tree as Tree3 } from './samples/tree-3'
import { App as Basic } from './samples/tree-basic'
import { App as Generic } from './samples/tree-generic'
import { App as Paths } from './samples/tree-paths'
import { App as Search, search } from './samples/tree-search'

vi.mock('react', async (original) => (await import('@/test/run-log')).logMemo(original))
vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))

const click = (name: string) => userEvent.click(screen.getByRole('button', { name }))
const entries = () => screen.getAllByRole('listitem').map((item) => item.firstChild!.textContent)

describe('the problem', () => {
  test.each([
    ['one level', Tree1, ['src', 'readme.md']],
    ['two levels', Tree2, ['src', 'pages', 'app.tsx', 'readme.md']],
    ['three levels', Tree3, ['src', 'pages', 'blog', 'home.tsx', 'app.tsx', 'readme.md']],
  ])('with code for %s, the rest is missing', (_, Tree, shown) => {
    render(<Tree entries={project} />)
    expect(entries()).toEqual(shown)
    expect(screen.queryByText('post.tsx')).toBeNull()
  })
  test('the challenge starts from a working page', async () => {
    render(<Starter />)
    await click('Clothes (2)')
    expect(screen.getByText('Shoes (3)')).toBeVisible()
    expect(screen.queryByText(/Boots/)).toBeNull()
  })
})

describe('implementations', () => {
  test('a component that renders itself shows every level', () => {
    render(<Basic />)
    expect(entries()).toEqual(['src', 'pages', 'blog', 'post.tsx', 'home.tsx', 'app.tsx', 'readme.md'])
  })
  test('with the open folders at the top, closing a folder forgets nothing', async () => {
    render(<Paths />)
    for (const name of ['src', 'pages', 'src']) await click(name)
    expect(entries()).toEqual(['src', 'readme.md'])
    await click('src')
    expect(entries()).toEqual(['src', 'pages', 'blog', 'home.tsx', 'app.tsx', 'readme.md'])
    await click('Close all')
    expect(entries()).toEqual(['src', 'readme.md'])
    await click('src')
    expect(screen.getByRole('button', { name: 'pages' })).toHaveAttribute('aria-expanded', 'false')
  })
  test('one tree draws any kind of data', () => {
    render(<Generic />)
    expect(entries()).toEqual(['Ada', 'Grace', 'Alan', 'Emma'])
    expect(screen.getByText('Emma').closest('ul')!.closest('li')).toHaveTextContent(/^Alan/)
    expect(screen.getAllByRole('list')).toHaveLength(3)
  })
  test('a search keeps the folders above a match', async () => {
    expect(search(project, 'post')).toEqual([{ name: 'src', children: [{ name: 'pages', children: [{ name: 'blog', children: [{ name: 'post.tsx' }] }] }] }])
    render(<Search />)
    await userEvent.type(screen.getByRole('textbox', { name: 'Find a file' }), 'home')
    expect(entries()).toEqual(['src', 'pages', 'home.tsx'])
    await userEvent.type(screen.getByRole('textbox'), 'x')
    expect(screen.getByText('No file has “homex” in its name.')).toBeVisible()
  })
  test('any JSON value can be shown', () => {
    const { container } = render(<Json />)
    expect(container).toHaveTextContent('name: "Ada"languages: 0: "English"1: "French"address: city: "London"flat: null')
  })
  test('the recap works', async () => {
    render(<Recap />)
    await click('src')
    expect(screen.getByText('app.tsx')).toBeVisible()
  })
})

describe('mistakes', () => {
  /** A category that is inside itself. Reading its children more than `limit` times stops the test. */
  const round = (limit: number): Category => {
    let reads = 0
    const sale: Category = { id: 'sale', name: 'Sale', get children() {
      if (++reads > limit) throw new Error('It goes on')
      return [sale]
    } }
    return sale
  }
  test('data that contains itself never ends, and React does not stop it', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    expect(() => render(<CycleWrong category={round(5000)} />)).toThrow('It goes on')
  })
  test('remembering the way down ends it', () => {
    render(<ul><CycleRight category={round(5000)} /></ul>)
    expect(screen.getAllByRole('listitem')).toHaveLength(2)
    expect(screen.getByText('Sale (see above)')).toBeVisible()
  })
  const photos: Entry[] = ['2025', '2026'].map((name) => ({ name, children: [{ name: 'may', children: [{ name: `${name}.jpg` }] }] }))
  test.each([['name opens both', NameWrong, 2], ['path opens one', NameRight, 1]])('a folder remembered by its %s', async (_, Tree, shown) => {
    render(<Tree entries={photos} />)
    await click('2025')
    await click('2026')
    await userEvent.click(screen.getAllByRole('button', { name: 'may' })[0]!)
    expect(screen.queryAllByText(/\.jpg$/)).toHaveLength(shown)
  })
  test('indenting says nothing about depth, and nesting does', () => {
    const { unmount } = render(<IndentWrong entry={project[0]!} />)
    expect(screen.getByText('post.tsx')).toHaveStyle({ paddingLeft: '60px' })
    expect(screen.queryByRole('list')).toBeNull()
    unmount()
    render(<IndentRight entry={project[0]!} />)
    expect(screen.getAllByRole('list')).toHaveLength(4)
  })
  test.each([['its own name inside memo runs the whole tree', MemoWrong, ['Page', 'Item', 'Item', 'Item']], ['the memoized name runs one of them', MemoRight, ['Page', 'OneItem']]])('%s', async (_, Item, again) => {
    const inside = [{ name: 'b' }, { name: 'c' }]
    function Page() {
      const [entry, setEntry] = useState<Entry>({ name: 'a', children: inside })
      return <><button onClick={() => setEntry({ name: 'A', children: inside })}>Change a</button><ul><Item entry={entry} /></ul></>
    }
    render(<Page />)
    takeRuns()
    await click('Change a')
    expect(takeRuns()).toEqual(again)
    expect(entries()).toEqual(['A', 'b', 'c'])
  })
  test.each<[string, ComponentType<{ entry: Entry }>, boolean]>([['hidden list is made at once', HiddenWrong, true], ['list that is left out waits', HiddenRight, false]])('a %s', async (_, Item, early) => {
    let made = false
    const deep: Entry = { name: 'deep', children: [{ name: 'post.tsx' }] }
    Object.defineProperty(deep, 'children', { get: () => { made = true; return [{ name: 'post.tsx' }] } })
    render(<ul><Item entry={{ name: 'src', children: [deep] }} /></ul>)
    expect(made).toBe(early)
    await click('src')
    expect(screen.getByRole('button', { name: 'deep' })).toBeVisible()
  })
  test('both menus look the same', () => {
    const texts = [MenuWrong, MenuRight].map((Menu) => {
      const { container, unmount } = render(<Menu />)
      const html = container.innerHTML
      unmount()
      return html
    })
    expect(texts[0]).toBe(texts[1])
    expect(texts[0]).toContain('href="/courses"')
  })
})

describe('questions', () => {
  test('the echo counts down and up again', () => {
    render(<Echo />)
    expect(document.body).toHaveTextContent('3 2 1 1 2 3')
  })
  test('the count stops one level down', () => {
    render(<Photos />)
    expect(screen.getByText('photos: 1')).toBeVisible()
  })
})
