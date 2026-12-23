import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'portals',
  cast: { frame: ['HousekeepingScreen'], triangle: ['RoomRow'], square: ['RoomMenu'], ring: ['ShiftContext'], circle: ['document.body', '<body>'], bar: ['createPortal'] },

  recap: {
    idea: '`createPortal` puts a component’s elements elsewhere on the page, and leaves the component where it is in React’s tree. Context and React’s events follow React’s tree. What cuts a part off, `contains` and the Tab key follow the page.',
    sample: 'recap.tsx',
    use: ['A menu or notice that a box that scrolls, or a transform, would cut off', 'Places on a page that React does not render'],
    avoid: ['A dialog: `showModal` puts it above everything'],
    remember: [
      'Stop the clicks that React’s ancestors must not get.',
      'A press outside asks every part, the portal too.',
      'Move the focus in when it opens, and back when it closes.',
      'Render a portal only in the browser.',
    ],
  },

  discover: [
    { type: 'prose', text: 'A hotel’s housekeepers plan their day on a tablet. `HousekeepingScreen` lists today’s rooms in a panel that scrolls, and a click on a `RoomRow` opens the room. Each row has a More button, and `RoomMenu` offers Mark clean, Report a fault and Block the room.' },
    { type: 'evolution', steps: [
      { label: '1. In the row', note: 'The menu sits under its button, inside the row. For the last rooms, **it is cut off at the edge of the panel**, because the panel scrolls. `zIndex: 10` changes nothing: `z-index` decides what is in front, not what a box cuts off.', sample: 'menu-1.tsx', marks: [18, 21] },
      { label: '2. In the body', note: '`createPortal` puts the `<ul>` at the end of the `<body>`, and `position: fixed` places it under the button. The menu is whole. Now **Mark clean does nothing**: the check for a press outside asks `box`, which no longer contains the menu, so the menu closes before the click.', sample: 'menu-2.tsx', marks: [11, 13] },
      { label: '3. The check asks the menu', note: 'The check asks the menu as well. And the `<ul>` lost its `stopPropagation`, because on the page the menu is no longer inside the row, and it seemed that a click there could not reach the row. Yet **Mark clean also opens the room**.', sample: 'menu-3.tsx', marks: [24, 24] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**A box cuts off what is inside it.** A menu belongs to its button, and the button sits in a row deep inside the panel.',
      '**A portal moves the elements, not the component.** The menu is at the end of the page, and for React still a child of the row.',
      '**Each question has its own tree.** “Does the row contain it?” and “Does the click reach the row?” get different answers.',
    ] },
    { type: 'prose', text: 'You need to know what follows React’s tree, what follows the page’s, and when you need a portal at all.' },
  ],

  concept: [
    { type: 'prose', text: '`createPortal(children, domNode)` comes from React DOM. It takes what to render and an element of the page to put it in. React renders `children` as children of the component, and React DOM puts their elements into `domNode`, after what is already there.' },
    { type: 'heading', text: 'Two trees' },
    { type: 'table', head: ['What', 'Follows', 'For the menu'], rows: [
      ['Context and state', 'React’s tree', 'It knows who is on shift'],
      ['Events in `onClick` and the other props', 'React’s tree', 'A click in it reaches the row'],
      ['What cuts a part off, and CSS', 'The page’s tree', 'The panel cannot cut it off'],
      ['`contains`, and listeners from `addEventListener`', 'The page’s tree', 'The row does not contain it'],
      ['The Tab key', 'The page’s tree', 'It comes after the whole page'],
      ['The form a submit button sends', 'The page’s tree', 'A button in it sends no form outside it'],
    ] },
    { type: 'prose', text: 'Focus events take React’s tree too. When the focus moves from More into the menu, the row’s `onBlur` runs with the menu’s button as `relatedTarget`, which the row does not contain, and then its `onFocus` runs.' },
    { type: 'heading', text: 'Do you need one?' },
    { type: 'prose', text: 'Two things cut a part off. A box whose `overflow` is not `visible` cuts off what it contains. `position: fixed` escapes it, until an ancestor has a `transform`, which then places and cuts off the fixed part as well. `z-index` helps with neither.' },
    { type: 'prose', text: 'The browser has a place above everything: the top layer. A `<dialog>` opened with `showModal`, and an element with `popover`, go there without a portal, and nothing cuts them off. React 19 writes `popover` and `popoverTarget`. Placing a popover next to its button is still your work.' },
    { type: 'code', sample: 'top-layer.tsx', marks: [7, 8] },
    { type: 'list', items: [
      '**Use a portal** for a menu, tooltip or notice in a shared component, which cannot know what boxes and transforms its users put around it. Most component libraries do.',
      '**Use a portal** to fill a place that React does not render: HTML from a server, or an element that a map made.',
      '**Use the top layer** for a dialog: `showModal` also keeps the page behind out of reach.',
      '**Use neither** to move a part to another place in your own layout. Render it there.',
    ] },
    { type: 'callout', title: 'On the server', text: 'React’s server renderer refuses a portal: “Portals are not currently supported by the server renderer.” Render one only in the browser, after a click or once the page is there.' },
    { type: 'callout', title: 'Pattern or API?', text: '`createPortal` is a **React DOM API**. It decides where elements go, not how components are made.' },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Events** explains how a click goes up from the inside out.',
      '**Keyboard and Focus** opens dialogs with `showModal`, and decides where the focus goes.',
      '**Context Provider** shares a value down React’s tree.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'Out of the frame', sample: 'notice.tsx',
      notes: [
        { lines: [5, 7], text: 'The screen slides in with a `transform`. Everything fixed inside it is then placed, and cut off, by it.' },
        { lines: [11, 11], text: 'No text, no notice.' },
        { lines: [12, 15], text: 'The notice goes to the body, where no ancestor has a transform, and the foot of the window is the foot of the window.' },
      ],
    },
    {
      stage: 'improved', title: 'Clicks in two trees', sample: 'room-menu.tsx',
      notes: [
        { lines: [9, 9], text: 'The menu reads who is on shift. Context comes down React’s tree, wherever the elements go.' },
        { lines: [14, 22], text: 'A press outside closes the menu. On the page, More and the menu are in different places, so the check asks both.' },
        { lines: [27, 27], text: 'More stops its click too. It is inside the row in both trees, and a click on it should not open the room.' },
        { lines: [30, 38], text: 'The `<ul>` goes to the end of the body, placed under the button with `position: fixed`.' },
        { lines: [31, 31], text: 'React passes a click in the menu up to `RoomRow`. Stop it here.' },
      ],
    },
    {
      stage: 'typescript', title: 'A typed check for a press outside', sample: 'use-outside.ts',
      notes: [
        { lines: [4, 4], text: 'One ref for each part, wherever it is on the page: the button, and the menu in the body.' },
        { lines: [8, 9], text: '`event.target` is an `EventTarget`, which has no place on the page. `instanceof Node` makes sure it has, and tells TypeScript.' },
        { lines: [10, 10], text: 'Outside means outside every part.' },
      ],
    },
    {
      stage: 'real-world', title: 'One root, two places', sample: 'website.tsx',
      notes: [
        { lines: [5, 6], text: 'The hotel’s pages are HTML from its content system. React fills two places on them.' },
        { lines: [7, 7], text: 'One state for both places. Two roots would be two apps, each with state and context of its own.' },
        { lines: [11, 15], text: 'Each portal adds its elements to its place, after what the server put there, and React leaves that alone.' },
        { lines: [21, 26], text: 'One root, in an element of its own. It renders nothing there: everything goes through the portals.' },
      ],
    },
  ],

  playground: {
    files: ['housekeeping.tsx', 'room-menu.tsx', 'rooms.ts', 'shift.ts'], entry: 'housekeeping.tsx', component: 'HousekeepingScreen',
    tryThis: [
      'Render the `<ul>` without `createPortal`, and open the menu of room 112. Is it cut off? And with `transform: \'translateX(0)\'` on the `<section>`?',
      'Remove `stopPropagation` from the `<ul>`, and mark a room clean. What does the status say?',
      'Let the press outside ask only `more`. Does Mark clean still work? Where does Tab go from an open menu?',
    ],
  },

  applications: [
    { title: 'Menus and tooltips in a design system', why: 'They cannot know which boxes and transforms their users put around them. Most libraries render them in a portal, and stop their clicks.' },
    { title: 'Notices', why: 'They belong at the edge of the window, whatever screen made them, and whatever that screen sits in.', sample: 'notice.tsx' },
    { title: 'Islands on a page from a server', why: 'One root fills several places of the page, and they share their state and context.', sample: 'website.tsx' },
    { title: 'Content in a map or a chart', why: 'A map library makes the element for a marker’s popup. A portal fills it with React, and with the app’s context.' },
    { title: 'Dialogs', why: 'A `<dialog>` opened with `showModal` goes to the top layer by itself. It needs no portal.' },
  ],

  mistakes: [
    { title: 'A submit button that belongs to no form', kind: 'implementation', wrong: 'mistake-form-wrong.tsx', right: 'mistake-form-right.tsx', why: 'A submit button sends the form that contains it on the page. In the bar at the foot of the screen, Send is inside no form, so it sends nothing, and nothing says why. Give the form an `id`, and the button `form={id}`.' },
    { title: 'A portal on the server', kind: 'implementation', wrong: 'mistake-server-wrong.tsx', right: 'mistake-server-right.tsx', why: 'React’s server renderer refuses a portal: “Portals are not currently supported by the server renderer.” On the server there is no `document` either. Render it once the page is in the browser: `useSyncExternalStore` gives `false` on the server and while hydrating, then `true`.' },
    { title: 'Out of reach of the Tab key', kind: 'accessibility', wrong: 'mistake-tab-wrong.tsx', right: 'mistake-tab-right.tsx', why: 'Tab follows the page. The menu is at the end of the body, so Tab from More goes to the next row, and a keyboard reaches the menu only after the whole page. Move the focus into the menu when it opens, and back to More when it closes.' },
    { title: 'A new place for every note', kind: 'performance', wrong: 'mistake-place-wrong.tsx', right: 'mistake-place-right.tsx', why: 'Each `RoomNote` adds a `<div>` to the body, and nothing removes it. React removes what it put into a portal, never the place itself, so rows that come and go leave empty elements behind. Render into a place that is already there, such as the body.' },
  ],

  assessment: [
    { id: 'bubble', kind: 'predict', objective: 1, prompt: 'The housekeeper clicks Report a fault. What is logged?', sample: 'question-bubble.tsx', options: [
      { text: '`button`, then `row`', correct: true, because: 'React passes the click up its own tree, where the button is inside the row, although on the page it is not.' },
      { text: 'Only `button`', correct: false, because: 'That is what the page’s tree would say. `onClick` props follow React’s tree.' },
      { text: '`row`, then `button`', correct: false, because: 'A click goes from the inside out, so the button comes first.' },
      { text: 'Nothing, because the button is not inside the row', correct: false, because: 'The click reaches the button itself. Only where it goes next depends on the tree.' },
    ] },
    { id: 'contains', kind: 'boolean', objective: 1, prompt: 'For a menu that a row renders through a portal, `row.contains(menuItem)` is true.', answer: false, because: '`contains` asks the page, where the menu is a child of the body.' },
    { id: 'context', kind: 'boolean', objective: 1, prompt: 'A component inside a portal can read the context of the components around the portal.', answer: true, because: 'Context follows React’s tree. Where the elements land on the page makes no difference.' },
    { id: 'outside', kind: 'spot-bug', objective: 1, prompt: 'Mark as read never does anything. Which line closes the notes too early?', sample: 'question-outside.tsx', line: 11, because: 'The check asks the row, which on the page does not contain the notes. A press on Mark as read counts as outside, and the notes close before the click. Ask the notes too.' },
    { id: 'tree', kind: 'identify', objective: 1, prompt: 'Which of these follows the page’s tree, and not React’s?', options: [
      { text: 'Where the Tab key goes next', correct: true, because: 'The browser moves the focus in the order of the page, where a portal’s elements come last.' },
      { text: 'What a component reads from a context', correct: false, because: 'Context follows React’s tree.' },
      { text: 'Which `onClick` props a click reaches', correct: false, because: 'React passes it up its own tree.' },
      { text: 'The state of the component that renders the portal', correct: false, because: 'State belongs to the component, wherever its elements are.' },
    ] },
    { id: 'dialog', kind: 'scenario', objective: 0, prompt: 'A `<dialog>` that asks “Block room 104?” is cut off by the panel. What is the simplest fix?', options: [
      { text: 'Open it with `showModal()`', correct: true, because: 'A modal dialog goes to the browser’s top layer, above everything, and nothing cuts it off. It also keeps the page behind out of reach.' },
      { text: 'Render it into the body with a portal', correct: false, because: 'That works, but `showModal` does it already, and more.' },
      { text: 'Give it a higher `z-index`', correct: false, because: '`z-index` does not get past the edge of the panel.' },
      { text: 'Stop the panel from scrolling', correct: false, because: 'The list of rooms needs it.' },
    ] },
    { id: 'leave', kind: 'single', objective: 0, prompt: 'Room 104 leaves the list while its menu is open in the body. What happens to the menu?', options: [
      { text: 'React removes it with the row', correct: true, because: 'A portal’s elements belong to the component that rendered them. When it goes, they go. The body stays.' },
      { text: 'It stays until the page is loaded again', correct: false, because: 'React keeps track of what it put into the body.' },
      { text: 'It moves to the next row', correct: false, because: 'Nothing moves it. It belongs to room 104.' },
      { text: 'React throws an error', correct: false, because: 'Removing a part that has a portal is ordinary work for React.' },
    ] },
    { id: 'server', kind: 'scenario', objective: 2, prompt: 'A `Notices` component renders a portal into `document.body` from its first render. In Next.js, the page fails on the server. Why?', options: [
      { text: 'The server has no `document`, and React’s server renderer refuses portals', correct: true, because: 'Render the portal only in the browser, after a click or once the page is there.' },
      { text: 'Next.js does not support React DOM', correct: false, because: 'It does. Only the server renderer has no use for a portal.' },
      { text: 'A portal needs a key', correct: false, because: 'The key is optional, and has nothing to do with the server.' },
      { text: 'The body is empty on the server', correct: false, because: 'There is no body at all on the server, and React would refuse the portal anyway.' },
    ] },
  ],

  challenge: {
    title: 'A menu that escapes the panel', kind: 'fix', objective: 1,
    brief: 'The More menu of the housekeeping screen sits inside its row, and the panel cuts off the menus of the last rooms. Mark clean also opens the room. And people who use a keyboard cannot reach the menu at all.',
    instructions: [
      'Put the menu at the end of the `<body>` with `createPortal`, placed under its button with `position: fixed`.',
      'A click in the menu does what it says, and does not open the room.',
      'A press outside More and the menu closes it. A press on an item does not.',
      'When the menu opens, the focus goes to its first item. Escape closes it, and gives the focus back to More.',
      'Opening the menu of another room closes the first.',
      'The menu still says who is on shift.',
    ],
    hints: [
      'Ask of each problem whether it is about the page, such as what cuts the menu off, what contains it and where Tab goes, or about React, such as where a click goes and what context the menu reads.',
      'Keep where the button is in state: `setAt(event.currentTarget.getBoundingClientRect())`. Then render `{at && createPortal(<ul style={{ position: \'fixed\', top: at.bottom, left: at.left }}>…</ul>, document.body)}`.',
      'Give the `<ul>` `onClick={(event) => event.stopPropagation()}`, and let the check for a press outside ask both `more.current` and `menu.current`.',
      'In the effect that runs when the menu opens, focus `menu.current?.querySelector(\'button\')`. In `onKeyDown` on the `<ul>`, close on Escape and call `more.current?.focus()`.',
    ],
    starter: ['challenge/starter/room-menu.tsx', 'challenge/starter/app.tsx'],
    solution: ['challenge/solution/room-menu.tsx'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'Each problem belongs to one tree. The page decides what cuts the menu off, what contains it and where Tab goes. React decides where a click goes and what context the menu reads.' },
      { type: 'code', sample: 'challenge/solution/room-menu.tsx', marks: [24, 49] },
      { type: 'prose', text: 'The check for a press outside listens for `pointerdown`, which comes before the click. A listener for `click` on the document would never hear More: its `stopPropagation` keeps the click from the document, so a second menu could open beside the first.' },
    ],
  },

  references: [
    { title: 'React DOM: createPortal', url: 'https://react.dev/reference/react-dom/createPortal' },
    { title: 'MDN: Top layer', url: 'https://developer.mozilla.org/en-US/docs/Glossary/Top_layer' },
    { title: 'MDN: Popover API', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Popover_API' },
    { title: 'MDN: Containing block', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Containing_block' },
    { title: 'MDN: The button element, its form attribute', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button' },
    { title: 'W3C: Disclosure pattern', url: 'https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/' },
  ],
}
