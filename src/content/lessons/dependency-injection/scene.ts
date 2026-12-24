import type { Scene } from '@/engines/viz/scene-schema'

const page = (from: number, to: number) => ({ sample: 'counter-page.tsx', lines: [from, to] as [number, number] })
const hook = (from: number, to: number) => ({ sample: 'scale-context.ts', lines: [from, to] as [number, number] })

export const scene: Scene = {
  nodes: [
    { id: 'page', kind: 'component', label: 'CounterPage', shape: 'frame', at: [1.4, 0], about: 'Decides which scale the parts below work with. Only this file knows both.' },
    { id: 'counter', kind: 'function', label: 'counterScale', shape: 'circle', at: [0, 0], about: 'The real scale. It is connected once, when its file is loaded.' },
    { id: 'practice', kind: 'function', label: 'practiceScale', shape: 'triangle', at: [2.9, 0], about: 'A scale without a device. For the parts below, it is a scale like the other.' },
    { id: 'context', kind: 'context', label: 'ScaleContext', shape: 'ring', at: [1.4, 1.2], about: 'Hands the scale to every part below that asks for one.' },
    { id: 'till', kind: 'component', label: 'Till', shape: 'square', at: [0.6, 2.4], about: 'Shows the weight and the price. It has never heard of a USB port.' },
    { id: 'screen', kind: 'component', label: 'CustomerScreen', at: [2.2, 2.4], about: 'The small screen for the customer. It needs the same scale.' },
    { id: 'hook', kind: 'function', label: 'useWeight', shape: 'bar', at: [1.4, 3.6], about: 'Takes the scale out of the context, listens to it, and gives back the grams.' },
  ],
  edges: [
    { id: 'page-context', from: 'page', to: 'context', kind: 'context' },
    { id: 'counter-page', from: 'counter', to: 'page', kind: 'props' },
    { id: 'practice-page', from: 'practice', to: 'page', kind: 'props' },
    { id: 'context-till', from: 'context', to: 'till', kind: 'context' },
    { id: 'context-screen', from: 'context', to: 'screen', kind: 'context' },
    { id: 'till-hook', from: 'till', to: 'hook', kind: 'calls' },
    { id: 'screen-hook', from: 'screen', to: 'hook', kind: 'calls' },
  ],
  steps: [
    {
      id: 'hand', title: 'The page hands over', caption: '`CounterPage` puts `counterScale` into `ScaleContext`. Nobody below knows which.',
      set: { page: { status: 'rendering', value: 'selling' }, counter: { status: 'active' }, context: { status: 'active', value: 'counterScale' }, till: { status: 'rendering', value: '0 g' }, screen: { status: 'rendering', value: '0 g' } },
      flow: ['counter-page', 'page-context'], code: page(11, 11), runs: ['CounterPage', 'Till', 'CustomerScreen'],
    },
    {
      id: 'listen', title: 'The parts ask for a scale', caption: '`Till` and `CustomerScreen` both call `useWeight`. It finds the scale in the context, and starts to listen.',
      set: { hook: { status: 'active' }, context: { status: 'active' }, counter: { status: 'active', value: '2 listen' } },
      flow: ['context-till', 'context-screen', 'till-hook', 'screen-hook'], code: hook(7, 11),
    },
    {
      id: 'weigh', title: 'Cheese on the real scale', caption: '`counterScale` tells 250 grams to both. They render, and `CounterPage` does not.',
      set: { counter: { status: 'active' }, till: { status: 'rendering', value: '250 g' }, screen: { status: 'rendering', value: '250 g' } },
      code: hook(11, 12), runs: ['Till', 'CustomerScreen'],
    },
    {
      id: 'swap', title: 'Somebody wants to practise', caption: 'One value changes: the context now holds `practiceScale`. Every part that reads it renders. The weight is still the old one.',
      set: { page: { status: 'rendering', value: 'practice' }, practice: { status: 'active' }, context: { status: 'active', value: 'practiceScale' }, till: { status: 'rendering' }, screen: { status: 'rendering' } },
      flow: ['practice-page', 'page-context', 'context-till', 'context-screen'], code: page(11, 11), runs: ['CounterPage', 'Till', 'CustomerScreen'],
    },
    {
      id: 'move', title: 'Leave one, join the other', caption: 'The effect depends on the scale. So `useWeight` leaves `counterScale` and joins `practiceScale`, which says 0.',
      set: { hook: { status: 'active' }, counter: { value: 'nobody listens' }, practice: { status: 'active', value: '2 listen' }, till: { status: 'rendering', value: '0 g' }, screen: { status: 'rendering', value: '0 g' } },
      flow: ['till-hook', 'screen-hook'], code: hook(11, 11), runs: ['Till', 'CustomerScreen'],
    },
    {
      id: 'practise', title: 'Cheese that is not there', caption: '`practiceScale` says 400 grams, and `Till` works out a price. It is the same `Till`, without one changed line.',
      set: { practice: { status: 'active' }, till: { status: 'rendering', value: '400 g' }, screen: { status: 'rendering', value: '400 g' } },
      code: { sample: 'till.tsx', lines: [5, 15] }, runs: ['Till', 'CustomerScreen'],
    },
  ],
}
