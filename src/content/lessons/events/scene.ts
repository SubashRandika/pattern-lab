import type { Scene } from '@/engines/viz/scene-schema'

const code = (from: number, to: number) => ({ sample: 'dialog.tsx', lines: [from, to] as [number, number] })
const rendering = { status: 'rendering' } as const
const active = { status: 'active' } as const

export const scene: Scene = {
  nodes: [
    { id: 'app', kind: 'component', label: 'App', shape: 'frame', at: [1.1, 0], about: 'Your page. It knows whether the photo is open.' },
    { id: 'overlay', kind: 'component', label: 'Overlay', shape: 'square', at: [1.1, 1.1], about: 'The grey area around the dialog. A click on it should close the photo, and a click inside the dialog should not.' },
    { id: 'close', kind: 'function', label: 'close', shape: 'circle', at: [2.6, 0.55], about: 'A function from App that closes the photo. Overlay decides when to call it.' },
    { id: 'dialog', kind: 'component', label: 'Dialog', shape: 'triangle', at: [1.1, 2.2], about: 'Shows the photo’s name and a button. It has no click handler of its own.' },
    { id: 'button', kind: 'element', label: '<button>', shape: 'bar', at: [1.1, 3.35], about: 'The Save button. Its handler changes the state of Dialog.' },
    { id: 'event', kind: 'state', label: 'event', shape: 'ring', at: [2.6, 2.2], about: 'The object that every handler receives. Its target is the element that was clicked, and stays the same all the way up.' },
  ],
  edges: [
    { id: 'app-overlay', from: 'app', to: 'overlay', kind: 'renders' },
    { id: 'overlay-dialog', from: 'overlay', to: 'dialog', kind: 'renders' },
    { id: 'dialog-button', from: 'dialog', to: 'button', kind: 'renders' },
    { id: 'up-dialog', from: 'button', to: 'dialog', kind: 'event' },
    { id: 'up-overlay', from: 'dialog', to: 'overlay', kind: 'event' },
    { id: 'call', from: 'overlay', to: 'close', kind: 'calls' },
    { id: 'to-app', from: 'close', to: 'app', kind: 'event' },
  ],
  steps: [
    {
      id: 'first', title: 'Handlers are handed over', caption: 'React renders the three components. `onClick` gets a **function**, and nobody calls it yet. It waits for a click.',
      set: { app: { status: 'rendering', value: 'open' }, overlay: rendering, dialog: rendering, button: { value: 'says Save' }, event: { value: 'none yet' } }, flow: ['app-overlay', 'overlay-dialog', 'dialog-button'], code: code(24, 28), runs: ['App', 'Overlay', 'Dialog'],
    },
    {
      id: 'click', title: 'The user clicks Save', caption: 'The `event` starts at the element that was clicked. The handler of the `<button>` runs first. It sets state, and React notes that for later.',
      set: { button: active, event: { status: 'active', value: 'target: button' } }, code: code(8, 8),
    },
    {
      id: 'up', title: 'The event travels up', caption: 'From the button, the `event` goes to the element around it, and then to the next one. `Dialog` has no handler, so nothing happens there. This is called **bubbling**.',
      set: { dialog: active, event: active }, flow: ['up-dialog'], code: code(6, 9),
    },
    {
      id: 'overlay-asks', title: 'Overlay hears it too', caption: 'Now the handler of `Overlay` runs. It asks where the click began. The target is the button, not the grey area, so it **does not** call `close`.',
      set: { overlay: active, event: active }, flow: ['up-overlay'], code: code(14, 16),
    },
    {
      id: 'render', title: 'Then React renders', caption: 'The event has reached the top, and all handlers are done. Only now does React run `Dialog` with its new state.',
      set: { dialog: rendering, button: { value: 'says Saved' }, event: { value: 'finished' } }, flow: ['dialog-button'], code: code(3, 11), runs: ['Dialog'],
    },
    {
      id: 'outside', title: 'A click on the grey area', caption: 'This time the `event` starts at `Overlay` itself. The target is the element that has the handler, so it calls `close`.',
      set: { overlay: active, close: { status: 'active', value: 'called' }, event: { status: 'active', value: 'target: overlay' } }, flow: ['call', 'to-app'], code: code(14, 16),
    },
    {
      id: 'closed', title: 'App closes the photo', caption: '`close` has set the state of `App`. React runs `App`, which returns a single button now, and the overlay leaves the page with everything in it.',
      set: { app: { status: 'rendering', value: 'closed' }, close: { value: '' }, overlay: { value: 'gone' }, dialog: { value: 'gone' }, button: { value: 'gone' }, event: { value: 'finished' } }, code: code(24, 28), runs: ['App'],
    },
  ],
}
