import type { Scene } from '@/engines/viz/scene-schema'

const code = (from: number, to: number) => ({ sample: 'signup.tsx', lines: [from, to] as [number, number] })
const active = { status: 'active' } as const

export const scene: Scene = {
  nodes: [
    { id: 'signup', kind: 'component', label: 'Signup', shape: 'square', at: [1.2, 0], about: 'The component around the form. It knows what was typed, and in which situation the form is.' },
    { id: 'status', kind: 'state', label: 'status', shape: 'ring', at: [2.9, 0], about: 'One word for the situation: editing, sending or done. The whole form follows from it.' },
    { id: 'input', kind: 'element', label: '<input>', shape: 'triangle', at: [0, 1.4], about: 'The field, inside its label.' },
    { id: 'button', kind: 'element', label: '<button>', shape: 'bar', at: [1.35, 1.5], about: 'Sends the form. So does the Enter key in the field.' },
    { id: 'save', kind: 'function', label: 'save', shape: 'circle', at: [2.9, 1.5], about: 'Sends the name to the server. It takes a while, and it can fail.' },
  ],
  edges: [
    { id: 'shows-input', from: 'signup', to: 'input', kind: 'renders' },
    { id: 'shows-button', from: 'signup', to: 'button', kind: 'renders' },
    { id: 'typing', from: 'input', to: 'signup', kind: 'event' },
    { id: 'submit', from: 'button', to: 'signup', kind: 'event' },
    { id: 'call', from: 'signup', to: 'save', kind: 'calls' },
    { id: 'answer', from: 'save', to: 'status', kind: 'returns' },
    { id: 'read', from: 'status', to: 'signup', kind: 'returns' },
  ],
  steps: [
    {
      id: 'first', title: 'An empty form', caption: '`Signup` shows a field and a button. The `status` is “editing”, and everything on the page follows from that.',
      set: { signup: { status: 'rendering', value: 'name: (empty)' }, status: { status: 'active', value: 'editing' }, input: { value: '(empty)' }, button: { value: 'says Sign up' }, save: { value: 'not called' } }, flow: ['read', 'shows-input', 'shows-button'], code: code(10, 12), runs: ['Signup'],
    },
    {
      id: 'type', title: 'The user types “Ada”', caption: 'The field reports the text, and `Signup` keeps it. The field shows what `Signup` has. They cannot differ.',
      set: { input: { status: 'active', value: 'Ada' }, signup: { status: 'rendering', value: 'name: Ada' } }, flow: ['typing', 'shows-input'], code: code(31, 31), runs: ['Signup'],
    },
    {
      id: 'submit', title: 'The form is sent', caption: 'Enter or the `<button>`, both arrive in `onSubmit`. It stops the browser from loading the page, sets the `status`, and calls `save`. Then it waits.',
      set: { button: active, signup: active, save: { status: 'active', value: 'on its way' } }, flow: ['submit', 'call'], code: code(14, 20),
    },
    {
      id: 'sending', title: 'While it is on its way', caption: 'React shows the new `status`. The button says “Sending…”, so people know that something happens. If they click again, the handler **returns at once**, and nothing is sent twice.',
      set: { signup: { status: 'rendering' }, status: { status: 'active', value: 'sending' }, button: { value: 'says Sending…' } }, flow: ['read', 'shows-button'], code: code(16, 16), runs: ['Signup'],
    },
    {
      id: 'done', title: 'The answer is here', caption: 'It worked, so the `status` is “done”, and `Signup` shows a welcome in place of the form. Had it failed, the status would be “editing” again, **with the name still in the field**.',
      set: { save: { status: 'active', value: 'accepted' }, status: { status: 'active', value: 'done' }, signup: { status: 'rendering', value: 'shows a welcome' }, input: { value: 'gone' }, button: { value: 'gone' } }, flow: ['answer', 'read'], code: code(19, 28), runs: ['Signup'],
    },
  ],
}
