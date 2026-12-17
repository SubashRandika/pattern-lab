import type { ComponentType } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, test, vi } from 'vitest'
import { blueRooms, type Block } from './samples/block'
import { App as Starter } from './samples/challenge/starter/app'
import { notices } from './samples/factory'
import { Feed } from './samples/feed'
import { App as Basic } from './samples/kinds-basic'
import { Page as LazyPage } from './samples/kinds-lazy'
import { ChildrensPage, Page as OpenPage, Preview as OpenPreview } from './samples/kinds-open'
import { App as Typed } from './samples/kinds-typed'
import { Page as AnyTagRight } from './samples/mistake-any-tag-right'
import { Page as AnyTagWrong } from './samples/mistake-any-tag-wrong'
import { Part as EveryKeyRight } from './samples/mistake-every-key-right'
import { Part as EveryKeyWrong } from './samples/mistake-every-key-wrong'
import { Contact as FixedRight } from './samples/mistake-fixed-right'
import { Contact as FixedWrong } from './samples/mistake-fixed-wrong'
import { Page as HeadingRight } from './samples/mistake-heading-right'
import { Page as HeadingWrong } from './samples/mistake-heading-wrong'
import { Block as LookRight, saved as savedRight } from './samples/mistake-look-right'
import { Block as LookWrong } from './samples/mistake-look-wrong'
import { Page } from './samples/page'
import { Page as Page1 } from './samples/page-1'
import { Page as Page2, Preview } from './samples/page-2'
import { Page as Page3 } from './samples/page-3'
import { Search } from './samples/question-factory'
import { Part as WithIn } from './samples/question-in'
import { Page as WithVideo } from './samples/question-unknown'
import { App as Recap } from './samples/recap'

const none = () => {}
const harbour = { id: '1', kind: 'text', text: 'The harbour' }
const strange = (kind: string) => ({ id: '2', kind, text: 'Find the lion' })

// React also writes every error to the console.
beforeEach(() => { vi.spyOn(console, 'error').mockImplementation(none) })

describe('the problem', () => {
  test('the preview shows the audio, and the page leaves it out without a word', () => {
    const audio = blueRooms[2]!
    const { unmount } = render(<Preview block={audio} />)
    expect(screen.getByText(/Ida Holm speaks/)).toBeVisible()
    unmount()
    for (const Old of [Page1, Page2]) {
      const { container, unmount: leave } = render(<Old blocks={blueRooms} />)
      expect(container.children).toHaveLength(2)
      expect(screen.queryByText(/speaks/)).toBeNull()
      leave()
    }
    expect(console.error).not.toHaveBeenCalled()
  })
  test('one unknown block takes the whole page down', () => {
    expect(() => render(<Page3 blocks={[harbour, strange('game')]} />)).toThrow('Element type is invalid')
    expect(screen.queryByText('The harbour')).toBeNull()
  })
  test('the challenge starts from a page without its weather', () => {
    render(<Starter />)
    expect(screen.getByText('412')).toBeVisible()
    expect(screen.queryByText('Weather at the harbour')).toBeNull()
  })
})

describe('implementations', () => {
  test.each([['a simple list', Basic], ['a typed list', Typed]])('%s shows every kind', (_, App) => {
    const { container } = render(<App />)
    expect([...container.children].map((part) => part.textContent)).toEqual(['Three rooms, painted in 1904.', '“I was tired of grey.” Ida Holm', '▶ Ida Holm speaks, 4 minutes'])
  })
  test('a typed list has to have every kind, with the right props', () => {
    type Kinds = { [K in Block['kind']]: ComponentType<Extract<Block, { kind: K }>> }
    // @ts-expect-error There is no component for “audio”.
    const forgets: Kinds = { text: () => null, quote: () => null }
    // @ts-expect-error A text has no “by”.
    const mixes: Kinds = { text: ({ by }) => by, quote: () => null, audio: () => null }
    expect([forgets, mixes]).toHaveLength(2)
  })
  test.each(['game', 'toString', 'constructor', 'valueOf', '__proto__'])('a block called “%s” gets the fallback, and the page goes on', (kind) => {
    render(<Page blocks={[strange(kind), harbour]} />)
    expect(screen.getByText(`(This page cannot show a “${kind}” yet.)`)).toBeVisible()
    expect(screen.getByText('The harbour')).toBeVisible()
  })
  test('a page can bring kinds, and say what is missing', () => {
    const blocks = [harbour, strange('game')]
    const { unmount } = render(<ChildrensPage blocks={blocks} />)
    expect(screen.getByRole('button', { name: 'Play: Find the lion' })).toBeVisible()
    expect(screen.getByText('The harbour')).toBeVisible()
    unmount()
    const { container, unmount: leave } = render(<OpenPage blocks={blocks} />)
    expect(container).toHaveTextContent(/^The harbour$/)
    leave()
    render(<OpenPreview blocks={blocks} />)
    expect(screen.getByRole('alert')).toHaveTextContent('there is no “game”')
  })
  test('a kind that loads later leaves the others on the page', async () => {
    render(<LazyPage blocks={[harbour, strange('plan')]} />)
    expect(screen.getByText('The harbour')).toBeVisible()
    expect(screen.getByText('Loading…')).toBeVisible()
    expect(await screen.findByRole('figure', { name: 'Floor plan' })).toHaveTextContent('Find the lion')
  })
  test('a factory makes one component for each kind', () => {
    render(<><notices.closed>Until Friday.</notices.closed><notices.event>A new room.</notices.event></>)
    expect(screen.getByRole('alert', { name: 'Closed today' })).toHaveTextContent('Until Friday.')
    expect(screen.getByRole('note', { name: 'New this week' })).toHaveTextContent('A new room.')
  })
  test('the feed and the recap work', () => {
    render(<><Feed events={[{ id: '1', kind: 'review', by: 'Ada', stars: 5 }, { id: '2', kind: 'sold', tickets: 12 }]} /><Recap /></>)
    expect(screen.getAllByRole('listitem').map((item) => item.textContent)).toEqual(['Ada gave 5 stars', '12 tickets sold'])
    expect(screen.getByText('(No “game” here.)')).toBeVisible()
  })
})

