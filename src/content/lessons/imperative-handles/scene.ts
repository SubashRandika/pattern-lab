import type { Scene } from '@/engines/viz/scene-schema'

const field = (from: number, to: number) => ({ sample: 'code-field.tsx', lines: [from, to] as [number, number] })
const page = (from: number, to: number) => ({ sample: 'locker-page.tsx', lines: [from, to] as [number, number] })

export const scene: Scene = {
  nodes: [
    { id: 'page', kind: 'component', label: 'LockerPage', shape: 'frame', at: [0, 0], about: 'Knows the lockers, and says whether a code is right. It cannot see the digits.' },
    { id: 'ref', kind: 'state', label: 'field', shape: 'ring', at: [1.6, 0], about: 'The page’s ref. React puts the handle into it, where an element would be.' },
    { id: 'code', kind: 'component', label: 'CodeField', shape: 'square', at: [0, 1.3], about: 'Keeps the digits, and decides what the page may do with it.' },
    { id: 'handle', kind: 'function', label: 'handle', shape: 'circle', at: [1.6, 1.3], about: 'An object with two methods, clear and focus. It is all that the page gets.' },
    { id: 'digits', kind: 'state', label: 'digits', at: [3.1, 1.3], about: 'The four digits. They are state of CodeField.' },
    { id: 'input', kind: 'element', label: '<input>', shape: 'bar', at: [1.6, 2.6], about: 'The four boxes on the page. Only CodeField reaches them.' },
  ],
  edges: [
    { id: 'page-code', from: 'page', to: 'code', kind: 'renders' },
    { id: 'page-ref', from: 'page', to: 'ref', kind: 'calls' },
    { id: 'ref-handle', from: 'ref', to: 'handle', kind: 'calls' },
    { id: 'code-handle', from: 'code', to: 'handle', kind: 'returns' },
    { id: 'handle-digits', from: 'handle', to: 'digits', kind: 'calls' },
    { id: 'handle-input', from: 'handle', to: 'input', kind: 'calls' },
    { id: 'code-input', from: 'code', to: 'input', kind: 'renders' },
    { id: 'code-page', from: 'code', to: 'page', kind: 'event' },
  ],
  steps: [
    {
      id: 'mount', title: 'A handle is made', caption: '`CodeField` makes the `handle`, and React puts it into `field`, where an element would be.',
      set: { page: { status: 'rendering' }, code: { status: 'rendering' }, handle: { status: 'active', value: 'clear, focus' }, digits: { value: '_ _ _ _' }, ref: { status: 'active', value: 'the handle' } },
      flow: ['code-handle'], code: field(14, 25), runs: ['LockerPage', 'CodeField'],
    },
    {
      id: 'type', title: 'Two digits', caption: 'Somebody types 4 and 0. `digits` is in the list of dependencies, so each digit makes a new `handle`.',
      set: { code: { status: 'rendering' }, digits: { status: 'active', value: '4 0 _ _' }, handle: { status: 'active', value: 'new each time' } },
      flow: ['code-handle'], code: field(25, 25), runs: ['CodeField', 'CodeField'],
    },
    {
      id: 'choose', title: 'Call focus', caption: 'The visitor chooses another locker, and the focus moves to that button. The page calls `focus()`.',
      set: { page: { status: 'active', value: 'locker 14' }, ref: { status: 'active' }, handle: { status: 'active', value: 'focus()' } },
      flow: ['page-ref', 'ref-handle'], code: page(11, 14),
    },
    {
      id: 'gap', title: 'The first empty box', caption: 'The `handle` knows the digits so far, and focuses the third box. The page never learns how many there are.',
      set: { handle: { status: 'active', value: 'focus()' }, digits: { status: 'active' }, input: { status: 'active', value: 'third box' } },
      flow: ['handle-input'], code: field(21, 23),
    },
    {
      id: 'wrong', title: 'A wrong code', caption: 'Two more digits, and `CodeField` tells the page the code with `onComplete`. It does not open locker 14.',
      set: { digits: { status: 'active', value: '4 0 7 1' }, code: { status: 'active' }, page: { status: 'active', value: 'wrong code' }, input: { value: 'fourth box' } },
      flow: ['code-page'], code: page(16, 20),
    },
    {
      id: 'clear', title: 'Call clear', caption: '`clear()` sets the digits, which only `CodeField` can do, and focuses the first box. Then both run once.',
      set: { page: { status: 'rendering' }, code: { status: 'rendering' }, handle: { status: 'active', value: 'clear()' }, digits: { status: 'active', value: '_ _ _ _' }, input: { status: 'active', value: 'first box' } },
      flow: ['ref-handle', 'handle-digits', 'handle-input'], code: field(17, 20), runs: ['LockerPage', 'CodeField'],
    },
    {
      id: 'open', title: 'The field leaves', caption: 'The right code opens the locker, and `CodeField` leaves the page. React empties `field`: there is nobody left to call.',
      set: { page: { status: 'rendering', value: 'open' }, code: { status: 'skipped', value: 'gone' }, handle: { status: 'skipped', value: 'gone' }, digits: { status: 'skipped', value: 'gone' }, input: { status: 'skipped', value: 'gone' }, ref: { status: 'active', value: 'null' } },
      code: page(22, 22), runs: ['LockerPage'],
    },
  ],
}
