import { useState } from 'react'
import type { Check, CheckTools } from '@/content/challenge'
import type * as Parts from './solution/live-score'

/** A connection that writes down what happens, and scores goals when the check says so. */
function stadium() {
  const log: string[] = []
  const open = new Map<number, { match: string; onGoal: () => void }>()
  let last = 0
  const connect = (match: string, onGoal: () => void) => {
    const id = ++last
    open.set(id, { match, onGoal })
    log.push(`join ${match}`)
    return () => { if (open.delete(id)) log.push(`leave ${match}`) }
  }
  return { connect, log, isOpen: () => [...open.values()].map((c) => c.match).join(', '), goal: () => { for (const c of [...open.values()]) c.onGoal() } }
}

export default function checks({ LiveScore }: typeof Parts): Check[] {
  const press = ({ user, screen }: Pick<CheckTools, 'user' | 'screen'>, name: string) => user.click(screen.getByRole('button', { name }))

  /** A page that can switch the match, and take the score away. */
  function Page({ connect }: { connect: ReturnType<typeof stadium>['connect'] }) {
    const [match, setMatch] = useState('Final')
    const [open, setOpen] = useState(true)
    return <><button onClick={() => setMatch('Cup')}>Cup</button><button onClick={() => setOpen(false)}>Close</button>{open && <LiveScore match={match} connect={connect} />}</>
  }

  return [
    {
      name: 'Connects once when it appears',
      async run({ render, settle, expect }) {
        const { connect, log } = stadium()
        render(<Page connect={connect} />)
        await settle()
        expect(log.join() === 'join Final', `When the score appears, it should connect to the match once. What happened: ${log.join(', ') || 'nothing'}.`)
      },
    },
    {
      name: 'Counts every goal',
      async run({ render, settle, shown, expect }) {
        const { connect, goal } = stadium()
        render(<Page connect={connect} />)
        await settle()
        goal()
        goal()
        await settle()
        goal()
        await settle()
        expect(shown('Watching Final. Goals seen: 3'), 'There were three goals, two of them right after each other. The page should say “Goals seen: 3”.')
      },
    },
    {
      name: 'A goal does not start a new connection',
      async run({ render, settle, expect }) {
        const { connect, log, goal } = stadium()
        render(<Page connect={connect} />)
        await settle()
        goal()
        await settle()
        expect(log.length === 1, `A goal changes the number and not the connection. What happened: ${log.join(', ')}.`)
      },
    },
    {
      name: 'Changes to another match',
      async run({ render, settle, expect, ...tools }) {
        const { connect, log, isOpen } = stadium()
        render(<Page connect={connect} />)
        await settle()
        await press(tools, 'Cup')
        await settle()
        expect(isOpen() === 'Cup', `Only the connection to the new match should be open. Open now: ${isOpen() || 'none'}.`)
        expect(log.join() === 'join Final,leave Final,join Cup', `It should leave the old match, and then join the new one. What happened: ${log.join(', ')}.`)
      },
    },
    {
      name: 'Pause ends the connection, and Go on starts it again',
      async run({ render, settle, expect, ...tools }) {
        const { connect, isOpen } = stadium()
        render(<Page connect={connect} />)
        await settle()
        await press(tools, 'Pause')
        await settle()
        expect(isOpen() === '', 'After Pause, no connection should be open. Ignoring the goals is not enough.')
        await press(tools, 'Go on')
        await settle()
        expect(isOpen() === 'Final', `After Go on, one connection to the final should be open. Open now: ${isOpen() || 'none'}.`)
      },
    },
    {
      name: 'A new match during a pause does not connect',
      async run({ render, settle, expect, ...tools }) {
        const { connect, isOpen } = stadium()
        render(<Page connect={connect} />)
        await settle()
        await press(tools, 'Pause')
        await press(tools, 'Cup')
        await settle()
        expect(isOpen() === '', `It is paused, so it should stay without a connection. Open now: ${isOpen()}.`)
        await press(tools, 'Go on')
        await settle()
        expect(isOpen() === 'Cup', `After Go on, it should connect to the match that is shown now. Open now: ${isOpen() || 'none'}.`)
      },
    },
    {
      name: 'Leaves nothing open when it goes away',
      async run({ render, settle, expect, ...tools }) {
        const { connect, isOpen, log } = stadium()
        render(<Page connect={connect} />)
        await settle()
        await press(tools, 'Close')
        await settle()
        expect(log.length > 0 && isOpen() === '', 'The score is no longer on the page, but a connection is still open.')
      },
    },
  ]
}
