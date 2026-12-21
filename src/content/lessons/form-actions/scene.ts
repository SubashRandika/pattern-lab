import type { Scene } from '@/engines/viz/scene-schema'

const lines = (sample: string, from: number, to: number) => ({ sample, lines: [from, to] as [number, number] })

export const scene: Scene = {
  nodes: [
    { id: 'form', kind: 'component', label: 'ProposalForm', shape: 'frame', at: [1.6, 0], about: 'The form of the conference. It says what happens when a proposal is sent or saved, and what each field goes back to.' },
    { id: 'send-button', kind: 'component', label: 'SendButton', shape: 'circle', at: [0, 1.3], about: 'The form’s own button. It is inside the form, so `useFormStatus` tells it when the form is busy.' },
    { id: 'fields', kind: 'element', label: 'fields', at: [1.6, 1.3], about: 'The title and the level, as the page shows them. After every action, React puts each field back to its default.' },
    { id: 'draft-button', kind: 'component', label: 'DraftButton', shape: 'bar', at: [3.2, 1.3], about: 'A second submit button. Its `formAction` replaces the action of the form.' },
    { id: 'send', kind: 'function', label: 'send', shape: 'square', at: [0, 2.6], about: 'The action of the form. It sends the proposal, and forgets the draft.' },
    { id: 'draft', kind: 'state', label: 'draft', shape: 'ring', at: [1.6, 2.6], about: 'The last draft the server saved. It is what the title and the abstract go back to.' },
    { id: 'save', kind: 'function', label: 'save', shape: 'triangle', at: [3.2, 2.6], about: 'The action of Save draft. It saves the draft, and keeps the answer in `draft`.' },
  ],
  edges: [
    { id: 'show-send', from: 'form', to: 'send-button', kind: 'renders' },
    { id: 'show-draft', from: 'form', to: 'draft-button', kind: 'renders' },
    { id: 'run-send', from: 'send-button', to: 'send', kind: 'calls' },
    { id: 'run-save', from: 'draft-button', to: 'save', kind: 'calls' },
    { id: 'keep', from: 'save', to: 'draft', kind: 'returns' },
    { id: 'default', from: 'draft', to: 'fields', kind: 'props' },
  ],
  steps: [
    {
      id: 'click', title: 'Submit', caption: 'A click on Submit the proposal. React collects the fields in a `FormData`, with the button’s name and value, and calls `send`.',
      set: { fields: { value: 'Hooks, Advanced' }, draft: { value: '(none)' }, send: { status: 'active', value: 'button: send' }, 'send-button': { value: 'Submit' }, 'draft-button': { value: 'Save draft' } },
      flow: ['run-send'], code: lines('proposal-form.tsx', 32, 32),
    },
    {
      id: 'pending', title: 'The buttons are told', caption: '`useFormStatus` says pending to both buttons. The data says which one was pressed: only `SendButton` changes its text.',
      set: { 'send-button': { status: 'rendering', value: 'Sending…' }, 'draft-button': { status: 'rendering' }, send: { status: 'active', value: 'waiting' } },
      code: lines('buttons.tsx', 10, 15),
    },
    {
      id: 'again', title: 'A second click', caption: 'React would call `send` again at once. The button prevents it while the form is busy, so the proposal is sent once.',
      set: { 'send-button': { status: 'active', value: 'click ignored' }, send: { value: 'still waiting' } },
      code: lines('buttons.tsx', 4, 6),
    },
    {
      id: 'reset', title: 'The reset', caption: '`send` ends, and React puts every field back to its default. The title has none, so it is empty. The level’s default is the level chosen.',
      set: { send: { value: 'done' }, 'send-button': { value: 'Submit' }, fields: { status: 'active', value: '(empty), Advanced' } },
      flow: ['default'], code: lines('proposal-form.tsx', 33, 39),
    },
    {
      id: 'draft', title: 'Save draft', caption: 'The next title, and Save draft. Its `formAction` runs `save` instead of `send`: nothing is sent.',
      set: { fields: { value: 'Effects, Advanced' }, 'draft-button': { status: 'active', value: 'Saving…' }, save: { status: 'active', value: 'waiting' } },
      flow: ['run-save'], code: lines('buttons.tsx', 24, 26),
    },
    {
      id: 'kept', title: 'The draft stays', caption: '`save` puts the answer in `draft`, which is the default of the title now. The same reset brings the text back.',
      set: { save: { value: 'done' }, 'draft-button': { value: 'Save draft' }, draft: { status: 'active', value: 'Effects' }, fields: { status: 'active', value: 'Effects, Advanced' } },
      flow: ['keep', 'default'], code: lines('proposal-form.tsx', 17, 20),
    },
  ],
}
