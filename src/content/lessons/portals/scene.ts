import type { Scene } from '@/engines/viz/scene-schema'

const menu = (from: number, to: number) => ({ sample: 'room-menu.tsx', lines: [from, to] as [number, number] })
const screen = (from: number, to: number) => ({ sample: 'housekeeping.tsx', lines: [from, to] as [number, number] })

export const scene: Scene = {
  nodes: [
    { id: 'screen', kind: 'component', label: 'HousekeepingScreen', shape: 'frame', at: [0, 0], about: 'Keeps the rooms, and provides who is on shift. In React’s tree it is above every row.' },
    { id: 'shift', kind: 'context', label: 'ShiftContext', shape: 'ring', at: [1.4, 0.65], about: 'Who is on shift. It travels down React’s tree, whatever the page’s tree looks like.' },
    { id: 'row', kind: 'component', label: 'RoomRow', shape: 'triangle', at: [0, 1.3], about: 'One room. Its `<li>` opens the room on a click.' },
    { id: 'menu', kind: 'component', label: 'RoomMenu', shape: 'square', at: [0, 2.6], about: 'The More button and its menu. In React’s tree, the menu is a child of the row.' },
    { id: 'body', kind: 'element', label: '<body>', shape: 'circle', at: [3.4, 0], about: 'The page’s body. The portal puts the menu’s elements here.' },
    { id: 'section', kind: 'element', label: '<section>', at: [2.7, 1.3], about: 'The panel of today’s rooms. It scrolls, so it cuts off whatever of its own reaches past its edge.' },
    { id: 'li', kind: 'element', label: '<li>', at: [2.7, 2.6], about: 'The row of room 104 on the page. It holds More, and not the menu.' },
    { id: 'ul', kind: 'element', label: '<ul>', at: [4.1, 1.3], about: 'The menu on the page: a child of the body, after everything else.' },
  ],
  edges: [
    { id: 'screen-row', from: 'screen', to: 'row', kind: 'renders' },
    { id: 'row-menu', from: 'row', to: 'menu', kind: 'renders' },
    { id: 'shift-menu', from: 'shift', to: 'menu', kind: 'context' },
    { id: 'body-section', from: 'body', to: 'section', kind: 'renders' },
    { id: 'section-li', from: 'section', to: 'li', kind: 'renders' },
    { id: 'body-ul', from: 'body', to: 'ul', kind: 'renders' },
    { id: 'menu-ul', from: 'menu', to: 'ul', kind: 'renders' },
    { id: 'ul-body', from: 'ul', to: 'body', kind: 'event' },
    { id: 'menu-row', from: 'menu', to: 'row', kind: 'event' },
  ],
  steps: [
    {
      id: 'open', title: 'More opens the menu', caption: '`RoomMenu` runs alone. `createPortal` puts the `<ul>` at the end of the `<body>`, not in the `<section>`.',
      set: { menu: { status: 'rendering', value: 'open' }, ul: { status: 'active', value: 'in the body' } },
      flow: ['menu-ul'], code: menu(30, 38), runs: ['RoomMenu'],
    },
    {
      id: 'whole', title: 'Nothing cuts it off', caption: 'The `<section>` scrolls, and cuts off what is inside it. The `<ul>` is not inside it, so the menu of the last room is whole.',
      set: { section: { status: 'active', value: 'cuts off its own' }, ul: { status: 'active', value: 'whole' } },
      code: menu(32, 32),
    },
    {
      id: 'shift', title: 'The shift reaches it', caption: '`ShiftContext` travels down React’s tree, from the screen to the menu. Where the `<ul>` sits on the page makes no difference.',
      set: { shift: { status: 'active', value: 'Ana' }, menu: { status: 'active', value: 'by Ana' } },
      flow: ['shift-menu'], code: menu(9, 9),
    },
    {
      id: 'page', title: 'A click, as the page sees it', caption: 'Mark clean is clicked. On the page, the click goes up from the `<ul>` to the `<body>`. The `<li>` of the row never hears it.',
      set: { ul: { status: 'active', value: 'clicked' }, body: { status: 'active' }, li: { status: 'skipped' } },
      flow: ['ul-body'], code: menu(34, 34),
    },
    {
      id: 'react', title: 'The same click, as React sees it', caption: 'React passes the click up its own tree: to `RoomMenu`, then to `RoomRow`, whose `onClick` would open the room.',
      set: { menu: { status: 'active' }, row: { status: 'active', value: 'would open' } },
      flow: ['menu-row'], code: screen(10, 10),
    },
    {
      id: 'stop', title: 'Stopped in the menu', caption: '`stopPropagation` on the `<ul>` ends the click at `RoomMenu`. Mark clean runs, and the room stays closed.',
      set: { menu: { status: 'active', value: 'stopped' }, row: { status: 'skipped', value: 'closed' } },
      code: menu(31, 31),
    },
    {
      id: 'outside', title: 'A press outside', caption: 'The document hears every press. More and the menu do not contain this one, so `RoomMenu` closes the menu, and runs alone.',
      set: { menu: { status: 'rendering', value: 'closed' }, ul: { status: 'skipped', value: 'gone' } },
      code: menu(16, 19), runs: ['RoomMenu'],
    },
    {
      id: 'leave', title: 'The row leaves', caption: 'Room 104 is blocked, and leaves the list. React removes `RoomRow` and `RoomMenu`, and with them an open `<ul>` in the `<body>`.',
      set: { row: { status: 'skipped', value: 'gone' }, menu: { status: 'skipped', value: 'gone' }, li: { status: 'skipped', value: 'gone' }, ul: { status: 'skipped', value: 'gone' } },
      code: screen(29, 29),
    },
  ],
}
