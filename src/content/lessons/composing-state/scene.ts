import type { Scene } from '@/engines/viz/scene-schema'

const stop = (from: number, to: number) => ({ sample: 'stop.ts', lines: [from, to] as [number, number] })

export const scene: Scene = {
  nodes: [
    { id: 'header', kind: 'component', label: 'Header', shape: 'bar', at: [0, 0], about: 'Shows the timer, and its Stop button. It reads the timer’s store.' },
    { id: 'stop', kind: 'function', label: 'stopTimer', shape: 'square', at: [1.5, 0], about: 'One event that changes two homes: the timer and the server’s copy of the week. It decides the order.' },
    { id: 'server', kind: 'function', label: 'the server', at: [3, 0], about: 'Owns the hours of the week. The page has only a copy.' },
    { id: 'timer', kind: 'state', label: 'timer', shape: 'ring', at: [0.6, 1.35], about: 'A store: the header and the week read it, and it goes on when the week page closes.' },
    { id: 'week', kind: 'state', label: 'the week’s copy', at: [3, 1.35], about: 'The server’s copy of the week, behind the hooks of its feature. It is read again when a page that shows it opens.' },
    { id: 'note', kind: 'component', label: 'NoteField', at: [0, 2.7], about: 'Keeps the note being typed in its own state. Nobody else needs it.' },
    { id: 'list', kind: 'component', label: 'WeekList', shape: 'circle', at: [1.5, 2.7], about: 'Reads the week’s copy, the timer, and the ticked entries of its page.' },
    { id: 'total', kind: 'component', label: 'Total', shape: 'triangle', at: [3, 2.7], about: 'Works the total out from the week’s copy and the timer. It keeps no total of its own.' },
  ],
  edges: [
    { id: 'click', from: 'header', to: 'stop', kind: 'event' },
    { id: 'mark', from: 'stop', to: 'timer', kind: 'calls' },
    { id: 'save', from: 'stop', to: 'server', kind: 'calls' },
    { id: 'read', from: 'server', to: 'week', kind: 'returns' },
    { id: 'tell-header', from: 'timer', to: 'header', kind: 'event' },
    { id: 'tell-list', from: 'timer', to: 'list', kind: 'event' },
    { id: 'tell-total', from: 'timer', to: 'total', kind: 'event' },
    { id: 'week-list', from: 'week', to: 'list', kind: 'event' },
    { id: 'week-total', from: 'week', to: 'total', kind: 'event' },
  ],
  steps: [
    {
      id: 'type', title: 'A note is typed', caption: 'The note lives in `NoteField`, so a letter runs `NoteField` and nothing else.',
      set: { note: { status: 'rendering' }, timer: { value: '25' }, week: { value: '135' }, total: { value: '160' } },
      runs: ['NoteField'],
    },
    {
      id: 'stop', title: 'Stop is pressed', caption: '`stopTimer` marks the `timer` as saving. Its readers run, and the `Total` still counts its 25 minutes: 160.',
      set: { header: { status: 'rendering', value: 'Saving…' }, stop: { status: 'active' }, timer: { status: 'active', value: '25, saving' }, list: { status: 'rendering' }, total: { status: 'rendering', value: '160' } },
      flow: ['click', 'mark', 'tell-header', 'tell-list', 'tell-total'], code: stop(6, 9), runs: ['Header', 'WeekList', 'Total'],
    },
    {
      id: 'save', title: 'The server saves', caption: 'The hours go to the server. Nothing on the page changes, and nothing runs.',
      set: { stop: { status: 'active' }, server: { status: 'active', value: '+25' } },
      flow: ['save'], code: stop(10, 10),
    },
    {
      id: 'move', title: 'Both homes in one moment', caption: 'The week is read again, and the `timer` cleared in the same task. React renders both in one go.',
      set: { stop: { status: 'active' }, header: { status: 'rendering', value: '' }, timer: { status: 'active', value: 'none' }, week: { status: 'active', value: '160' }, list: { status: 'rendering' }, total: { status: 'rendering', value: '160' } },
      flow: ['read', 'tell-header', 'tell-list', 'tell-total', 'week-list', 'week-total'], code: stop(11, 13), runs: ['Header', 'WeekList', 'Total'],
    },
    {
      id: 'gap', title: 'The other order', caption: 'If `stopTimer` cleared the `timer` first, the 25 minutes would be in neither home while the server saves, and the `Total` would say 135.',
      set: { timer: { value: 'none' }, week: { value: '135' }, total: { status: 'active', value: '135' }, header: { value: '' } },
      flow: ['tell-total'], code: { sample: 'mistake-order-wrong.ts', lines: [8, 10] },
    },
  ],
}
