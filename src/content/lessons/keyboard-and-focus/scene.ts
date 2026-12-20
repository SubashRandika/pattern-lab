import type { Scene } from '@/engines/viz/scene-schema'

const lines = (sample: string, from: number, to: number) => ({ sample, lines: [from, to] as [number, number] })

export const scene: Scene = {
  nodes: [
    { id: 'board', kind: 'component', label: 'Board', shape: 'frame', at: [1.6, 0], about: 'The team’s kanban board. It knows which cards there are, and where the focus goes when one is added or deleted.' },
    { id: 'toolbar', kind: 'component', label: 'Toolbar', shape: 'square', at: [0, 1.3], about: 'Three tools and one stop of the Tab key. The arrows, Home and End move between the tools.' },
    { id: 'active', kind: 'state', label: 'active', shape: 'ring', at: [0, 2.6], about: 'The tool that has tabIndex 0: the one the Tab key reaches, and the last one the person was on.' },
    { id: 'dialog', kind: 'component', label: 'CardDialog', shape: 'circle', at: [1.6, 1.3], about: 'The browser’s `<dialog>`. Opened with `showModal`, it takes the focus, and the page behind is out of reach until it closes.' },
    { id: 'card', kind: 'component', label: 'Card', shape: 'triangle', at: [3.2, 1.3], about: 'A card. It has `tabIndex={-1}`, so the board can give it the focus while the Tab key passes it by.' },
    { id: 'focus', kind: 'element', label: 'focus', at: [1.6, 2.6], about: 'The element that has the focus: where the next key goes.' },
  ],
  edges: [
    { id: 'tools', from: 'board', to: 'toolbar', kind: 'renders' },
    { id: 'remember', from: 'toolbar', to: 'active', kind: 'returns' },
    { id: 'open', from: 'board', to: 'dialog', kind: 'calls' },
    { id: 'cards', from: 'board', to: 'card', kind: 'renders' },
    { id: 'added', from: 'dialog', to: 'board', kind: 'event' },
  ],
  steps: [
    {
      id: 'tab', title: 'One press of Tab', caption: 'Tab reaches “Add a card”, the one tool with `tabIndex={0}`. The other two have -1: the next Tab leaves the toolbar.',
      set: { toolbar: { status: 'active' }, active: { value: 'Add a card' }, focus: { status: 'active', value: 'Add a card' } },
      flow: ['tools'], code: lines('toolbar.tsx', 25, 25),
    },
    {
      id: 'arrows', title: 'The arrows', caption: 'ArrowRight, twice. `move` gives tabIndex 0 to “Hide Done” and focuses it. Tab out and back now lands there.',
      set: { toolbar: { status: 'active' }, active: { status: 'active', value: 'Hide Done' }, focus: { status: 'active', value: 'Hide Done' } },
      flow: ['remember'], code: lines('toolbar.tsx', 10, 18),
    },
    {
      id: 'open', title: 'The dialog opens', caption: 'Home, then Enter on “Add a card”. `showModal` puts the focus on the Title field, and the board behind is out of reach.',
      set: { dialog: { status: 'active', value: 'open' }, active: { value: 'Add a card' }, focus: { status: 'active', value: 'Title' } },
      flow: ['open'], code: lines('board.tsx', 36, 36),
    },
    {
      id: 'escape', title: 'Escape', caption: 'The browser closes the dialog, and gives the focus back to “Add a card”, which had it before. No code of ours runs.',
      set: { dialog: { status: 'active', value: 'closed' }, focus: { status: 'active', value: 'Add a card' } },
      code: lines('card-dialog.tsx', 19, 19),
    },
    {
      id: 'add', title: 'A card is added', caption: '“Book the venue”, then Add the card. The dialog closes, `flushSync` puts the card on the page, and the card takes the focus.',
      set: { dialog: { value: 'closed' }, board: { status: 'rendering' }, card: { status: 'active', value: 'Book the venue' }, focus: { status: 'active', value: 'Book the venue' } },
      flow: ['added', 'cards'], code: lines('board.tsx', 18, 22),
    },
    {
      id: 'delete', title: 'A card is deleted', caption: 'Delete on “Write the release notes”. The focus moves to the next card first, then the card goes.',
      set: { board: { status: 'rendering' }, card: { status: 'active', value: 'Fix the login page' }, focus: { status: 'active', value: 'Fix the login page' } },
      flow: ['cards'], code: lines('board.tsx', 24, 31),
    },
  ],
}
