import { act } from 'react'
import type { Check, CheckTools } from '@/content/challenge'
import type * as Parts from './solution/walk-page'

/** Data that the check controls: one promise for each part and walk, which arrives when the check says so. */
function fakeData() {
  const entries = new Map<string, { promise: Promise<unknown>; arrive: () => void }>()
  const values: Record<string, (walk: string) => unknown> = {
    route: (walk) => (walk === 'Snowdon' ? { distance: '14 km', start: 'Llanberis' } : { distance: '17 km', start: 'Glen Nevis' }),
    weather: (walk) => ({ sky: walk === 'Snowdon' ? 'sunny spells' : 'low cloud' }),
    reports: (walk) => [{ id: 1, text: `Clear path up ${walk}` }],
  }
  function entry(part: string, walk: string) {
    const key = `${part}:${walk}`
    if (!entries.has(key)) {
      let arrive!: () => void
      const promise = new Promise((resolve) => { arrive = () => resolve(values[part]!(walk)) })
      entries.set(key, { promise, arrive })
    }
    return entries.get(key)!
  }
  const reader = (part: string) => (walk: string) => entry(part, walk).promise
  return {
    data: { route: reader('route'), weather: reader('weather'), reports: reader('reports') } as Parameters<typeof Parts.createWalkPage>[0],
    arrive: (parts: string[], walk = 'Ben Nevis') => parts.forEach((part) => entry(part, walk).arrive()),
  }
}

const benRoute = 'Route: 17 km from Glen Nevis'
const benWeather = 'Weather: low cloud'
/** A render or click that makes a component wait must happen inside an awaited act. Otherwise React never shows what arrives. */
const inAct = (work: () => void) => act(async () => { work() })
const click = (screen: CheckTools['screen'], name: string) => inAct(() => screen.getByRole('button', { name }).click())
const loading = (screen: CheckTools['screen']) => screen.queryAllByRole('status').some((s) => /loading/i.test(s.textContent ?? ''))

export default function checks({ createWalkPage }: typeof Parts): Check[] {
  const setUp = async (render: CheckTools['render']) => {
    const fake = fakeData()
    const WalkPage = createWalkPage(fake.data)
    await inAct(() => render(<WalkPage />))
    return fake
  }

  return [
    {
      name: 'Shows the title at once',
      async run({ render, screen, settle, expect }) {
        await setUp(render)
        await settle()
        expect(screen.queryByRole('heading', { name: 'Ben Nevis' }) !== null, 'Before any data has arrived, the page should show its title, “Ben Nevis”. Keep the title outside every Suspense boundary.')
      },
    },
    {
      name: 'Says that the walk is loading',
      async run({ render, screen, settle, expect }) {
        await setUp(render)
        await settle()
        expect(loading(screen), 'While the route and the weather load, an element with role="status" should say so, such as “Loading the walk…”.')
      },
    },
    {
      name: 'Shows the route and the weather together',
      async run({ render, shown, settle, expect }) {
        const fake = await setUp(render)
        fake.arrive(['route'])
        await settle()
        expect(!shown(benRoute), 'The route appeared while the weather was still loading. Put Route and Weather in the same boundary, so that they appear together.')
        fake.arrive(['weather', 'reports'])
        await settle()
        expect(shown(benRoute) && shown(benWeather), 'Everything has arrived, but the page does not show both the route and the weather.')
      },
    },
    {
      name: 'Shows the route and the weather without waiting for the reports',
      async run({ render, shown, settle, expect }) {
        const fake = await setUp(render)
        fake.arrive(['route', 'weather'])
        await settle()
        expect(shown(benRoute) && shown(benWeather), 'The route and the weather have arrived, but the page still waits for the reports. Give the reports a Suspense boundary of their own.')
      },
    },
    {
      name: 'Says that the reports are loading, then shows them',
      async run({ render, screen, settle, expect }) {
        const fake = await setUp(render)
        fake.arrive(['route', 'weather'])
        await settle()
        expect(loading(screen) && screen.queryByRole('list', { name: 'Reports' }) === null, 'While the reports load, an element with role="status" should say so, such as “Loading reports…”.')
        fake.arrive(['reports'])
        await settle()
        expect(screen.queryByRole('list', { name: 'Reports' }) !== null && !loading(screen), 'The reports have arrived, but the page does not show them.')
      },
    },
    {
      name: 'Another walk does not show the last walk',
      async run({ render, screen, shown, settle, expect }) {
        const fake = await setUp(render)
        fake.arrive(['route', 'weather', 'reports'])
        await settle()
        await click(screen, 'Snowdon')
        await settle()
        expect(!shown(benRoute), 'After choosing Snowdon, the page still shows the route of Ben Nevis. The choice happens in a transition, so React keeps what is on screen. Give the boundary key={walk}, so that another walk gets a boundary of its own.')
      },
    },
    {
      name: 'A walk seen before appears at once',
      async run({ render, screen, shown, settle, expect }) {
        const fake = await setUp(render)
        fake.arrive(['route', 'weather', 'reports'])
        await settle()
        await click(screen, 'Snowdon')
        fake.arrive(['route', 'weather', 'reports'], 'Snowdon')
        await settle()
        await click(screen, 'Ben Nevis')
        await settle()
        expect(shown(benRoute) && !loading(screen), 'Ben Nevis was loaded before, so it should appear at once, without a loading message. Read the data with use, from the promises that the page is given.')
      },
    },
  ]
}
