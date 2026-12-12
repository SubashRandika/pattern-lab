import type { Check, CheckTools } from '@/content/challenge'
import type * as Parts from './solution/stopwatch'

type Tools = Pick<CheckTools, 'user' | 'settle'>

/** Takes over the browser's intervals while `run` is busy, so that no check has to wait for real seconds. */
async function withClock(run: (second: (count?: number) => Promise<void>) => Promise<void>, { settle }: Tools) {
  const { setInterval, clearInterval } = window
  const clocks = new Map<number, () => void>()
  let last = 0
  Object.assign(window, {
    setInterval: (tick: () => void) => { clocks.set(++last, tick); return last },
    clearInterval: (id: number) => { clocks.delete(id) },
  })
  try {
    await run(async (count = 1) => {
      for (let i = 0; i < count; i++) {
        for (const tick of [...clocks.values()]) tick()
        await settle()
      }
    })
  } finally { Object.assign(window, { setInterval, clearInterval }) }
}

export default function checks({ Stopwatch }: typeof Parts): Check[] {
  const press = ({ user, screen }: Pick<CheckTools, 'user' | 'screen'>, name: string, which = 0) => user.click(screen.getAllByRole('button', { name })[which]!)
  const times = (screen: CheckTools['screen']) => screen.getAllByText(/^\d+ s$/).map((p) => p.textContent).join(' and ')

  return [
    {
      name: 'Counts the seconds after Start',
      run: ({ render, screen, expect, ...tools }) => withClock(async (second) => {
        render(<Stopwatch />)
        await press({ screen, ...tools }, 'Start')
        await second(3)
        expect(times(screen) === '3 s', `Three seconds after Start, it should say “3 s”. It says “${times(screen)}”.`)
      }, tools),
    },
    {
      name: 'Stops when somebody clicks Stop',
      run: ({ render, screen, expect, ...tools }) => withClock(async (second) => {
        render(<Stopwatch />)
        await press({ screen, ...tools }, 'Start')
        await second(2)
        await press({ screen, ...tools }, 'Stop')
        await second(3)
        expect(times(screen) === '2 s', `It was stopped after two seconds, but it says “${times(screen)}”. After a render, does the component still know which timer to stop?`)
      }, tools),
    },
    {
      name: 'Goes on from where it stopped',
      run: ({ render, screen, expect, ...tools }) => withClock(async (second) => {
        render(<Stopwatch />)
        await press({ screen, ...tools }, 'Start')
        await second(2)
        await press({ screen, ...tools }, 'Stop')
        await second(2)
        await press({ screen, ...tools }, 'Start')
        await second(1)
        expect(times(screen) === '3 s', `It ran for two seconds, and later for one more. It should say “3 s”, and says “${times(screen)}”.`)
      }, tools),
    },
    {
      name: 'Counts once, also after two clicks on Start',
      run: ({ render, screen, expect, ...tools }) => withClock(async (second) => {
        render(<Stopwatch />)
        await press({ screen, ...tools }, 'Start')
        await press({ screen, ...tools }, 'Start')
        await second(2)
        expect(times(screen) === '2 s', `After two clicks on Start and two seconds, it says “${times(screen)}”. Two timers are running.`)
      }, tools),
    },
    {
      name: 'Reset goes back to zero, and a running clock runs on',
      run: ({ render, screen, expect, ...tools }) => withClock(async (second) => {
        render(<Stopwatch />)
        await press({ screen, ...tools }, 'Start')
        await second(4)
        await press({ screen, ...tools }, 'Reset')
        expect(times(screen) === '0 s', 'After a click on Reset, it should say “0 s”.')
        await second(1)
        expect(times(screen) === '1 s', `One second after Reset, it should say “1 s”. It says “${times(screen)}”.`)
      }, tools),
    },
    {
      name: 'After Stop, the cursor is in the field of this stopwatch',
      run: ({ render, screen, expect, ...tools }) => withClock(async () => {
        render(<><Stopwatch /><Stopwatch /></>)
        await press({ screen, ...tools }, 'Start', 1)
        await press({ screen, ...tools }, 'Stop', 1)
        expect(document.activeElement === screen.getAllByRole('textbox')[1], 'There are two stopwatches. After Stop in the second one, the focus should be in its own field.')
      }, tools),
    },
    {
      name: 'Two stopwatches run on their own',
      run: ({ render, screen, expect, ...tools }) => withClock(async (second) => {
        render(<><Stopwatch /><Stopwatch /></>)
        await press({ screen, ...tools }, 'Start', 0)
        await press({ screen, ...tools }, 'Start', 1)
        await second(1)
        await press({ screen, ...tools }, 'Stop', 0)
        await second(2)
        expect(times(screen) === '1 s and 3 s', `The first one was stopped after one second, and the second one ran for three. They say ${times(screen)}.`)
      }, tools),
    },
  ]
}
