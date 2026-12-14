import type { Check, CheckTools } from '@/content/challenge'
import type * as Parts from './solution/inbox'

const data = [
  { id: 1001, from: 'Ada', subject: 'Lunch on Friday?', body: 'The usual place, at one.', read: false },
  { id: 1002, from: 'Grace', subject: 'Slides for Monday', body: 'My notes are attached.', read: false },
  { id: 1003, from: 'Alan', subject: 'Chess club', body: 'Same time next week?', read: true },
  { id: 1004, from: 'Edsger', subject: 'Review', body: 'Two small comments.', read: false },
]

/**
 * Messages that count how often a row shows them: a row reads `from`, and the reading pane does not.
 * A copy, such as `{ ...message, read: true }`, no longer counts, so the checks only ask about the rows they did not expect to run.
 */
function countedMessages() {
  const reads = new Map<number, number>()
  const messages: Parts.Message[] = data.map(({ from, ...rest }) => ({
    ...rest,
    get from() { reads.set(rest.id, (reads.get(rest.id) ?? 0) + 1); return from },
  }))
  const snapshot = () => new Map(reads)
  /** Who wrote the messages whose rows ran since `before`, leaving out `expected`. */
  const others = (before: Map<number, number>, ...expected: string[]) =>
    data.filter((m) => !expected.includes(m.from) && reads.get(m.id) !== before.get(m.id)).map((m) => m.from)
  return { messages, snapshot, others }
}

type Screen = CheckTools['screen']
const row = (screen: Screen, from: string) => screen.getByRole('button', { name: new RegExp(`^${from}:`) })
const isCurrent = (screen: Screen, from: string) => row(screen, from).closest('li')?.getAttribute('aria-current') === 'true'
const archive = (screen: Screen, from: string) => {
  const message = data.find((m) => m.from === from)!
  return screen.getByRole('button', { name: `Archive: ${from}, ${message.subject}` })
}
const listed = (screen: Screen) => screen.queryAllByRole('button', { name: /^(?!Archive:)\w+:/ }).map((button) => button.textContent?.split(':')[0])
const and = (names: string[]) => names.join(' and ')

export default function checks({ Inbox }: typeof Parts): Check[] {
  const setUp = (render: CheckTools['render']) => {
    const counted = countedMessages()
    render(<Inbox initial={counted.messages} />)
    return counted
  }

  return [
    {
      name: 'Opens the message you choose',
      async run({ render, screen, user, expect }) {
        setUp(render)
        await user.click(row(screen, 'Grace'))
        const heading = screen.queryByRole('heading', { name: 'Slides for Monday' })
        expect(!!heading && isCurrent(screen, 'Grace'), 'Clicking Grace’s message should show “Slides for Monday” in the reading pane, and give her row aria-current="true".')
      },
    },
    {
      name: 'Archive removes a message',
      async run({ render, screen, user, expect }) {
        setUp(render)
        await user.click(archive(screen, 'Alan'))
        expect(!listed(screen).includes('Alan'), '“Archive” should remove Alan’s message from the list.')
      },
    },
    {
      name: 'Selecting a message runs only the rows that change',
      async run({ render, screen, user, expect }) {
        const counted = setUp(render)
        const before = counted.snapshot()
        await user.click(row(screen, 'Ada'))
        await user.click(row(screen, 'Alan'))
        const others = counted.others(before, 'Ada', 'Alan')
        expect(isCurrent(screen, 'Alan'), 'Clicking Alan’s message should select it.')
        expect(others.length === 0, `Selecting Ada and then Alan also ran the rows of ${and(others)}. Only the rows that were selected, or stopped being selected, need to run.`)
      },
    },
    {
      name: 'Typing a reply runs no row',
      async run({ render, screen, user, expect }) {
        const counted = setUp(render)
        await user.click(row(screen, 'Grace'))
        const before = counted.snapshot()
        await user.type(screen.getByRole('textbox', { name: 'Reply' }), 'Thanks')
        const others = counted.others(before)
        expect(others.length === 0, `Typing a reply ran the rows of ${and(others)}, although no message changed.`)
      },
    },
    {
      name: 'Archiving runs no other row',
      async run({ render, screen, user, expect }) {
        const counted = setUp(render)
        const before = counted.snapshot()
        await user.click(archive(screen, 'Ada'))
        const others = counted.others(before, 'Ada')
        expect(others.length === 0, `Archiving Ada’s message ran the rows of ${and(others)}, although their messages did not change.`)
      },
    },
    {
      name: 'The buttons act on the latest messages',
      async run({ render, screen, user, expect }) {
        setUp(render)
        await user.click(archive(screen, 'Ada'))
        await user.click(archive(screen, 'Alan'))
        await user.click(row(screen, 'Grace'))
        const left = listed(screen)
        expect(left.join() === 'Grace,Edsger', `After archiving Ada and Alan and opening Grace, the list should hold Grace and Edsger. It holds ${and(left as string[])}. Does a function still see the messages of an earlier render?`)
      },
    },
    {
      name: '“Mark all as read” marks every message',
      async run({ render, screen, user, expect }) {
        setUp(render)
        await user.click(screen.getByRole('button', { name: 'Mark all as read' }))
        const unread = screen.queryAllByText('(new)').length
        expect(unread === 0, `After “Mark all as read”, ${unread} message(s) still say “(new)”. Is a row skipped although its message changed?`)
      },
    },
  ]
}
