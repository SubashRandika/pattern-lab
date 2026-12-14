import { act, fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, test } from 'vitest'
import { App as Starter } from './samples/challenge/starter/app'
import { later, start } from './samples/flat'
import { Post as SetRight } from './samples/mistake-set-right'
import { Post as SetWrong } from './samples/mistake-set-wrong'
import { Labels as TableRight } from './samples/mistake-table-right'
import { Labels as TableWrong } from './samples/mistake-table-wrong'
import { Replies as HiddenRight } from './samples/mistake-hidden-right'
import { Replies as HiddenWrong } from './samples/mistake-hidden-wrong'
import { Thread as OneObjectRight } from './samples/mistake-one-object-right'
import { Thread as OneObjectWrong } from './samples/mistake-one-object-wrong'
import { Chat as OrderRight } from './samples/mistake-order-right'
import { Chat as OrderWrong } from './samples/mistake-order-wrong'
import { Thread as OrphansRight } from './samples/mistake-orphans-right'
import { Thread as OrphansWrong } from './samples/mistake-orphans-wrong'
import { start as nested, update } from './samples/nested'
import { normalize } from './samples/normalize'
import { Inbox } from './samples/question-inbox'
import { ReplyBox as TwoStates } from './samples/question-two-states'
import { Thread as Recap } from './samples/recap'
import { family, replied } from './samples/replies'
import { ReplyBox } from './samples/reply-box'
import { Thread as Thread1 } from './samples/thread-1'
import { Thread as Thread2 } from './samples/thread-2'
import { Thread as Thread3 } from './samples/thread-3'

const click = (name: string | RegExp) => fireEvent.click(screen.getByRole('button', { name }))
const type = (name: string, value: string) => fireEvent.change(screen.getByRole('textbox', { name }), { target: { value } })
const items = () => screen.queryAllByRole('listitem').map((li) => li.textContent)

/** A promise that the test resolves when it wants. */
function deferred<T>() {
  let resolve!: (value: T) => void
  const promise = new Promise<T>((r) => { resolve = r })
  return { promise, resolve }
}

describe('the problem', () => {
  test('1: a like reaches a reply to a reply', () => {
    render(<Thread1 />)
    fireEvent.click(screen.getAllByRole('button', { name: 'Like' })[1]!)
    expect(screen.getByText(/They pass now, likes: 1/)).toBeVisible()
  })
  test('1: and the walk copies every post on the way', () => {
    const next = update(nested, 'p2', (post) => ({ ...post, likes: 1 }))
    expect(next[0]).not.toBe(nested[0])
    expect(next[1]).not.toBe(nested[1])
  })
  test('2: hiding replies works', () => {
    render(<Thread2 />)
    click('Hide replies')
    expect(screen.queryByText(/They pass now/)).toBeNull()
  })
  test('3: new posts open every hidden thread again', () => {
    render(<Thread3 />)
    click('Hide replies')
    click('Load new posts')
    expect(screen.getByText(/They pass now/)).toBeVisible()
    expect(screen.getByText(/Fixed the icons/)).toBeVisible()
  })
})

describe('implementations', () => {
  test('a new reply starts with an empty text', () => {
    render(<ReplyBox names={['Ada', 'Bea']} />)
    expect(screen.getByRole('button', { name: 'Cancel' })).toBeDisabled()
    click('Reply to Ada')
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Hi' } })
    click('Reply to Bea')
    expect(screen.getByRole('textbox', { name: 'Replying to Bea' })).toHaveValue('')
    click('Cancel')
    expect(screen.queryByRole('textbox')).toBeNull()
  })
  test('a reply changes two entries, and keeps the rest', () => {
    const reply = { id: 'p9', text: 'Agreed', likes: 0, replyIds: [] }
    const next = replied(start, 'p2', reply)
    expect(next.p9).toBe(reply)
    expect(next.p2?.replyIds).toEqual(['p9'])
    expect(start.p2?.replyIds).toEqual([])
    expect([next.root, next.p1, next.p3]).toEqual([start.root, start.p1, start.p3])
    expect(next.root).toBe(start.root)
  })
  test('a family is the post and everything below it', () => {
    expect(family(start, 'p1')).toEqual(['p1', 'p2'])
    expect(family(start, 'root')).toEqual(['root', 'p1', 'p2', 'p3'])
  })
  test('the server’s tree becomes the table', () => {
    const sent = { id: 'root', text: 'Ship it on Friday?', likes: 2, replies: [
      { id: 'p1', text: 'Not before the tests pass', likes: 1, replies: [{ id: 'p2', text: 'They pass now', likes: 0, replies: [] }] },
      { id: 'p3', text: 'The icons look blurry', likes: 0, replies: [] },
    ] }
    expect(normalize(sent)).toEqual(start)
  })
  test('the later table adds one post', () => expect(Object.keys(later)).toEqual(['root', 'p1', 'p2', 'p3', 'p4']))
  test('the recap works', () => {
    render(<Recap />)
    click(/Like/)
    expect(screen.getByRole('button', { name: 'Like the reply: 1' })).toBeVisible()
    click('Close the thread')
    expect(screen.getByRole('button', { name: 'Closed' })).toBeVisible()
  })
  test('the challenge starts with a card in two columns', () => {
    render(<Starter />)
    click('Move Write tests to Doing')
    expect(screen.getAllByRole('button', { name: 'Choose Write tests' })).toHaveLength(2)
  })
})

