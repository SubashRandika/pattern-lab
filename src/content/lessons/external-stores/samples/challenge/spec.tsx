import { act, useEffect, useState } from 'react'
import type { Check, CheckTools } from '@/content/challenge'
import type * as Solution from './solution/store'

type Lots = Record<number, { title: string; price: number }>
const lots = (): Lots => ({ 1: { title: 'Clock', price: 100 }, 2: { title: 'Globe', price: 100 }, 3: { title: 'Violin', price: 100 } })

export default function checks({ createStore, useStore }: typeof Solution): Check[] {
  function setUp(t: CheckTools) {
    const auction = createStore(lots())
    const runs: number[] = []
    function Price({ id, store = auction }: { id: number; store?: Solution.Store<Lots> }) {
      const price = useStore(store, (state) => state[id]!.price)
      useEffect(() => { runs.push(id) })
      return <p>Lot {id}: {price}</p>
    }
    const bid = (id: number, price: number) => auction.set((state) => ({ ...state, [id]: { ...state[id]!, price } }))
    /** Places a bid, and lets React show it. */
    const bidAndShow = (id: number, price: number) => act(async () => bid(id, price))
    const click = (name: string) => t.user.click(t.screen.getByRole('button', { name }))
    return { auction, runs, Price, bid, bidAndShow, click }
  }

  return [
    {
      name: 'A part shows what it chose, and follows it',
      async run(t) {
        const { Price, bidAndShow } = setUp(t)
        t.render(<Price id={1} />)
        t.expect(t.shown('Lot 1: 100'), 'The part chose the price of lot 1, which is 100, and does not show it.')
        await bidAndShow(1, 110)
        t.expect(t.shown('Lot 1: 110'), 'Somebody bid 110 for lot 1, and the part does not show it.')
      },
    },
    {
      name: 'A change runs only the parts that chose it',
      async run(t) {
        const { Price, runs, bidAndShow } = setUp(t)
        t.render(<><Price id={1} /><Price id={2} /><Price id={3} /></>)
        runs.length = 0
        await bidAndShow(2, 110)
        t.expect(runs.join() === '2', `A bid for lot 2 ran the parts of these lots: ${runs.join(', ') || 'none'}. Let React compare what each part chose, and not the whole state.`)
      },
    },
    {
      name: 'A change before the part has subscribed is not missed',
      async run(t) {
        const { Price, bid } = setUp(t)
        function EarlyBid() {
          useEffect(() => bid(1, 500), [])
          return null
        }
        t.render(<><EarlyBid /><Price id={1} /></>)
        await t.settle()
        t.expect(t.shown('Lot 1: 500'), 'A bid came after the part had rendered, and before its effect had run. The part still shows the old price. useSyncExternalStore looks again when it subscribes.')
      },
    },
    {
      name: 'Another choice shows at once',
      async run(t) {
        const { Price, bid, click } = setUp(t)
        bid(2, 250)
        function Page() {
          const [id, setId] = useState(1)
          return <><button onClick={() => setId(2)}>Lot 2</button><Price id={id} /></>
        }
        t.render(<Page />)
        await click('Lot 2')
        t.expect(t.shown('Lot 2: 250'), 'The part now chooses lot 2, whose price is 250, and does not show it.')
      },
    },
    {
      name: 'Rendering again does not subscribe again',
      async run(t) {
        const { auction, Price, click } = setUp(t)
        let subscriptions = 0
        const counted = { ...auction, subscribe: (onChange: () => void) => { subscriptions++; return auction.subscribe(onChange) } }
        function Page() {
          const [count, setCount] = useState(0)
          return <><button onClick={() => setCount(count + 1)}>Again</button><Price id={1} store={counted} /></>
        }
        t.render(<Page />)
        await click('Again')
        await click('Again')
        t.expect(subscriptions === 1, `The part rendered three times, and subscribed ${subscriptions} times. Give React the same subscribe function every time.`)
      },
    },
    {
      name: 'A part that has left is no longer told',
      async run(t) {
        const { auction, bidAndShow, click } = setUp(t)
        let asked = 0
        function Price() {
          return <p>{useStore(auction, (state) => { asked++; return state[1]!.price })}</p>
        }
        function Page() {
          const [open, setOpen] = useState(true)
          return <><button onClick={() => setOpen(false)}>Close</button>{open && <Price />}</>
        }
        t.render(<Page />)
        await click('Close')
        let told = 0
        const leave = auction.subscribe(() => { told++ })
        leave?.()
        asked = 0
        await bidAndShow(1, 110)
        t.expect(asked === 0 && told === 0, 'The part has left the page, or a listener has asked to stop, and the store still calls it. Return a function from subscribe that takes the listener out.')
      },
    },
    {
      name: 'A change that changes nothing tells nobody',
      run(t) {
        const { auction, bid } = setUp(t)
        let told = 0
        auction.subscribe(() => { told++ })
        auction.set((state) => state)
        t.expect(told === 0, 'set returned the same state, and the store told its listeners all the same.')
        bid(1, 110)
        t.expect(told === 1, `A bid changed the state, and the listener was told ${told} times instead of once.`)
      },
    },
  ]
}
