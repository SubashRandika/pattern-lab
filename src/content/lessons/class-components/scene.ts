import type { Scene } from '@/engines/viz/scene-schema'

const at = (sample: string, from: number, to: number) => ({ sample, lines: [from, to] as [number, number] })

export const scene: Scene = {
  nodes: [
    { id: 'desk', kind: 'component', label: 'SkateDesk', shape: 'frame', at: [1.4, 0], about: 'The page. It holds the size, and hands it down as a prop.' },
    { id: 'count', kind: 'component', label: 'SkateCount', shape: 'square', at: [1.4, 1.1], about: 'The class. React makes one object from it, and keeps that object until the part leaves the page.' },
    { id: 'left', kind: 'state', label: 'left', shape: 'ring', at: [2.9, 1.1], about: 'The state of the object, in this.state.' },
    { id: 'mount', kind: 'function', label: 'didMount', at: [0, 2.1], about: 'componentDidMount. React calls it once, after the part has appeared.' },
    { id: 'update', kind: 'function', label: 'didUpdate', at: [1.4, 2.1], about: 'componentDidUpdate. React calls it after every later render, and hands it the props of before.' },
    { id: 'unmount', kind: 'function', label: 'willUnmount', at: [2.8, 2.1], about: 'componentWillUnmount. React calls it once, before the part goes.' },
    { id: 'watch', kind: 'function', label: 'watch', shape: 'triangle', at: [1.4, 3.1], about: 'The server of the rink. It tells how many pairs of one size are left.' },
  ],
  edges: [
    { id: 'desk-count', from: 'desk', to: 'count', kind: 'props' },
    { id: 'mount-watch', from: 'mount', to: 'watch', kind: 'calls' },
    { id: 'update-watch', from: 'update', to: 'watch', kind: 'calls' },
    { id: 'unmount-watch', from: 'unmount', to: 'watch', kind: 'calls' },
  ],
  steps: [
    {
      id: 'appear', title: 'The part appears', caption: 'React makes an object from the class `SkateCount`, and calls its `render`. `left` is still the 0 of the beginning.',
      set: { desk: { status: 'rendering', value: 'size 38' }, count: { status: 'rendering', value: 'size 38' }, left: { value: '0' } },
      flow: ['desk-count'], code: at('skate-count.tsx', 29, 31), runs: ['SkateDesk', 'SkateCount'],
    },
    {
      id: 'mount', title: 'After it has appeared', caption: 'React calls `componentDidMount`. It calls `watch`, which tells the first number at once.',
      set: { mount: { status: 'active' }, watch: { status: 'active', value: 'size 38' }, count: { status: 'rendering' }, left: { status: 'active', value: '5' } },
      flow: ['mount-watch'], code: at('skate-count.tsx', 15, 17), runs: ['SkateCount'],
    },
    {
      id: 'hire', title: 'Somebody hires a pair', caption: '`watch` tells the new number. React also calls `componentDidUpdate`. The size is the same, so it does nothing.',
      set: { watch: { status: 'active' }, count: { status: 'rendering' }, left: { status: 'active', value: '4' }, update: { status: 'active' } },
      code: at('skate-count.tsx', 20, 20), runs: ['SkateCount'],
    },
    {
      id: 'size', title: 'The size changes', caption: 'The object gets new props, and `left` is still that of size 38. **`componentDidMount` does not run again.**',
      set: { desk: { status: 'rendering', value: 'size 42' }, count: { status: 'rendering', value: 'size 42' }, left: { value: '4' }, mount: { status: 'skipped' } },
      flow: ['desk-count'], code: at('skate-count.tsx', 29, 31), runs: ['SkateDesk', 'SkateCount'],
    },
    {
      id: 'update', title: 'It compares and moves on', caption: '`componentDidUpdate` gets the props of before. The size is another one, so it stops the old watching and starts a new one.',
      set: { update: { status: 'active' }, watch: { status: 'active', value: 'size 42' }, count: { status: 'rendering' }, left: { status: 'active', value: '2' } },
      flow: ['update-watch'], code: at('skate-count.tsx', 19, 23), runs: ['SkateCount'],
    },
    {
      id: 'leave', title: 'The desk closes', caption: 'React calls `componentWillUnmount`, and `watch` has nobody left to tell. Three methods had to share one job.',
      set: { desk: { status: 'rendering', value: 'closed' }, count: { value: 'gone' }, left: { value: 'gone' }, unmount: { status: 'active' }, watch: { status: 'active', value: 'nobody' } },
      flow: ['unmount-watch'], code: at('skate-count.tsx', 25, 27), runs: ['SkateDesk'],
    },
    {
      id: 'effect', title: 'The same job in one place', caption: 'In a function, one effect does all of this. It starts, it stops, and `[size]` takes the place of the comparison.',
      set: { mount: { status: 'active' }, update: { status: 'active' }, unmount: { status: 'active' } },
      code: at('skate-count-function.tsx', 7, 10),
    },
  ],
}
