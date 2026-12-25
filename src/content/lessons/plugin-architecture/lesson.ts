import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'plugin-architecture',
  cast: { frame: ['Panel'], square: ['Place'], circle: ['AirTile'], triangle: ['SoilTile'], bar: ['PluginBox'], ring: ['plugins'] },

  recap: {
    idea: 'The app has places and a list. Others put parts on the list, and the app draws each of them in a box of its own.',
    sample: 'recap.tsx',
    use: ['People outside your team add parts', 'Parts come and go without a new release of the app'],
    avoid: ['All parts are your own. Write JSX, or a list in the code', 'You do not know who wrote the part. Use a frame with a `sandbox`'],
    remember: [
      'Make a new list at each change, or React sees nothing.',
      'One boundary for each plugin, with its name in the message.',
      'Render a part as `<Tile />`. Never call it.',
      'Give little. What you give once, you have to give for years.',
    ],
  },

  discover: [
    { type: 'prose', text: 'A greenhouse has a control panel. It opens the roof, and shows what the sensors measure. Fourteen makers sell such sensors, and each wants a tile of its own on your panel.' },
    { type: 'evolution', steps: [
      { label: '1. A switch', note: 'One `case` for each maker. It works, but every maker has to ask **you**. A new sensor waits for your next release, and until then its value is not shown. There is no error either.', sample: 'panel-switch.tsx', marks: [7, 17] },
      { label: '2. An open list', note: 'The panel has a list, and each maker adds a tile from a file of its own. Nobody has to wait for you any more. This is the right idea.', sample: 'panel-list.tsx', marks: [6, 16] },
      { label: '3. The file of a maker', note: 'Somebody pulls the plug of the soil sensor. There is no value, `toFixed` throws, and no boundary catches it. **React takes the whole panel away, with the button for the roof.** It is 38 °C, and nobody can let air in.', sample: 'soil-tile.tsx', marks: [3, 6] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**The mistake is not in your code.** You did not write it, you did not review it, and you cannot repair it.',
      '**Tiles come late.** Their files load after the panel is drawn. An ordinary list changes, and React does not notice.',
      '**You can no longer change your mind.** Fourteen makers use what the panel gives them. Rename a field, and all their tiles stop.',
    ] },
    { type: 'prose', text: 'The list let the makers in. What does the panel need, so that it stays yours?' },
  ],

  concept: [
    { type: 'prose', text: 'In a **plugin architecture**, an app has places that others can fill, without a change to the app. What they add is a **plugin**. The app does not know its plugins. It knows only what every plugin looks like.' },
    { type: 'heading', text: 'The two sides' },
    { type: 'prose', text: 'A maker writes an object. It has an id, a name, and a part for one or more places:' },
    { type: 'code', sample: 'makers.tsx', marks: [3, 11] },
    { type: 'prose', text: 'The panel says where parts may stand, and what they get there. It names no maker:' },
    { type: 'code', sample: 'panel.tsx', marks: [12, 16] },
    { type: 'heading', text: 'The four pieces' },
    { type: 'list', items: [
      '**The contract.** A type that says what a plugin is, which places there are, and what a part gets in each.',
      '**The registry.** A list outside React, with a function to add a plugin and one to take it away. React follows it.',
      '**The places.** `Place` stands in the app, and draws the parts that belong there.',
      '**The box.** An error boundary around **each** part. When one fails, only that one is gone.',
    ] },
    { type: 'heading', text: 'A contract is a promise' },
    { type: 'prose', text: 'You can change your own code in one afternoon. You cannot change the code of fourteen makers. So begin with little, and add when somebody needs it.' },
    { type: 'table', head: ['You change', 'Old plugins'], rows: [
      ['A place gives one value more', 'Go on working'],
      ['There is one more place', 'Go on working. No plugin has to fill it'],
      ['A value gets another name', 'Break'],
      ['A value can be missing now', 'Break when it is missing'],
    ] },
    { type: 'prose', text: 'To rename a value, give both names for a while. Take the old one away when nobody uses it.' },
    { type: 'heading', text: 'What the box does not catch' },
    { type: 'list', items: [
      '**An error in a click.** A boundary sees what happens while React renders, and in effects. The tile stays, and its button does nothing.',
      '**A part that is slow.** It runs in the same page. While it calculates, the button for the roof has to wait.',
      '**A part that is curious.** See below.',
    ] },
    { type: 'callout', title: 'A plugin has all the rights of your page', text: 'A boundary catches errors. It is not a wall. The code of a plugin can read what the page has stored, change any element, and send requests in the name of the user. So load only plugins of people that you trust, or show the part in an `<iframe>` with a `sandbox`.' },
    { type: 'heading', text: 'When to use it' },
    { type: 'table', head: ['What you have', 'What fits'], rows: [
      ['Three tiles, all your own', 'JSX. Everybody can read it'],
      ['Twenty tiles, all your own', 'A list in the code, with a boundary for each'],
      ['Other teams or companies add tiles', 'Plugins'],
      ['Anybody on the internet adds tiles', 'A frame for each'],
      ['Editors choose the order of known parts', 'Dynamic Component Composition'],
    ] },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['New parts without a new release', 'Knowing what is on the page'],
      ['An app that names no maker', 'The freedom to change the contract'],
      ['One bad part harms only itself', 'Tests of the whole: you cannot test every mixture'],
    ] },
    { type: 'callout', title: 'Pattern or API?', text: 'This is **architecture**. The idea is much older than React: editors, browsers and shops have plugins. React has nothing special for it. You put it together from an error boundary, and from `useSyncExternalStore`, which lets React follow a list outside.' },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Dynamic Component Composition** chooses among parts that you know.',
      '**Dependency Injection** lets the app choose **one** service from above. A place takes as many parts as there are.',
      '**External Stores** explains how React follows something outside.',
      '**Error Boundaries** explains what they catch, and what not.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'A list in the code', sample: 'list-in-code.tsx',
      notes: [
        { lines: [5, 5], text: 'All parts are known when you build the app. TypeScript checks each of them, and a search finds it. For parts of your own, stop here.' },
        { lines: [9, 9], text: 'The boundary is worth it already now. One tile that fails does not take the others along.' },
      ],
    },
    {
      stage: 'typescript', title: 'The contract', sample: 'plugin.ts',
      notes: [
        { lines: [6, 9], text: 'One line for each place. Only an alarm can open the roof. A tile cannot, because nobody gives it the function.' },
        { lines: [15, 15], text: 'A part for each place, and every one is optional. TypeScript checks that an alarm fits into the place for alarms.' },
      ],
    },
    {
      stage: 'improved', title: 'A registry that React follows', sample: 'registry.ts',
      notes: [
        { lines: [8, 8], text: 'The order is that of the names. Otherwise it would depend on whose file loads first, and change from day to day.' },
        { lines: [14, 16], text: 'An id can be there once. Without this, two parts would have the same key.' },
        { lines: [17, 18], text: 'Always a **new** list. React compares the old one with the new one, and a list that was only changed looks the same.' },
        { lines: [27, 27], text: 'It returns the list itself. A copy at this place would be new at each call, and React would never come to an end.' },
      ],
    },
    {
      stage: 'recommended', title: 'A place with a box for each part', sample: 'place.tsx',
      notes: [
        { lines: [11, 13], text: 'The report has the name of the plugin. Now you know whom to call.' },
        { lines: [17, 20], text: 'The user learns which part is missing, and can try it again when the sensor is back.' },
        { lines: [30, 30], text: 'The id is the key. When another plugin leaves, this one keeps its state.' },
        { lines: [31, 33], text: 'A part may load its code later. The fallback is inside the box, so the other parts do not wait.' },
      ],
    },
    {
      stage: 'real-world', title: 'Plugins that load later', sample: 'load-plugins.ts',
      notes: [
        { lines: [7, 7], text: 'All files load at the same time. Each is added when it arrives.' },
        { lines: [11, 13], text: 'The `try` is inside. A file that does not load, or an id that is taken, costs one plugin and not all of them.' },
        { lines: [17, 20], text: 'Each of these files exports a `plugin`. It has to use the React of the panel: a part with its own copy of React fails at its first hook.' },
      ],
    },
  ],

  playground: {
    files: ['desk.tsx', 'panel.tsx', 'place.tsx', 'registry.ts', 'plugin.ts', 'makers.tsx'], entry: 'desk.tsx', component: 'Desk',
    tryThis: [
      'Unplug the soil sensor, and open the roof. Plug it in. How does the tile come back?',
      'Write a plugin `wind` in `makers.tsx`, and add it in `desk.tsx`.',
      'Give `air` a part for `alarm`, with a button that opens the roof.',
      'Let `change` keep the old list: `(plugins as Plugin[]).splice(0, 9, ...next)`. Remove the soil plugin.',
    ],
  },

  applications: [
    { title: 'A dashboard for many customers', why: 'Each customer has a few tiles that nobody else has. They live in files of their own, and the dashboard does not grow with every customer.' },
    { title: 'Ways to pay in a shop', why: 'Each provider brings a form and a name. The shop has one place for them. When a provider fails, the customer pays with another.' },
    { title: 'An editor with a toolbar', why: 'Buttons, side panels and menu entries are three places. One plugin can fill all three, and leaves all three when it goes.' },
    { title: 'Plugins that are not on the page', why: 'A part can be a plain function, such as one that writes a file. It runs in a click, where no boundary looks. So the app needs a `try` around it, with a message for the user.', sample: 'export-menu.tsx' },
  ],

  mistakes: [
    { title: 'Calling the part', kind: 'implementation', wrong: 'mistake-call-wrong.tsx', right: 'mistake-call-right.tsx', why: 'The hooks of the part then belong to `Tiles`. One plugin more is one hook more, and React stops with “Rendered more hooks than during the previous render”. Besides, no boundary inside `Tiles` can catch what it throws. Write it as a tag.' },
    { title: 'One boundary around everything', kind: 'assumption', wrong: 'mistake-boundary-wrong.tsx', right: 'mistake-boundary-right.tsx', why: 'The panel survives, but one bad tile takes all tiles away, and the message does not say which it was. Put a boundary with the name around each.' },
    { title: 'Giving everything', kind: 'maintainability', wrong: 'mistake-everything-wrong.tsx', right: 'mistake-everything-right.tsx', why: 'It is easy to hand over the whole state. But now every field is a promise, also those that you wanted to change next week. And each tile can read the PIN, and close the roof. Give the values that a part needs, and a function for each thing that it may do.' },
    { title: 'Taking the box for a wall', kind: 'assumption', wrong: 'mistake-trust-wrong.tsx', right: 'mistake-trust-right.tsx', why: 'The boundary catches an error of a stranger, and nothing else. The tile can still read what the page has stored. In a frame with `sandbox="allow-scripts"` it runs, but it cannot reach your page or its storage. The price: it gets its values by message, and it cannot take your styles.' },
    { title: 'A plugin system for your own parts', kind: 'overengineering', wrong: 'mistake-own-wrong.tsx', right: 'mistake-own-right.tsx', why: 'Two tiles, both yours. The registry hides what is on the page, and nobody outside needs it. Write them down. When a second team arrives, the way to a registry is short.' },
  ],

  assessment: [
    { id: 'when', kind: 'scenario', objective: 0, prompt: 'Your team has a dashboard with 20 tiles. All are written by you, and released together. What fits?', options: [
      { text: 'A list in the code, with a boundary around each tile', correct: true, because: 'TypeScript checks every entry, everybody can find it, and a bad tile harms only itself.' },
      { text: 'A registry, where each tile adds itself', correct: false, because: 'It helps people who cannot change your code. Here it only hides which tiles there are.' },
      { text: 'A `switch` with 20 cases', correct: false, because: 'It works, but it is a list that is harder to read, and a forgotten case gives no error.' },
      { text: 'A frame for each tile', correct: false, because: 'A frame is for code that you do not trust.' },
    ] },
    { id: 'late', kind: 'predict', objective: 2, prompt: 'Somebody clicks “Add the rake” once. What does the list on the page say?', sample: 'question-late.tsx', options: [
      { text: 'Hose', correct: true, because: 'The list has changed, but nobody told React. The rake appears when something else draws the shed again, such as the door.' },
      { text: 'Hose, Rake', correct: false, because: 'React would have to render `Shed` for this, and `push` does not ask for it.' },
      { text: 'Rake', correct: false, because: '`push` adds to the end. Nothing takes the hose away.' },
      { text: 'Nothing, because of an error', correct: false, because: 'There is no error. That makes it hard to find.' },
    ] },
    { id: 'effect', kind: 'spot-bug', objective: 2, prompt: 'A maker looks at a tile in this preview. In Strict Mode, it stops with “There is already a plugin with the id …”. Which line is the reason?', sample: 'question-effect.tsx', line: 10, because: '`register` gives back a function that takes the plugin away, and the effect drops it. Strict Mode runs each effect twice, so the plugin is added twice. With `return register(plugin)`, the first one is taken away before.' },
    { id: 'rights', kind: 'boolean', objective: 1, prompt: 'With an error boundary around it, a plugin cannot read what your page has stored in the browser.', answer: false, because: 'The boundary only catches errors. The code runs in your page, with all its rights. A frame with a `sandbox` keeps it out.' },
    { id: 'click', kind: 'scenario', objective: 2, prompt: 'A tile throws when somebody clicks its button. There is a boundary around the tile. What does the user see?', options: [
      { text: 'The tile stays as it was, and nothing seems to happen', correct: true, because: 'React does not render at this moment, so no boundary is asked. The error goes to the console.' },
      { text: 'The message of the boundary', correct: false, because: 'It would appear if the tile threw while rendering or in an effect.' },
      { text: 'An empty panel', correct: false, because: 'React takes the panel away only for errors while rendering or in effects that nobody catches.' },
      { text: 'The other tiles, without this one', correct: false, because: 'The tile did not fail while rendering, so it stays too.' },
    ] },
    { id: 'rename', kind: 'scenario', objective: 1, prompt: 'The panel gives `readings` to 14 makers. You would like to call it `values`. What do you do?', options: [
      { text: 'Give both for a while, and tell the makers. Take `readings` away when nobody uses it', correct: true, because: 'One value more breaks nobody. Each maker can change when there is time.' },
      { text: 'Rename it, and release the panel at night', correct: false, because: 'In the morning, 14 tiles have no `readings`. The makers have their own releases.' },
      { text: 'Rename it. TypeScript finds the places', correct: false, because: 'It finds those in your code. The code of the makers was built long ago.' },
      { text: 'Give the whole state of the panel, so that names no longer matter', correct: false, because: 'Then all its names are part of the contract.' },
    ] },
    { id: 'alarm', kind: 'single', objective: 1, prompt: 'Only a part in the place `alarm` gets `openRoof`. Why not give it to all parts?', options: [
      { text: 'A part should get only what it needs in its place', correct: true, because: 'A tile shows a value. What it does not get, it does not use, and you can change it later.' },
      { text: 'React does not allow functions as props of a plugin', correct: false, because: 'Functions are props like all others.' },
      { text: 'It makes it impossible for a tile to do harm', correct: false, because: 'It makes accidents rare. Code that wants to do harm can still click your button itself.' },
      { text: 'Each new function would render all tiles', correct: false, because: 'They run in any case when the panel does. This is about what you promise.' },
    ] },
    { id: 'name', kind: 'identify', objective: 0, prompt: 'Which of these is a plugin architecture?', options: [
      { text: 'A checkout with one place, where each payment provider adds its form from its own package', correct: true, because: 'The checkout does not know the providers, only what each has to bring.' },
      { text: 'A page that shows text, images and quotes, in the order that an editor has saved', correct: false, because: 'The kinds are known, and data chooses among them. This is dynamic composition.' },
      { text: 'A `Card` with `header` and `footer` props', correct: false, because: 'These are slots. The page that uses the card fills them, in its own code.' },
      { text: 'A provider that gives a real or a pretended mail service', correct: false, because: 'Somebody above chooses one service. This is dependency injection.' },
    ] },
  ],

  challenge: {
    title: 'A panel that survives its plugins', kind: 'fix', objective: 2,
    brief: 'The panel lets makers add tiles. But a tile that comes later does not appear, one that leaves stays, and one that fails takes the button for the roof with it. Repair the registry and the place in `plugins.tsx`.',
    instructions: [
      '`add` works while the panel is open. The tile appears at once.',
      '`add` returns a function that takes the plugin away. The other tiles keep their state.',
      'When a tile throws, everything else stays, and the panel shows the name of this plugin.',
      'A tile can use hooks.',
      'The tiles stand in the order of their names, no matter who came first.',
      'A second plugin with the same id is refused with an error.',
      'You do not have to change `app.tsx`.',
    ],
    hints: [
      'Begin with the list. Make a new one at each change, and tell everybody who listens.',
      '`useSyncExternalStore(subscribe, getSnapshot)` lets a component follow the list. `getSnapshot` has to return the list itself, not a copy.',
      'Look at how `Tiles` draws a tile. It calls a component like a function. What happens to its hooks, and to its errors?',
      'Write a class with `getDerivedStateFromError`, and put one around each `<Tile />`, with the id as the key. Sort the list where you change it, and throw in `add` when `plugins.some((one) => one.id === plugin.id)`.',
    ],
    starter: ['challenge/starter/plugins.tsx', 'challenge/starter/app.tsx'],
    solution: ['challenge/solution/plugins.tsx'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'All changes go through one function. It makes a new list, sorts it, and tells React. So a plugin that comes and one that leaves take the same way.' },
      { type: 'code', sample: 'challenge/solution/plugins.tsx', marks: [20, 23] },
      { type: 'prose', text: 'Each tile is a tag inside a box of its own. It has its own hooks, its errors end at the box, and the box knows the name. The id is the key, so nobody loses state when a neighbour goes.' },
    ],
  },

  references: [
    { title: 'React: useSyncExternalStore', url: 'https://react.dev/reference/react/useSyncExternalStore' },
    { title: 'React: Catching rendering errors with an error boundary', url: 'https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary' },
    { title: 'React: Rules of React', url: 'https://react.dev/reference/rules/react-calls-components-and-hooks' },
    { title: 'MDN: iframe sandbox', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe#sandbox' },
  ],
}