describe('mistakes', () => {
  test.each([['leaves a reply behind', OrphansWrong, 'Replies: 2'], ['deletes the family', OrphansRight, 'Replies: 1']])('deleting %s', (_, Thread, text) => {
    render(<Thread />)
    expect(screen.getByText('Replies: 3')).toBeVisible()
    click('Delete the first reply')
    expect(screen.getByText(text)).toBeVisible()
  })
  test('a set changed in place shows nothing, until something else runs the component', () => {
    render(<SetWrong />)
    click('Close')
    expect(screen.getByRole('button', { name: 'Close' })).toBeVisible()
    click('Like: 0')
    expect(screen.getByRole('button', { name: 'Closed' })).toBeVisible()
  })
  test('a new set shows at once', () => {
    render(<SetRight />)
    click('Close')
    expect(screen.getByRole('button', { name: 'Closed' })).toBeVisible()
  })
  test('the keys of an object sort numbers, whatever the order they came in', () => {
    const messages = { 205: { id: 205, text: 'First' }, 87: { id: 87, text: 'Second' }, 1003: { id: 1003, text: 'Third' } }
    const { unmount } = render(<OrderWrong messages={messages} />)
    expect(items()).toEqual(['Second', 'First', 'Third'])
    unmount()
    render(<OrderRight messages={messages} order={[205, 87, 1003]} />)
    expect(items()).toEqual(['First', 'Second', 'Third'])
  })
  test.each([['one object loses what was typed', OneObjectWrong, ''], ['two states keep it', OneObjectRight, 'Agreed']])('%s', async (_, Thread, kept) => {
    const answer = deferred<typeof later>()
    render(<Thread load={() => answer.promise} />)
    click('Load new posts')
    type('Your reply', 'Agreed')
    await act(async () => answer.resolve(later))
    expect(screen.getByText('5 posts')).toBeVisible()
    expect(screen.getByRole('textbox', { name: 'Your reply' })).toHaveValue(kept)
  })
  test('a table and a list show the same labels', () => {
    render(<><TableWrong /><TableRight /></>)
    expect(screen.getAllByText('Bug, Idea, Question')).toHaveLength(2)
  })
  test('only the better button says what it does', () => {
    const { unmount } = render(<HiddenWrong count={2}>Replies</HiddenWrong>)
    expect(screen.getByRole('button')).not.toHaveAttribute('aria-expanded')
    unmount()
    render(<HiddenRight count={2}>Replies</HiddenRight>)
    click('Hide 2 replies')
    expect(screen.getByRole('button', { name: 'Show 2 replies' })).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByText('Replies')).toBeNull()
  })
})

describe('the questions are right', () => {
  test('a second reply keeps the text of the first', () => {
    render(<TwoStates />)
    click('Reply to Ada')
    type('Your reply', 'Hi Ada')
    click('Reply to Bea')
    expect(screen.getByText('To Bea: Hi Ada')).toBeVisible()
  })
  test('refreshing closes every open mail', async () => {
    const mails = [{ id: 1, subject: 'Invoice' }]
    render(<Inbox load={async () => mails} />)
    await act(async () => click('Refresh'))
    click('Invoice')
    expect(screen.getByText('The text of the mail')).toBeVisible()
    await act(async () => click('Refresh'))
    expect(screen.queryByText('The text of the mail')).toBeNull()
  })
})
