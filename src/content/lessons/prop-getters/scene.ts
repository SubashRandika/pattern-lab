import type { Scene } from '@/engines/viz/scene-schema'

const page = (from: number, to: number) => ({ sample: 'crop-button.tsx', lines: [from, to] as [number, number] })
const hook = (from: number, to: number) => ({ sample: 'use-tooltip.ts', lines: [from, to] as [number, number] })

export const scene: Scene = {
  nodes: [
    { id: 'page', kind: 'component', label: 'CropButton', shape: 'frame', at: [1, 0], about: 'The page’s button. It gives the getter its own onFocus, which shows help below, and its own description, the shortcut.' },
    { id: 'hook', kind: 'function', label: 'useTooltip', shape: 'square', at: [1, 1], about: 'Keeps whether the tooltip is open, and hands out two getters. It knows nothing about the page’s help.' },
    { id: 'trigger', kind: 'function', label: 'getTriggerProps', shape: 'circle', at: [0, 2], about: 'Takes the page’s props, and returns one set for the button: both handlers, and both descriptions.' },
    { id: 'tooltip', kind: 'function', label: 'getTooltipProps', shape: 'triangle', at: [2, 2], about: 'Returns the props of the tooltip: its id, its role, and whether it is hidden.' },
    { id: 'call', kind: 'function', label: 'callAll', shape: 'bar', at: [0, 3], about: 'Runs the page’s handler first, then the hook’s, unless the page called preventDefault.' },
    { id: 'open', kind: 'state', label: 'open', shape: 'ring', at: [2, 3], about: 'Whether the tooltip is shown. It belongs to CropButton, which calls the hook.' },
  ],
  edges: [
    { id: 'uses', from: 'page', to: 'hook', kind: 'calls' },
    { id: 'asks', from: 'page', to: 'trigger', kind: 'calls' },
    { id: 'asks-tip', from: 'page', to: 'tooltip', kind: 'calls' },
    { id: 'merges', from: 'trigger', to: 'call', kind: 'calls' },
    { id: 'sets', from: 'call', to: 'open', kind: 'event' },
    { id: 'shows', from: 'open', to: 'tooltip', kind: 'returns' },
  ],
  steps: [
    {
      id: 'first', title: 'The page asks for props', caption: '`CropButton` calls `getTriggerProps` with its own `onFocus` and description. One set comes back, with both descriptions joined.',
      set: { page: { status: 'rendering', value: 'no help yet' }, hook: { status: 'active' }, trigger: { status: 'active', value: 'crop-key + tooltip' }, tooltip: { status: 'active', value: 'hidden' }, open: { value: 'false' } },
      flow: ['uses', 'asks', 'asks-tip'], code: page(11, 12), runs: ['CropButton'],
    },
    {
      id: 'hover', title: 'The mouse comes', caption: 'The page gave no `onMouseEnter`, so `callAll` runs only the hook’s. `open` becomes true, and `CropButton` runs.',
      set: { page: { status: 'rendering' }, call: { status: 'active', value: 'hook only' }, open: { status: 'active', value: 'true' }, tooltip: { status: 'active', value: 'shown' } },
      flow: ['merges', 'sets', 'shows'], code: hook(28, 28), runs: ['CropButton'],
    },
    {
      id: 'leave', title: 'The mouse goes', caption: 'The same for `onMouseLeave`: the hook hides the tooltip, and `CropButton` runs again.',
      set: { page: { status: 'rendering' }, call: { status: 'active', value: 'hook only' }, open: { status: 'active', value: 'false' }, tooltip: { status: 'active', value: 'hidden' } },
      flow: ['merges', 'sets', 'shows'], code: hook(29, 29), runs: ['CropButton'],
    },
    {
      id: 'focus', title: 'Tab to Crop', caption: '`callAll` runs the page’s `onFocus`, which shows the help, and then the hook’s. Two states change, in one pass.',
      set: { page: { status: 'rendering', value: 'help shown' }, call: { status: 'active', value: 'page, then hook' }, open: { status: 'active', value: 'true' }, tooltip: { status: 'active', value: 'shown' } },
      flow: ['merges', 'sets', 'shows'], code: hook(8, 11), runs: ['CropButton'],
    },
    {
      id: 'escape', title: 'Escape', caption: 'The page has no `onKeyDown`, so only the hook’s runs. It hides the tooltip. The help belongs to the page, and stays.',
      set: { page: { status: 'rendering' }, call: { status: 'active', value: 'hook only' }, open: { status: 'active', value: 'false' }, tooltip: { status: 'active', value: 'hidden' } },
      flow: ['merges', 'sets', 'shows'], code: hook(32, 32), runs: ['CropButton'],
    },
  ],
}
