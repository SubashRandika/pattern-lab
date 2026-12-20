import { act } from 'react'
import type { Check, CheckTools } from '@/content/challenge'
import type * as Solution from './solution/station-page'

type Station = Solution.Station
type Answer = 'busy' | 'missing' | number

const timing = { firstWait: 40, refreshEvery: 300 }
const failure = (status: number) => Object.assign(new Error(status === 503 ? 'Service Unavailable' : 'Not Found'), { status })

/** A server that gives the answers it is told, one for each request: 503, 404, or a number of bikes. After the last, it repeats it. */
function fakeServer(answers: Answer[]) {
  const calls: number[] = []
  const server = {
    answers,
    calls,
    fetchStation: async (code: string): Promise<Station> => {
      calls.push(performance.now())
      await new Promise((resolve) => setTimeout(resolve, 5))
      const answer = server.answers[Math.min(calls.length, server.answers.length) - 1]!
      if (answer === 'busy') throw failure(503)
      if (answer === 'missing') throw failure(404)
      return { code, name: 'Riverside Docks', bikes: answer, docks: 15 - answer }
    },
  }
  return server
}

/** A render that starts loading must happen inside an awaited act. Otherwise React may never show what arrives. */
const inAct = (work: () => void) => act(async () => { work() })

export default function checks({ createStationPage }: typeof Solution): Check[] {
  async function setUp({ render, settle }: Pick<CheckTools, 'render' | 'settle'>, answers: Answer[], code = '1001') {
    const server = fakeServer(answers)
    const StationPage = createStationPage(server.fetchStation, timing)
    await inAct(() => render(<StationPage code={code} />))
    /** Waits until `ready` is true, for at most a second. */
    async function until(ready: () => boolean) {
      for (const started = performance.now(); !ready() && performance.now() - started < 1000;) await settle()
      return ready()
    }
    async function pause(ms: number) {
      for (const started = performance.now(); performance.now() - started < ms;) await settle()
    }
    return { server, until, pause }
  }

  return [
    {
      name: 'Tries a busy server again, and shows the station',
      async run(tools) {
        const { until } = await setUp(tools, ['busy', 'busy', 5])
        tools.expect(await until(() => tools.shown('5 bikes, 10 free docks')), 'The server was busy twice, then answered. The page should try again by itself after a 503, and show “5 bikes, 10 free docks”.')
      },
    },
    {
      name: 'Waits longer before each retry',
      async run(tools) {
        const { server, until } = await setUp(tools, ['busy', 'busy', 5])
        await until(() => server.calls.length >= 3)
        const [first, second, third] = server.calls
        const gaps = third === undefined ? [] : [second! - first!, third - second!]
        tools.expect(gaps.length === 2 && gaps[0]! >= timing.firstWait * 0.8 && gaps[1]! >= gaps[0]! * 1.3, gaps.length < 2
          ? `The server was asked ${server.calls.length} time(s). After a 503, ask again, a few times.`
          : `The retries came after ${Math.round(gaps[0]!)} and ${Math.round(gaps[1]!)} milliseconds. Wait firstWait before the first retry, and twice as long before each one after it.`)
      },
    },
    {
      name: 'Gives up on a busy server after a few tries, and says that it is busy',
      async run(tools) {
        const { server, until } = await setUp(tools, ['busy'])
        const alerted = await until(() => tools.screen.queryAllByRole('alert').length > 0)
        const message = tools.screen.queryAllByRole('alert').map((a) => a.textContent).join(' ')
        const tryAgain = tools.screen.queryByRole('button', { name: 'Try again' }) !== null
        tools.expect(alerted && server.calls.length <= 5, alerted
          ? `The server was asked ${server.calls.length} times. Give up after a few tries.`
          : 'The server stayed busy, and the page never said so. Give up after a few tries, and let the error reach the boundary.')
        tools.expect(/busy/i.test(message) && tryAgain, `The page says “${message}”. Say that the server is busy and what to do, in role="alert", with a Try again button.`)
      },
    },
    {
      name: 'Try again loads the station again',
      async run(tools) {
        const { server, until } = await setUp(tools, ['busy'])
        await until(() => tools.screen.queryByRole('button', { name: 'Try again' }) !== null)
        server.answers = [...server.calls.map((): Answer => 'busy'), 7]
        const before = server.calls.length
        const button = tools.screen.queryByRole('button', { name: 'Try again' })
        if (button) await inAct(() => button.click())
        const shown = await until(() => tools.shown('7 bikes, 8 free docks'))
        tools.expect(shown, server.calls.length === before
          ? 'Try again did not ask the server: the boundary read the same failed promise. Make a new promise when Try again is pressed.'
          : 'The server answered after Try again, and the page did not show “7 bikes, 8 free docks”.')
      },
    },
    {
      name: 'Says that a station does not exist, without retrying',
      async run(tools) {
        const { server, until, pause } = await setUp(tools, ['missing'], '1003')
        const said = await until(() => tools.shown('There is no station 1003. It may have closed: choose another one.'))
        await pause(100) // time for a retry, if there is one, and less than a refresh
        tools.expect(server.calls.length === 1, `The server said 404, and it was asked ${server.calls.length} times. A station that does not exist will not appear by waiting: do not retry it.`)
        tools.expect(said, 'The server said 404. Show “There is no station 1003. It may have closed: choose another one.”, as an answer and not as an error.')
      },
    },
    {
      name: 'Keeps the last numbers when a refresh fails',
      async run(tools) {
        const { until } = await setUp(tools, [5, 'busy', 'busy', 'busy'])
        const said = await until(() => tools.screen.queryAllByRole('status').some((s) => /could not (be )?update/i.test(s.textContent ?? '')))
        tools.expect(said && tools.shown('5 bikes, 10 free docks'), 'A refresh failed, and the numbers of the last load disappeared, or nothing said so. Keep the last numbers, and say in role="status" that they could not be updated.')
      },
    },
    {
      name: 'Shows the new numbers after a refresh',
      async run(tools) {
        const { until } = await setUp(tools, [5, 4])
        tools.expect(await until(() => tools.shown('4 bikes, 11 free docks')), 'The station had 4 bikes at the next refresh, and the page still shows the old number. Load it again every refreshEvery milliseconds.')
      },
    },
  ]
}
