import type { Scene } from '@/engines/viz/scene-schema'

const at = (sample: string, from: number, to: number) => ({ sample, lines: [from, to] as [number, number] })

export const scene: Scene = {
  nodes: [
    { id: 'page', kind: 'component', label: 'Railway', shape: 'frame', at: [1.4, 0], about: 'Puts the parts on the page. It hands nothing from one to the other.' },
    { id: 'sensor', kind: 'component', label: 'Sensor', shape: 'circle', at: [0, 1.2], about: 'Says that a train has passed. It does not know who listens.' },
    { id: 'bus', kind: 'function', label: 'trainPassed', shape: 'square', at: [1.4, 1.2], about: 'Keeps a list of those who listen, and calls them one after the other. It does not keep the trains.' },
    { id: 'hook', kind: 'function', label: 'useListen', shape: 'bar', at: [2.8, 1.2], about: 'Joins the list when a part appears, and leaves it when the part goes.' },
    { id: 'bell', kind: 'component', label: 'Bell', shape: 'triangle', at: [0.7, 2.4], about: 'Rings, loud or quiet. It does not know where the news comes from.' },
    { id: 'log', kind: 'component', label: 'LogBook', at: [2.1, 2.4], about: 'Writes down each train that it hears of.' },
  ],
  edges: [
    { id: 'hook-bus', from: 'hook', to: 'bus', kind: 'calls' },
    { id: 'sensor-bus', from: 'sensor', to: 'bus', kind: 'calls' },
    { id: 'bus-bell', from: 'bus', to: 'bell', kind: 'event' },
    { id: 'bus-log', from: 'bus', to: 'log', kind: 'event' },
  ],
  steps: [
    {
      id: 'join', title: 'Two parts listen', caption: '`Railway` appears. `Bell` and `LogBook` both call `useListen`, and so they join `trainPassed`.',
      set: { page: { status: 'rendering' }, sensor: { status: 'rendering' }, bell: { status: 'rendering', value: 'silent' }, log: { status: 'rendering', value: 'empty' }, hook: { status: 'active' }, bus: { status: 'active', value: '2 listen' } },
      flow: ['hook-bus'], code: at('use-listen.ts', 7, 7), runs: ['Railway', 'Sensor', 'Bell', 'LogBook'],
    },
    {
      id: 'tell', title: 'A train passes', caption: '`Sensor` tells it to `trainPassed`, and is done. It has no idea who listens, or whether anybody does.',
      set: { sensor: { status: 'active' }, bus: { status: 'active' } },
      flow: ['sensor-bus'], code: at('sensor.tsx', 6, 6),
    },
    {
      id: 'react', title: 'Each reacts in its own way', caption: '`trainPassed` calls both, one after the other. Each sets its own state, and React renders both in one go.',
      set: { bus: { status: 'active' }, bell: { status: 'rendering', value: '1 ring' }, log: { status: 'rendering', value: '1 train' } },
      flow: ['bus-bell', 'bus-log'], code: at('create-bus.ts', 14, 16), runs: ['Bell', 'LogBook'],
    },
    {
      id: 'leave', title: 'The log book is put away', caption: '`LogBook` leaves the page. The effect of `useListen` cleans up, so it leaves the list too.',
      set: { page: { status: 'rendering' }, sensor: { status: 'rendering' }, bell: { status: 'rendering' }, log: { value: 'put away' }, hook: { status: 'active' }, bus: { status: 'active', value: '1 listens' } },
      flow: ['hook-bus'], code: at('create-bus.ts', 9, 11), runs: ['Railway', 'Sensor', 'Bell'],
    },
    {
      id: 'without', title: 'The next train', caption: 'The bell rings again. Nobody writes this train down, and nobody has to be told that.',
      set: { sensor: { status: 'active' }, bus: { status: 'active' }, bell: { status: 'rendering', value: '2 rings' } },
      flow: ['sensor-bus', 'bus-bell'], code: at('create-bus.ts', 14, 16), runs: ['Bell'],
    },
    {
      id: 'late', title: 'Too late', caption: 'A new `LogBook` joins, and it is empty. The second train is gone for good: `trainPassed` keeps no news.',
      set: { page: { status: 'rendering' }, sensor: { status: 'rendering' }, bell: { status: 'rendering' }, log: { status: 'rendering', value: 'empty' }, hook: { status: 'active' }, bus: { status: 'active', value: '2 listen' } },
      flow: ['hook-bus'], code: at('log-book.tsx', 6, 10), runs: ['Railway', 'Sensor', 'Bell', 'LogBook'],
    },
  ],
}