describe('mistakes', () => {
  test('a name that every object has stops one page, and not the other', () => {
    expect(() => render(<EveryKeyWrong {...strange('constructor')} />)).toThrow('Objects are not valid as a React child')
    render(<EveryKeyWrong {...strange('game')} />)
    expect(screen.getByText('(No “game” here.)')).toBeVisible()
    render(<EveryKeyRight {...strange('constructor')} />)
    expect(screen.getByText('(No “constructor” here.)')).toBeVisible()
  })
  test('saved props bring their own HTML, and known fields do not', () => {
    const html = '<img src="x" onerror="steal()">'
    const bad = JSON.parse(JSON.stringify([{ id: '1', tag: 'div', props: { dangerouslySetInnerHTML: { __html: html } } }, { id: '2', tag: 'iframe', props: { title: 'Other site' } }]))
    const { container, unmount } = render(<AnyTagWrong blocks={bad} />)
    expect(container.querySelector('img')).toHaveAttribute('onerror', 'steal()')
    expect(screen.getByTitle('Other site').tagName).toBe('IFRAME')
    unmount()
    render(<AnyTagRight blocks={[{ id: '1', kind: 'text', text: html }, { id: '2', kind: 'iframe', text: '' }]} />)
    expect(screen.getByText(html).tagName).toBe('P')
    expect(document.querySelector('img, iframe')).toBeNull()
  })
  test('both quotes look the same today', () => {
    render(<><LookWrong /><LookRight /></>)
    const [wrong, right] = screen.getAllByText('I was tired of grey.')
    expect(wrong!.className).toBe(right!.className)
    expect(JSON.stringify(savedRight)).not.toMatch(/blue|mt-/i)
  })
  test('the page owns the first heading', () => {
    const blocks = [{ id: '1', kind: 'title' as const, text: 'Ida Holm' }, { id: '2', kind: 'title' as const, text: 'Her house' }]
    const { unmount } = render(<HeadingWrong blocks={blocks} />)
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(2)
    unmount()
    render(<HeadingRight name="The Blue Rooms" blocks={blocks} />)
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(2)
  })
  test('both contact pages are the same', () => {
    const [wrong, right] = [FixedWrong, FixedRight].map((Contact) => render(<Contact />).container.innerHTML)
    expect(wrong).toBe(right)
  })
})

describe('questions', () => {
  test('a video that nobody knows leaves nothing on the page', () => {
    expect(() => render(<WithVideo />)).toThrow('Element type is invalid')
    expect(document.body).toHaveTextContent(/^$/)
  })
  test('“in” lets an inherited name through', () => {
    expect(() => render(<WithIn {...strange('valueOf')} />)).toThrow()
    const { container } = render(<WithIn {...strange('game')} />)
    expect(container).toBeEmptyDOMElement()
  })
  test('a field from a factory called while rendering loses the focus after one letter', async () => {
    render(<Search />)
    await userEvent.click(screen.getByRole('textbox'))
    await userEvent.keyboard('ida')
    expect(screen.getByRole('textbox')).toHaveValue('i')
    expect(document.body).toHaveFocus()
  })
})
