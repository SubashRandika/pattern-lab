import { act, useState, type ComponentType } from 'react'
import type { Check, CheckTools } from '@/content/challenge'
import type * as Solution from './solution/departure-search'

type Flight = { id: string; to: string; time: string }
const departures: Flight[] = [
  { id: 'BA117', to: 'London Heathrow', time: '09:40' },
  { id: 'TP431', to: 'Lisbon', time: '11:05' },
  { id: 'SK311', to: 'Oslo', time: '14:55' },
]

/** A server that answers when the check says so, and keeps a record of what it started and what it was told to stop. */
function fakeServer() {
  const record = { started: [] as string[], stopped: [] as string[] }
  const waiting = new Map<string, { resolve: (flights: Flight[]) => void; reject: (error: Error) => void }>()
  const searchFlights = (query: string, { signal }: { signal?: AbortSignal }) =>
    new Promise<Flight[]>((resolve, reject) => {
      if (signal?.aborted) {
        reject(signal.reason)
        return
      }
      record.started.push(query)
      const stop = () => {
        waiting.delete(query)
        record.stopped.push(query)
        reject(signal!.reason)
      }
      signal?.addEventListener('abort', stop, { once: true })
      waiting.set(query, {
        resolve: (flights) => { signal?.removeEventListener('abort', stop); waiting.delete(query); resolve(flights) },
        reject: (error) => { signal?.removeEventListener('abort', stop); waiting.delete(query); reject(error) },
      })
    })
  return {
    record, searchFlights,
    answer: (query: string) => waiting.get(query)?.resolve(departures.filter((f) => f.to.toLowerCase().startsWith(query))),
    fail: (query: string) => waiting.get(query)?.reject(new Error('503 Service Unavailable')),
  }
}

/** The page around the search, with a button that closes it. */
function Page({ Search }: { Search: ComponentType }) {
  const [open, setOpen] = useState(true)
  return (
    <>
      <button onClick={() => setOpen(false)}>Close the search</button>
      {open && <Search />}
    </>
  )
}

const wait = (ms: number) => act(async () => { await new Promise((resolve) => setTimeout(resolve, ms)) })

export default function checks({ createDepartureSearch }: typeof Solution): Check[] {
  async function setUp({ render, screen, user }: Pick<CheckTools, 'render' | 'screen' | 'user'>, giveUpAfter?: number) {
    const server = fakeServer()
    const Search = createDepartureSearch(server.searchFlights, giveUpAfter)
    render(<Page Search={Search} />)
    const type = (text: string) => user.type(screen.getByRole('textbox', { name: 'Destination' }), text)
    const alertShown = () => screen.queryAllByRole('alert').length > 0
    return { server, type, alertShown }
  }

  return [
    {
      name: 'Shows the departures for what was typed',
      async run(tools) {
        const { server, type } = await setUp(tools)
        await type('lis')
        server.answer('lis')
        await tools.settle()
        tools.expect(tools.screen.queryByRole('list', { name: 'Departures' })?.textContent?.includes('Lisbon') === true, 'The server answered the search for “lis”, but the page does not show Lisbon. Give each search a signal of its own.')
      },
    },
    {
      name: 'Stops the search before each new one',
      async run(tools) {
        const { server, type } = await setUp(tools)
        await type('lon')
        const { stopped } = server.record
        server.answer('lon')
        await tools.settle()
        tools.expect(stopped.includes('l') && stopped.includes('lo'), `Typing “lon” started three searches, and stopped ${stopped.length ? `only “${stopped.join('”, “')}”` : 'none'}. Abort each search in the effect’s cleanup, so that the next letter stops it.`)
      },
    },
    {
      name: 'Stops the search when it closes',
      async run(tools) {
        const { server, type } = await setUp(tools)
        await type('lis')
        await tools.user.click(tools.screen.getByRole('button', { name: 'Close the search' }))
        tools.expect(server.record.stopped.includes('lis'), 'The search was closed, but its request still runs. The effect’s cleanup also runs when the component leaves the page: abort there.')
      },
    },
    {
      name: 'Says nothing failed when a search is stopped',
      async run(tools) {
        const { server, type, alertShown } = await setUp(tools)
        await type('lon')
        await tools.settle()
        const shown = alertShown()
        server.answer('lon')
        await tools.settle()
        tools.expect(!shown, 'While typing, the page said that something failed. A stopped search rejects with an AbortError: when your own controller aborted, show nothing.')
      },
    },
    {
      name: 'Says so when the server fails',
      async run(tools) {
        const { server, type, alertShown } = await setUp(tools)
        await type('lis')
        server.fail('lis')
        await tools.settle()
        tools.expect(alertShown(), 'The server failed, and the page says nothing. Show a message in an element with role="alert".')
      },
    },
    {
      name: 'Gives up after a time, and says so',
      async run(tools) {
        const { server, type, alertShown } = await setUp(tools, 150)
        await type('xyz')
        await wait(300)
        tools.expect(server.record.stopped.includes('xyz') && alertShown(), 'The server did not answer in time. Stop the search after giveUpAfter milliseconds, for example with AbortSignal.timeout, and say in role="alert" that the system is slow.')
      },
    },
    {
      name: 'Says that it is searching',
      async run(tools) {
        const { server, type } = await setUp(tools)
        await type('lis')
        const saying = tools.screen.queryAllByRole('status').some((s) => /search/i.test(s.textContent ?? ''))
        server.answer('lis')
        await tools.settle()
        tools.expect(saying, 'While the server works, an element with role="status" should say so, such as “Searching…”.')
      },
    },
  ]
}
