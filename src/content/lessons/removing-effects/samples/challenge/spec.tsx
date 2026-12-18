import { Profiler, useState } from 'react'
import type { Check, CheckTools } from '@/content/challenge'
import type * as Parts from './solution/session'

type Plan = Parts.Plan
const fullBody: Plan = { name: 'Full body', exercises: [{ name: 'Squats', sets: 2 }, { name: 'Push-ups', sets: 2 }, { name: 'Plank', sets: 1 }] }
const legs: Plan = { name: 'Legs', exercises: [{ name: 'Lunges', sets: 3 }, { name: 'Calf raises', sets: 2 }] }

const press = ({ user, screen }: Pick<CheckTools, 'user' | 'screen'>, name: string) => user.click(screen.getByRole('button', { name }))
const heading = ({ screen }: Pick<CheckTools, 'screen'>) => screen.queryByRole('heading')?.textContent ?? ''
/** Where the workout stands, as a person reads it: “Squats, set 2 of 2”, or the end. */
const where = (tools: Pick<CheckTools, 'screen' | 'shown'>) => {
  const set = tools.screen.queryByText(/^Set \d+ of \d+/)?.textContent?.match(/^Set \d+ of \d+/)?.[0]
  return set ? `${heading(tools)}, ${set.toLowerCase()}` : tools.screen.queryByText(/^Well done/)?.textContent ?? 'nothing'
}

/** Gives the page a lock for the screen that counts what is held. Each check that renders a session needs one. */
function screenLock() {
  const held = new Set<number>()
  let requests = 0
  Object.defineProperty(navigator, 'wakeLock', {
    configurable: true,
    value: { request: async () => { const id = ++requests; held.add(id); return { release: async () => { held.delete(id) } } } },
  })
  return { held: () => held.size, requests: () => requests, restore: () => Reflect.deleteProperty(navigator, 'wakeLock') }
}

/** Runs a check with a fake lock, and gives the browser its own back afterwards. */
const withLock = (run: (tools: CheckTools, lock: ReturnType<typeof screenLock>) => Promise<void>) => async (tools: CheckTools) => {
  const lock = screenLock()
  try { await run(tools, lock) } finally { lock.restore() }
}

