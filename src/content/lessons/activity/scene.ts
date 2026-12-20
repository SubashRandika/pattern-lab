import type { Scene } from '@/engines/viz/scene-schema'

const conversation = (from: number, to: number) => ({ sample: 'conversation.tsx', lines: [from, to] as [number, number] })
const desk = (from: number, to: number) => ({ sample: 'basic.tsx', lines: [from, to] as [number, number] })
const rendering = { status: 'rendering' } as const
const active = { status: 'active' } as const

export const scene: Scene = {
  nodes: [
    { id: 'desk', kind: 'component', label: 'SupportDesk', shape: 'frame', at: [1.6, 0], about: 'The support desk. It shows one conversation at a time, and keeps the others in hidden `Activity` boundaries.' },
    { id: 'activity', kind: 'component', label: 'Activity', shape: 'square', at: [1.6, 1.3], about: 'Amara’s boundary. Its `mode` is visible while her tab is open, and hidden while another is.' },
    { id: 'dom', kind: 'element', label: 'section', at: [3.2, 1.3], about: 'The DOM of Amara’s conversation. Hidden, it stays in the page with `display: none`, so the text in the field stays too.' },
    { id: 'conversation', kind: 'component', label: 'Conversation', shape: 'circle', at: [1.6, 2.6], about: 'Amara’s conversation: the messages, who is typing, and the reply.' },
    { id: 'draft', kind: 'state', label: 'draft', shape: 'ring', at: [0, 2.6], about: 'The reply being written. State, kept while the conversation is hidden.' },
    { id: 'connect', kind: 'function', label: 'connect', shape: 'triangle', at: [3.2, 2.6], about: 'The live connection, opened by an effect and closed by its cleanup. It tells the page when the customer is typing.' },
  ],
  edges: [
    { id: 'wrap', from: 'desk', to: 'activity', kind: 'renders' },
    { id: 'show', from: 'activity', to: 'conversation', kind: 'renders' },
    { id: 'place', from: 'activity', to: 'dom', kind: 'returns' },
    { id: 'keep', from: 'conversation', to: 'draft', kind: 'returns' },
    { id: 'open', from: 'conversation', to: 'connect', kind: 'calls' },
  ],
  steps: [
    {
      id: 'shown', title: 'Shown', caption: 'Amara’s tab is open. Her conversation rendered, then its effect ran: `connect` keeps a live connection open.',
      set: { activity: { status: 'active', value: 'visible' }, dom: { value: 'shown' }, draft: { value: '(empty)' }, connect: { status: 'active', value: 'open' } },
      flow: ['show', 'open'], code: conversation(8, 9),
    },
    {
      id: 'type', title: 'A reply', caption: 'The agent starts a reply. The `draft` changes, and React renders `Conversation` again. The connection stays open.',
      set: { conversation: rendering, draft: { status: 'active', value: 'Sorry, I…' } },
      flow: ['keep'], code: conversation(21, 21), runs: ['Conversation'],
    },
    {
      id: 'hide', title: 'Hidden', caption: 'The agent opens Jonas. React renders the desk and Jonas first. Amara’s effect is cleaned up, so the connection closes, and her `section` gets `display: none`.',
      set: { desk: rendering, activity: { status: 'active', value: 'hidden' }, dom: { status: 'active', value: 'display: none' }, connect: { status: 'active', value: 'closed' } },
      flow: ['wrap', 'place'], code: desk(13, 13), runs: ['SupportDesk', 'Tabs', 'Conversation'],
    },
    {
      id: 'later', title: 'Out of sight', caption: 'With nothing visible left to do, React renders the hidden conversations again, Amara’s too, and runs none of their effects.',
      set: { conversation: rendering, connect: { value: 'closed' } },
      flow: ['show'], runs: ['Conversation', 'Conversation'],
    },
    {
      id: 'kept', title: 'Kept', caption: 'While hidden, Amara’s conversation keeps its state and its DOM: the `draft` and the text in the field are still there.',
      set: { draft: active, dom: active },
      flow: ['keep', 'place'],
    },
    {
      id: 'again', title: 'Shown again', caption: 'The agent opens Amara again. React shows her `section`, and runs the effect again: `connect` opens a new connection. The reply is as she left it.',
      set: { activity: { status: 'active', value: 'visible' }, dom: { status: 'active', value: 'shown' }, connect: { status: 'active', value: 'open again' }, draft: { value: 'Sorry, I…' } },
      flow: ['show', 'open', 'place'], code: conversation(8, 14),
    },
  ],
}
