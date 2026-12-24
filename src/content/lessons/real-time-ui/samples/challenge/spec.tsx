import { act, StrictMode, useState } from 'react'
import type { Check, CheckTools } from '@/content/challenge'
import type * as Solution from './solution/pass-screen'

type Listener = Parameters<Solution.Counter['listen']>[0]
type Dish = Solution.Dish

const dish = (id: number, name: string, change: Partial<Dish> = {}): Dish => ({ id, version: 1, name, table: id + 3, collected: false, ...change })
const soup = dish(1, 'Soup'), pasta = dish(2, 'Pasta'), fish = dish(3, 'Fish')

export default function checks({ PassScreen }: typeof Solution): Check[] {
  /** A screen, and a counter that answers only when the check says so. */
  function setUp(t: CheckTools, strict = false) {
    const listeners = new Set<Listener>(), loads: ((copy: Dish[]) => void)[] = []
    const counter: Solution.Counter = {
      loadDishes: () => new Promise((resolve) => { loads.push(resolve) }),
      listen(listener) { listeners.add(listener); return () => { listeners.delete(listener) } },
    }
    function Page() {
      const [open, setOpen] = useState(true)
      return <>{open && <PassScreen counter={counter} />}<button onClick={() => setOpen(false)}>Leave</button></>
    }
    t.render(strict ? <StrictMode><Page /></StrictMode> : <Page />)
    const all = (run: (listener: Listener) => void) => act(async () => listeners.forEach(run))
    return {
      listeners, loads,
      open: () => all((l) => l.onOpen()), close: () => all((l) => l.onClose()), send: (one: Dish) => all((l) => l.onDish(one)),
      /** Answers every question that is still open. */
      answer: (...copy: Dish[]) => act(async () => loads.splice(0).forEach((resolve) => resolve(copy))),
      shown: () => t.screen.queryAllByRole('listitem').map((item) => item.textContent).sort().join('; '),
      live: () => t.screen.queryByRole('status')?.textContent === 'Live',
      leave: () => t.user.click(t.screen.getByRole('button', { name: 'Leave' })),
    }
  }
  /** A screen that is up to date with soup and pasta. */
  async function started(t: CheckTools) {
    const all = setUp(t)
    await all.open()
    await all.answer(soup, pasta)
    return all
  }
  const both = 'Pasta, table 5; Soup, table 4'

  return [
    {
      name: 'It shows the dishes of the first copy',
      async run(t) {
        const { shown } = await started(t)
        t.expect(shown() === both, `The copy has soup and pasta. The screen shows: ${shown() || 'nothing'}.`)
      },
    },
    {
      name: 'A dish that arrives before the copy stays',
      async run(t) {
        const { open, send, answer, shown } = setUp(t)
        await open()
        await send(fish)
        await answer(soup, pasta)
        t.expect(shown().includes('Fish'), 'Fish was ready while the copy was on its way. The copy has no fish, and the screen lost it.')
      },
    },
    {
      name: 'A message that comes twice counts once',
      async run(t) {
        const { send, shown } = await started(t)
        await send(fish)
        await send(fish)
        t.expect(shown() === `Fish, table 6; ${both}`, `Fish came twice. The screen shows: ${shown()}.`)
      },
    },
    {
      name: 'An older message changes nothing',
      async run(t) {
        const { send, shown } = await started(t)
        await send({ ...soup, version: 3, collected: true })
        t.expect(!shown().includes('Soup'), 'The soup was collected, and is still on the screen.')
        await send({ ...soup, version: 2, table: 9 })
        t.expect(!shown().includes('Soup'), 'An older message about the soup came late, and the soup is back.')
      },
    },
    {
      name: 'After a break, nothing is missing',
      async run(t) {
        const { close, open, answer, shown } = await started(t)
        await close()
        await open()
        await answer(soup, pasta, fish)
        t.expect(shown().includes('Fish'), 'Fish was ready during the break, and is not on the screen.')
      },
    },
    {
      name: 'It says Live only when it has a copy, and a connection',
      async run(t) {
        const { open, close, answer, live } = setUp(t)
        t.expect(!live(), 'It says Live before there is a connection.')
        await open()
        t.expect(!live(), 'It says Live, but the copy has not arrived.')
        await answer(soup)
        t.expect(live(), 'The copy is there, and it does not say Live.')
        await close()
        t.expect(!live(), 'The connection is gone, and it says Live.')
        await open()
        await close()
        await answer(soup)
        t.expect(!live(), 'A copy arrived after the connection was gone, and it says Live.')
      },
    },
    {
      name: 'When it leaves, it stops listening',
      async run(t) {
        const { listeners, leave } = setUp(t, true)
        t.expect(listeners.size === 1, `In Strict Mode, ${listeners.size} listeners are there. One is right.`)
        await leave()
        t.expect(listeners.size === 0, 'The screen is gone, and somebody still listens.')
      },
    },
  ]
}
