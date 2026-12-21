import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'external-stores',
  cast: { frame: ['AuctionPage'], square: ['auction'], circle: ['LotRow'], triangle: ['useStore'], ring: ['lots'], bar: ['placeBid'] },

  recap: {
    idea: 'When something outside React owns a value, read it with `useSyncExternalStore`. Say how to subscribe, how to read the value now, and what the server shows. Let each part choose only what it needs, and only the parts whose choice changed run again.',
    sample: 'recap.tsx',
    use: ['Values that code outside React changes: a live connection, the browser', 'Many parts that each need a small piece of state that changes often'],
    avoid: ['State that one component or its children use', 'A few parts that need the whole value, which seldom changes: use a context', 'Data that the server owns: keep a copy with its age'],
    remember: [
      'The value you read must be the same object until it changes.',
      'Change with new objects, never in place.',
      'Give the same `subscribe` function at every render.',
      'Choose from the store, and work out the rest while rendering.',
    ],
  },

  discover: [
    { type: 'prose', text: 'An auction house streams its sale. A page shows 200 lots with their prices, and bids arrive several times a second: from the room, by phone and from other pages. A live connection receives them. It is ordinary code, started before React, and it keeps the current price of every lot.' },
    { type: 'evolution', steps: [
      { label: '1. All lots in state', note: 'The page subscribes in an effect, and copies the lots into its state. The prices are right, but **every bid runs all 200 rows**, to change the text of one.', sample: 'auction-1.tsx', marks: [9, 11] },
      { label: '2. An effect in each row', note: 'Now each row keeps its own price, and a bid runs one row. But a bid that arrives after a row has rendered and before its effect has run **is missed**, until the next one. And when React renders the list in pieces, a bid in the middle leaves rows with the old price beside rows with the new one.', sample: 'auction-2.tsx', marks: [5, 6] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**Two owners of one value.** The connection has the price, and so has each row’s state. Every copy can be late.',
      '**React may pause.** In a transition it stops between components, and the world outside goes on.',
      '**Everyone hears everything.** With one list of listeners, each bid is told to 200 rows, and 199 have nothing to do.',
      '**The server has no live connection.** The first page still needs prices.',
    ] },
    { type: 'prose', text: 'How does React read a value that it does not own, without missing a change and without running everything?' },
  ],

  concept: [
    { type: 'prose', text: 'A **store** is an object that holds a value outside React. It can do three things: give the value, change it, and tell those who listen. Any code can use it, in a component or not. Thirty lines are enough.' },
    { type: 'code', sample: 'create-store.ts', marks: [12, 29] },
    { type: 'heading', text: 'Reading it from React' },
    { type: 'prose', text: 'React’s hook for this is `useSyncExternalStore`. It takes three functions: one to **subscribe**, one that returns the value now, called a **snapshot**, and one that returns the value for a page made on the server. React asks for the snapshot while it renders, and again when it has subscribed and before it shows the page. If the value has changed in between, it renders again. So no bid is missed, and all parts of a page show the same moment.' },
    { type: 'heading', text: 'Choosing a part' },
    { type: 'prose', text: '`useStore` lets each component choose what it needs. After a bid, React asks each listener for its choice and compares it with the last one, using `Object.is`. `LotRow` chooses one lot. A bid for lot 7 makes a new object for lot 7 and leaves the others as they are, so one row runs, and 199 only compare.' },
    { type: 'code', sample: 'use-store.ts', marks: [5, 11] },
    { type: 'heading', text: 'The same value until it changes' },
    { type: 'prose', text: 'The comparison works only if the store keeps two promises. **Change with new objects.** If `placeBid` changed the price inside the old lot, the choice would be the same object, and no row would run. And **do not make a new object while choosing.** A choice such as `Object.values(lots).filter(…)` is a new list each time, so React sees a change each time it asks, and stops with “Maximum update depth exceeded”. Choose the `lots`, and filter while rendering. A number worked out from them, such as a total, is fine: two equal numbers are the same.' },
    { type: 'code', sample: 'auction.ts', marks: [14, 20] },
    { type: 'heading', text: 'What it cannot do' },
    { type: 'prose', text: 'The name says **sync**. React shows a change of a store at once, also inside `startTransition`, because it could not keep two versions of a value it does not own. If a change starts slow work that should not block typing, give the slow part a deferred copy, as Deferred Values shows, or keep the value in React’s state.' },
    { type: 'callout', title: 'Do you need one?', text: 'Most state does not. If one part of the page owns the value, `useState` is right. If a few parts share a value that seldom changes, use a context. If the server owns it, see Server State and Client State. A store is for values that change often and are read in small pieces, or that something outside React changes.' },
    { type: 'callout', title: 'Pattern or API?', text: '`useSyncExternalStore` is a **React API**, new in React 18. Keeping state outside React, and choosing parts of it, is a **state technique**. Libraries such as Zustand and Redux are stores with this hook inside, so you will seldom write your own.' },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['Only the parts whose choice changed run', 'Rules to keep: new objects, steady choices'],
      ['Any code can read and change the state', 'Knowing at a glance who changes it'],
      ['No missed change, and one moment on the whole page', 'Transitions for this state'],
    ] },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Efficient Context** shares state inside React, and says when that is enough.',
      '**Custom Hooks** hides a subscription behind a name.',
      '**List Virtualization** draws only the rows in view, which a page with thousands of lots needs too.',
      '**Persisting State** uses the third function for a page the server renders.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'A value of the browser', sample: 'use-narrow.ts',
      notes: [
        { lines: [5, 9], text: 'Outside the component, so it is the same function at every render. It returns the way to stop.' },
        { lines: [13, 13], text: 'The browser is the store. The value now is true or false, and the server, which has no window, says false.' },
      ],
    },
    {
      stage: 'improved', title: 'A store in thirty lines', sample: 'create-store.ts',
      notes: [
        { lines: [19, 20], text: 'The change makes the next state. If it is the same object, nothing has happened, and nobody is told.' },
        { lines: [24, 27], text: 'A listener is added, and can leave.' },
      ],
    },
    {
      stage: 'recommended', title: 'A page that chooses', sample: 'auction-page.tsx',
      notes: [
        { lines: [7, 7], text: 'A sum is a number, so it can be worked out while choosing. The part runs only when the sum has changed.' },
        { lines: [12, 13], text: 'A sorted list is a new object each time. Choose the lots, and sort while rendering.' },
        { lines: [19, 19], text: 'An effect opens the connection and closes it. The bids do not pass through React’s state at all.' },
        { lines: [25, 25], text: 'The page gives each row an id, and never runs for a bid.' },
      ],
    },
    {
      stage: 'typescript', title: 'A typed choice', sample: 'use-store.ts',
      notes: [
        { lines: [5, 5], text: '`State` comes from the store and `Part` from what the function returns, so `useStore(auction, (state) => state.lots[7])` knows that it gets a lot.' },
        { lines: [9, 9], text: 'The value for the server, and for the first render in the browser, so that the two match. React then shows the current one.' },
      ],
    },
    {
      stage: 'real-world', title: 'The same with Zustand', sample: 'with-zustand.tsx',
      notes: [
        { lines: [7, 10], text: '`create` makes the store and its hook in one. State and changes live together.' },
        { lines: [13, 14], text: 'One choice for each thing the row needs. A function that never changes never runs the row.' },
        { lines: [19, 19], text: '`useShallow` compares the entries of a list, so a new list with the same titles counts as the same. Without it, this would not settle either.' },
      ],
    },
  ],

  playground: {
    files: ['auction-page.tsx', 'lot-row.tsx', 'use-store.ts', 'create-store.ts', 'auction.ts'], entry: 'auction-page.tsx', component: 'AuctionPage',
    tryThis: [
      'In `LotRow`, add `console.log(id)` before the `return`. Let the room bid. Which rows run?',
      'Choose `state` instead of one lot, and take the lot out of it in the next line. Which rows run now?',
      'In `Favourite`, sort inside the choice. What does React say?',
    ],
  },

  applications: [
    { title: 'Live data', why: 'Prices, scores and the positions of vehicles arrive on a connection, many times a second. Each part of the page listens to its own piece.' },
    { title: 'Editors and boards', why: 'A drawing has thousands of shapes. Moving one runs that shape, and the panel that shows its position.' },
    { title: 'The browser', why: 'The width of the window, the connection, the address and the media settings of the reader all change without React.' },
    { title: 'Old and new code together', why: 'A page moves to React part by part. Both sides share a store, and neither has to know the other.' },
  ],

  mistakes: [
    { title: 'A new list at every look', kind: 'implementation', wrong: 'mistake-new-wrong.tsx', right: 'mistake-new-right.tsx', why: 'The choice filters the lots, and `filter` makes a new list each time. React asks twice, gets two different lists, and renders again and again until it gives up. Choose what is in the store, and filter while rendering.' },
    { title: 'A lot changed in place', kind: 'assumption', wrong: 'mistake-place-wrong.ts', right: 'mistake-place-right.ts', why: 'The price in the store is 110, and the page still shows 100. The state is the same object as before, so the store sees no change and tells nobody. Make a new lot, in new lots, in a new state.' },
    { title: 'A store for one small thing', kind: 'overengineering', wrong: 'mistake-one-wrong.tsx', right: 'mistake-one-right.tsx', why: 'Whether the details are open matters to one component. In a store, there is only one answer for the whole page: open the clock’s details, and the vase’s open too. `useState` gives each its own.' },
  ],

  assessment: [
    { id: 'rows', kind: 'predict', objective: 1, prompt: 'The page shows 12 rows, and somebody bids for lot 7. Which components run?', sample: 'auction-page.tsx', options: [
      { text: '`Total`, `Favourite` and the row of lot 7', correct: true, because: 'The sum has changed, the lots are a new object, and so is lot 7. Every other choice is the same as before.' },
      { text: '`AuctionPage` and everything in it', correct: false, because: '`AuctionPage` reads nothing from the store, so a bid does not run it.' },
      { text: 'Only the row of lot 7', correct: false, because: 'The other two chose something that has changed as well.' },
      { text: 'All 12 rows, `Total` and `Favourite`', correct: false, because: 'All rows are asked, and 11 of them have the same lot as before.' },
    ] },
    { id: 'transition', kind: 'boolean', objective: 2, prompt: 'When a store changes inside `startTransition`, React shows the change at once.', answer: true, because: 'React does not own the value, so it cannot keep the old one on the page while it prepares the new one.' },
    { id: 'again', kind: 'spot-bug', objective: 0, prompt: 'The log of the connection says that this price leaves and joins again at every render. Which line causes it?', sample: 'question-bug.tsx', line: 7, because: 'Line 7 makes a new function at every render, so React stops listening with the old one and starts with the new. Give it `auction.subscribe`, which is always the same.' },
    { id: 'which', kind: 'scenario', objective: 2, prompt: 'The language of an app is shown by almost every part, and changes perhaps once a day. Where should it be?', options: [
      { text: 'In a context', correct: true, because: 'Everyone needs the whole value, and it seldom changes. There is nothing to gain from choosing parts.' },
      { text: 'In a store, because many parts read it', correct: false, because: 'Many readers are not the reason for a store. Many small pieces that change often are.' },
      { text: 'In the state of each part', correct: false, because: 'Then they could disagree, and each would have to be told.' },
      { text: 'In a variable of a module', correct: false, because: 'React would not notice when it changes.' },
    ] },
    { id: 'choice', kind: 'identify', objective: 1, prompt: 'Which choice is safe in `useStore(auction, …)`?', options: [
      { text: '`(state) => Object.keys(state.lots).length`', correct: true, because: 'It is a number, and two equal numbers are the same.' },
      { text: '`(state) => Object.values(state.lots)`', correct: false, because: 'It is a new list each time React asks.' },
      { text: '`(state) => ({ lots: state.lots })`', correct: false, because: 'The lots are the same, but the object around them is new each time.' },
      { text: '`(state) => state.lots[7].title.split(" ")`', correct: false, because: '`split` makes a new list each time.' },
    ] },
    { id: 'missed', kind: 'single', objective: 0, prompt: 'A bid arrives after a row has rendered, and before it has subscribed. What happens with `useSyncExternalStore`?', options: [
      { text: 'React looks at the value again when it has subscribed, and renders the row again', correct: true, because: 'That second look is what an effect of your own would have to remember.' },
      { text: 'The bid is missed until the next one', correct: false, because: 'That is what happens with `useState` and an effect.' },
      { text: 'React subscribes before it renders, so this cannot happen', correct: false, because: 'React may render a component and never show it, so it subscribes only once the component is on the page.' },
      { text: 'React throws an error', correct: false, because: 'A change at that moment is normal, and handled.' },
    ] },
    { id: 'server', kind: 'single', objective: 0, prompt: 'What is the third function of `useSyncExternalStore` for?', options: [
      { text: 'It gives the value for the page the server makes, and for the first render in the browser', correct: true, because: 'Both show the same, so React can take over the page. Then it shows the current value.' },
      { text: 'It sends the value to the server', correct: false, because: 'It only returns a value. Nothing is sent.' },
      { text: 'It is used when the store is empty', correct: false, because: 'The second function always gives the value in the browser, also an empty one.' },
      { text: 'It compares two values', correct: false, because: 'React compares with `Object.is`, and that cannot be changed.' },
    ] },
  ],

  challenge: {
    title: 'A store that tells the right parts', kind: 'fix', objective: 1,
    brief: 'The auction house has written its own store. Every part keeps the whole state, so each bid runs all of them. A bid that arrives while the page opens is missed, parts that have left are still called, and a change that changes nothing tells everyone. Fix the store and its hook.',
    instructions: [
      '`createStore(initial)` returns `get`, `set` and `subscribe`. `set` takes a function from the old state to the new one.',
      'When `set` gets the same state back, nobody is told.',
      '`subscribe` returns a function that stops the calls.',
      '`useStore(store, choose)` returns what `choose` picks from the state. The part runs again only when that has changed.',
      'A change between the first render and the subscription is shown.',
      'Rendering a part again does not subscribe again.',
      'Keep both names and their types. The checks bring their own parts.',
    ],
    hints: [
      'React has a hook that does the hard part: `useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)`.',
      'Give it `store.subscribe` as it is. A function written in the hook would be a new one at every render.',
      'The snapshot is the choice, and not the whole state: `() => choose(store.get())`.',
      'Keep the listeners in a `Set`. Adding and taking out is then one line each, and `Object.is` tells whether the state is still the same.',
    ],
    starter: ['challenge/starter/store.ts', 'challenge/starter/app.tsx'],
    solution: ['challenge/solution/store.ts'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'The store tells its listeners only when there is something to tell, and lets them leave. The hook gives React the choice as the snapshot. React compares it, looks again after subscribing, and runs only the parts whose choice has changed.' },
      { type: 'code', sample: 'challenge/solution/store.ts', marks: [14, 30] },
    ],
  },

  references: [
    { title: 'React: useSyncExternalStore', url: 'https://react.dev/reference/react/useSyncExternalStore' },
    { title: 'React: Subscribing to an external store', url: 'https://react.dev/learn/you-might-not-need-an-effect#subscribing-to-an-external-store' },
    { title: 'Zustand', url: 'https://zustand.docs.pmnd.rs/' },
    { title: 'React Redux: useSelector', url: 'https://react-redux.js.org/api/hooks' },
    { title: 'React 18 working group: What is tearing?', url: 'https://github.com/reactwg/react-18/discussions/69' },
  ],
}