export default function checks({ Session }: typeof Parts): Check[] {
  return [
    {
      name: 'Counts the sets of each exercise',
      run: withLock(async (tools) => {
        tools.render(<Session plan={fullBody} onFinish={() => {}} />)
        tools.expect(where(tools) === 'Squats, set 1 of 2', `The workout should start with “Squats” and “Set 1 of 2”, and it shows ${where(tools)}.`)
        await press(tools, 'Done')
        tools.expect(where(tools) === 'Squats, set 2 of 2', `After one Done, it should say “Set 2 of 2”, and it shows ${where(tools)}.`)
        await press(tools, 'Done')
        tools.expect(where(tools) === 'Push-ups, set 1 of 2', `After the last set of Squats, it should move on to Push-ups, and it shows ${where(tools)}.`)
        for (let i = 0; i < 3; i++) await press(tools, 'Done')
        tools.expect(tools.shown('Well done! Sets done: 5.'), `After all five sets, it should say “Well done! Sets done: 5.”, and it shows ${where(tools)}.`)
      }),
    },
    {
      name: 'One click, one step',
      run: withLock(async (tools) => {
        let steps = 0
        tools.render(<Profiler id="session" onRender={() => { steps++ }}><Session plan={fullBody} onFinish={() => {}} /></Profiler>)
        await press(tools, 'Done')
        for (const [button, what] of [['Done', 'the last set of Squats'], ['Skip', 'Skip'], ['Done', 'the last set of the workout']] as const) {
          await tools.settle()
          steps = 0
          await press(tools, button)
          await tools.settle()
          tools.expect(steps === 1, `The click for ${what} changed the page ${steps} times. An effect took the click further, so the page went through states that do not belong together. Do all of it in the handler.`)
        }
      }),
    },
    {
      name: 'Skip moves on, and counts nothing',
      run: withLock(async (tools) => {
        tools.render(<Session plan={fullBody} onFinish={() => {}} />)
        await press(tools, 'Done')
        await press(tools, 'Skip')
        tools.expect(where(tools) === 'Push-ups, set 1 of 2', `Skip should go to the next exercise, Push-ups, and it shows ${where(tools)}.`)
        await press(tools, 'Skip')
        await press(tools, 'Skip')
        tools.expect(tools.shown('Well done! Sets done: 1.'), `Only one set was done, and Skip was pressed for the rest. The end should say “Well done! Sets done: 1.”, and it shows ${where(tools)}.`)
      }),
    },
    {
      name: 'Tells the page once, at the end',
      run: withLock(async (tools) => {
        const told: number[] = []
        function Page() {
          const [saved, setSaved] = useState<number[]>([])
          // A new function at every render, as pages often have. It stops saving after three times, so that a loop cannot hang the check.
          return <><p>Saved: {saved.length}</p><Session plan={fullBody} onFinish={(sets) => { told.push(sets); if (told.length <= 3) setSaved([...saved, sets]) }} /></>
        }
        tools.render(<Page />)
        for (let i = 0; i < 4; i++) await press(tools, 'Done')
        await tools.settle()
        tools.expect(told.length === 0, `The workout is not over, and the page was told ${told.length} times.`)
        await press(tools, 'Done')
        await tools.settle()
        tools.expect(told.length > 0, 'The workout is over, and the page was not told. Call `onFinish` with the number of sets.')
        tools.expect(told.length === 1, `The page was told ${told.length} times, because it saved the workout and gave a new function. Tell it in the click that ends the workout.`)
        tools.expect(told[0] === 5, `The page should be told 5 sets, and was told ${told[0]}.`)
      }),
    },
    {
      name: 'Another plan starts at its first exercise',
      run: withLock(async (tools) => {
        const seen: string[] = []
        const told: number[] = []
        function Page() {
          const [plan, setPlan] = useState(fullBody)
          return (
            <>
              <button onClick={() => setPlan(legs)}>Legs</button>
              <Profiler id="session" onRender={() => { seen.push(where(tools)) }}><Session plan={plan} onFinish={(sets) => told.push(sets)} /></Profiler>
            </>
          )
        }
        tools.render(<Page />)
        for (let i = 0; i < 4; i++) await press(tools, 'Done')
        await tools.settle()
        seen.length = 0
        await press(tools, 'Legs')
        await tools.settle()
        const wrong = seen.filter((step) => step !== 'Lunges, set 1 of 3')
        tools.expect(wrong.length === 0, `After choosing Legs, the page showed ${seen.join(', then ')}. From the first step on, it should show Lunges, set 1 of 3. An effect that starts again comes too late.`)
        tools.expect(told.length === 0, 'Nobody finished a workout, and the page was told that one was over.')
      }),
    },
    {
      name: 'Keeps the rest time for another plan',
      run: withLock(async (tools) => {
        function Page() {
          const [plan, setPlan] = useState(fullBody)
          return <><button onClick={() => setPlan(legs)}>Legs</button><Session plan={plan} onFinish={() => {}} /></>
        }
        tools.render(<Page />)
        await tools.user.selectOptions(tools.screen.getByRole('combobox', { name: 'Rest' }), '90')
        await press(tools, 'Done')
        await press(tools, 'Legs')
        await tools.settle()
        const rest = tools.screen.queryByRole('combobox', { name: 'Rest' }) as HTMLSelectElement | null
        tools.expect(rest?.value === '90', `The rest time is a choice of the person, not of the plan. It was 90 s, and after choosing Legs it is ${rest?.value ?? 'gone'}.`)
        tools.expect(where(tools) === 'Lunges, set 1 of 3', `With the new plan, the workout should start at Lunges, set 1 of 3, and it shows ${where(tools)}.`)
      }),
    },
    {
      name: 'Keeps the screen on while the workout runs',
      run: withLock(async (tools, lock) => {
        function Page() {
          const [open, setOpen] = useState(true)
          return <><button onClick={() => setOpen(false)}>Close</button>{open && <Session plan={fullBody} onFinish={() => {}} />}</>
        }
        tools.render(<Page />)
        await tools.settle()
        tools.expect(lock.held() === 1, `While the workout runs, the page should hold one lock on the screen, with \`navigator.wakeLock.request('screen')\`. It holds ${lock.held()}.`)
        await press(tools, 'Done')
        await press(tools, 'Done')
        await tools.settle()
        tools.expect(lock.requests() === 1, `Each set asked for the lock again: ${lock.requests()} requests. Ask once while the workout runs.`)
        await press(tools, 'Close')
        await tools.settle()
        tools.expect(lock.held() === 0, 'The workout left the page, and the screen is still kept on. Release the lock when the session goes away.')
      }),
    },
  ]
}
