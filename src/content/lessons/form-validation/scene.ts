import type { Scene } from '@/engines/viz/scene-schema'

const form = (from: number, to: number) => ({ sample: 'entry-form.tsx', lines: [from, to] as [number, number] })
const rendering = { status: 'rendering' } as const

export const scene: Scene = {
  nodes: [
    { id: 'form', kind: 'component', label: 'EntryForm', shape: 'frame', at: [1.6, 0], about: 'The marathon’s entry form. It keeps what was typed, which fields were left, and whether Send was pressed.' },
    { id: 'left', kind: 'state', label: 'left', shape: 'ring', at: [0, 1.3], about: 'The fields the runner has left at least once. A field’s message shows only once it is here, or once Send was pressed.' },
    { id: 'rules', kind: 'function', label: 'checkEntry', shape: 'square', at: [1.6, 1.3], about: 'The rules of an entry. The page runs them at every render, and the server runs the same ones.' },
    { id: 'server', kind: 'function', label: 'submitEntry', shape: 'triangle', at: [3.2, 1.3], about: 'The server. It runs the same rules, and the ones only it can check, such as a bib name already taken.' },
    { id: 'field', kind: 'component', label: 'Field', shape: 'circle', at: [1.6, 2.6], about: 'The email field: its label, its control and its message, linked with an id from `useId`.' },
    { id: 'message', kind: 'element', label: 'message', at: [3.2, 2.6], about: 'The text of the error, which the field points to with `aria-describedby`.' },
  ],
  edges: [
    { id: 'check', from: 'form', to: 'rules', kind: 'calls' },
    { id: 'remember', from: 'form', to: 'left', kind: 'returns' },
    { id: 'ask', from: 'form', to: 'server', kind: 'calls' },
    { id: 'show', from: 'form', to: 'field', kind: 'renders' },
    { id: 'describe', from: 'field', to: 'message', kind: 'returns' },
  ],
  steps: [
    {
      id: 'open', title: 'The form opens', caption: '`checkEntry` runs at every render, and the empty email already has an error. Nothing shows: the field has not been left, and nothing was sent.',
      set: { form: rendering, rules: { status: 'active', value: 'email: empty' }, left: { value: '(none)' }, field: { value: 'no message' }, message: { value: '(none)' } },
      flow: ['check', 'show'], code: form(16, 18),
    },
    {
      id: 'typing', title: 'Typing', caption: 'The runner types “ada”. The error is now that it is not an email address yet, and it still does not show: they have not finished.',
      set: { form: rendering, rules: { status: 'active', value: 'email: not an address' }, field: { status: 'active', value: 'ada' } },
      flow: ['check', 'show'], code: form(20, 23),
    },
    {
      id: 'left', title: 'Left', caption: 'They press Tab. `left` now has the email, so the `Field` shows the message, marks the control invalid and points to the message.',
      set: { form: rendering, left: { status: 'active', value: 'email' }, field: { status: 'active', value: 'invalid' }, message: { status: 'active', value: 'shown' } },
      flow: ['remember', 'show', 'describe'], code: form(24, 24),
    },
    {
      id: 'fixed', title: 'Corrected', caption: 'They come back and type “@example.com”. At this render, `checkEntry` finds nothing, and the message goes at once.',
      set: { form: rendering, rules: { status: 'active', value: 'email: fine' }, field: { status: 'active', value: 'ada@example.com' }, message: { value: '(none)' } },
      flow: ['check', 'show'], code: form(17, 17),
    },
    {
      id: 'send', title: 'Send', caption: 'Send, with no bib name. Every message shows, nothing is sent, and the focus moves to the bib name, the first field to fix.',
      set: { form: rendering, rules: { status: 'active', value: 'bib name: empty' }, server: { value: 'not asked' } },
      flow: ['check', 'show'], code: form(26, 30),
    },
    {
      id: 'server', title: 'The server', caption: 'With a bib name, the page finds nothing. `submitEntry` answers that the name is taken: the message shows at its field, and nothing typed is lost.',
      set: { form: rendering, server: { status: 'active', value: 'name taken' }, rules: { value: 'nothing' } },
      flow: ['ask', 'show'], code: form(32, 37),
    },
  ],
}
