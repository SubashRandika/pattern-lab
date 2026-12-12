import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'custom-hooks',
  cast: { frame: ['App'], square: ['useFlash'], circle: ['SaveButton'], triangle: ['CopyButton'], ring: ['times'] },

  recap: {
    idea: '`useFlash` holds logic that uses hooks. Every component that calls it gets the behaviour, with state of its own.',
    sample: 'recap.tsx',
    use: ['Two components need the same state and effects', 'An effect hides what a component is really about'],
    avoid: ['The code calls no hooks. Write an ordinary function', 'Components must share the same value. Move the state up, or use context'],
    remember: [
      'A hook shares logic, never state. Two calls give two states.',
      'The name starts with `use`, and the Rules of Hooks apply to it.',
      'If the hook starts something, it also stops it.',
      'Name it after what it is for, such as `useOnline`, not after how it works.',
    ],
  },

  discover: [
    { type: 'prose', text: 'You are making a document editor. When someone clicks Save, the button should say “Saved” for two seconds. It sounds small, but it takes some state, a timer, and code that stops the timer.' },
    { type: 'prose', text: 'Other buttons need the same thing. `SaveButton` works, so you use it as an example.' },
    { type: 'evolution', steps: [
      { label: '1. Save', note: 'The original. Each click stops the old timer and starts a new one. If the button leaves the page, the timer stops too.', sample: 'copy-save.tsx', marks: [6, 10] },
      { label: '2. Copy link', note: 'Written again from memory, and shorter. But nothing stops the old timer. Click twice, and **“Copied” disappears too early**, because the first timer is still running.', sample: 'copy-link.tsx', marks: [6, 9] },
      { label: '3. Invite', note: 'Made in a hurry. There is no timer at all, so the button says **“Sent” for ever**, and nobody knows whether the second invitation went out.', sample: 'copy-invite.tsx', marks: [6, 6] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**The copies are already different.** Three buttons that should act alike act in three ways.',
      '**A repair reaches one of them.** Whoever fixes `CopyButton` may never hear of the invite button.',
      '**The purpose is hard to see.** Most lines of `SaveButton` are about a timer, not about saving.',
      '**A component cannot share this.** The three buttons look different. What they have in common is how they behave.',
    ] },
    { type: 'prose', text: 'In ordinary code you would put the shared lines in a function. These lines call `useState` and `useEffect`. Can a function do that?' },
  ],

  concept: [
    { type: 'prose', text: 'Yes. A **custom hook** is a function whose name starts with `use`, and that calls other hooks. You take the state and the effects out of a component, put them in the function, and return what the component needs.' },
    { type: 'heading', text: 'The button again' },
    { type: 'code', sample: 'use-flash.tsx', marks: [3, 16] },
    { type: 'prose', text: '`SaveButton` now says what it is about: it shows “Saved” or “Save”. `useFlash` knows about timers, and nothing about saving.' },
    { type: 'heading', text: 'How it works' },
    { type: 'list', items: [
      '**It is a function call.** React runs your component, and your component calls the hook. The hooks inside it work as if they were written in the component.',
      '**The state belongs to the component that calls it.** When that state changes, that component runs again.',
      '**It runs at every render.** Like a component, it has to be pure, and the Rules of Hooks apply to it.',
      '**It returns whatever is useful.** One value, a pair as in `useState`, an object with names, or nothing.',
    ] },
    { type: 'callout', title: 'Logic is shared, state is not', text: 'Two components that call `useFlash` have two separate states. If they must show **the same** value, keep it in a parent component or a context, and pass it to both.' },
    { type: 'heading', text: 'Why the name matters' },
    { type: 'prose', text: 'React does not look at the name. The lint rules do. They see `use`, and check that you call the function at the top of a component and never in a condition. The name also tells readers that there may be state inside.' },
    { type: 'callout', title: 'Pattern or API?', text: '`useState` and `useEffect` are React APIs. Building your own hooks from them is a **logic reuse pattern**. For most shared behaviour it has replaced render props and higher-order components.' },
    { type: 'heading', text: 'When to use it' },
    { type: 'table', head: ['What you have', 'What to write'], rows: [
      ['The same state and effects in two components', 'A custom hook'],
      ['An effect that connects to something outside React', 'A custom hook, even for one component. It gives the effect a name'],
      ['A calculation without hooks', 'An ordinary function'],
      ['The same things on the page', 'A component'],
      ['One value that several components must agree on', 'State in a parent, or context'],
      ['Two lines that are used once', 'Nothing. Leave them where they are'],
    ] },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['One place to repair and to test the logic', 'One more place to look when you read the component'],
      ['Components that say what they do', 'A change to the hook reaches every component that uses it'],
      ['Nothing extra on the page: no wrapper, no nesting', 'It can be used only where hooks are allowed'],
    ] },
    { type: 'heading', text: 'Seeing it in React DevTools' },
    { type: 'prose', text: 'React DevTools lists a component’s hooks, with yours by name. In a shared library, `useDebugValue` can add a short text to that line, such as “Online”. Most hooks do not need it.' },
    { type: 'heading', text: 'Related patterns' },
    { type: 'list', items: [
      '**Render Props** share behaviour as well. They are still right when the shared part also owns something on the page.',
      '**State Reducer** lets the callers of a hook change how its state is updated.',
      '**Rules of React** explains why hooks must be called in the same order every time.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'Move the logic out', sample: 'use-saved.tsx',
      notes: [
        { lines: [3, 10], text: 'Cut from the component and pasted here, with nothing changed.' },
        { lines: [12, 12], text: 'The hook returns a value to show and a function to call. How it counts stays its own business.' },
        { lines: [16, 16], text: 'One line in place of the state and the effect.' },
      ],
    },
    {
      stage: 'improved', title: 'Take what differs as an argument', sample: 'use-flash.tsx',
      notes: [
        { lines: [3, 3], text: 'A general name, because it is no longer only about saving. The time is an argument, as with any function.' },
        { lines: [8, 9], text: 'The effect uses `ms`, so `ms` is in the list. If it changes, the timer starts again with the new time.' },
        { lines: [14, 19], text: 'Two buttons with the same behaviour, each with its own state and its own words.' },
      ],
    },
    {
      stage: 'recommended', title: 'Build hooks from hooks', sample: 'use-confirm.tsx',
      notes: [
        { lines: [5, 5], text: 'A hook may call another one. The question stays for three seconds, and `useFlash` already knows how to do that.' },
        { lines: [6, 6], text: 'While it asks, a click does the work. Otherwise a click asks.' },
        { lines: [10, 11], text: 'The component reads like a description. The names say what the hook is **for**, not how it works.' },
      ],
    },
    {
      stage: 'typescript', title: 'Work with any kind of value', sample: 'use-stored.tsx',
      notes: [
        { lines: [3, 3], text: '`T` is the type of the stored value. TypeScript works it out from `start`.' },
        { lines: [4, 7], text: 'A function given to `useState` runs only once, so the browser’s storage is read once. A real application would also check what it finds there.' },
        { lines: [9, 9], text: 'With `as const`, TypeScript knows that this is a pair: first the value, then the function. Without it, each could be either.' },
      ],
    },
    {
      stage: 'real-world', title: 'Search when the user pauses', sample: 'use-delayed.tsx',
      notes: [
        { lines: [3, 10], text: 'It returns the same value, a little later. Each new letter stops the timer, so only a pause lets the value through.' },
        { lines: [14, 14], text: 'The field uses `text`, so typing feels immediate. The search uses `delayed`.' },
        { lines: [15, 15], text: 'One request when the user pauses, instead of one for each letter.' },
      ],
    },
  ],

  playground: {
    files: ['use-flash.tsx'], entry: 'use-flash.tsx', component: 'App',
    tryThis: [
      'Click Save, and Copy link just after. Do they affect each other?',
      'Make “Copied” stay for five seconds, without changing `useFlash`.',
      'Remove the line that returns the cleanup, then click Save twice, one second apart. When does “Saved” disappear?',
      'Write an invite button that says “Sent” for two seconds.',
    ],
  },

  applications: [
    { title: 'Connecting to the browser', why: 'The width of the window, the connection, a key that the user presses. Each needs a listener that is added and removed. A hook such as `useOnline` does both, and the component just reads a value.' },
    { title: 'Remembering settings', why: 'A theme or a half-written note should still be there tomorrow. `useStored` in the implementation section works like `useState`, and also saves.' },
    { title: 'Loading data', why: 'Libraries such as TanStack Query give you a hook, `useQuery`. Behind that one line are loading, errors, repeated tries and stored answers.' },
    { title: 'Asking before deleting', why: 'A button that asks once more, without a dialog. Every delete button in the product can use the same hook and look different.', sample: 'use-confirm.tsx' },
  ],

  mistakes: [
    { title: 'Expecting components to share the state', kind: 'assumption', wrong: 'mistake-share-wrong.tsx', right: 'mistake-share-right.tsx', why: 'You click Add to cart, and the cart still says 0. Each call to `useCart` made its own count, and the click changed the one in `Product`. Call the hook once, in the parent, and pass the result to both.' },
    { title: 'Starting something and never stopping it', kind: 'implementation', wrong: 'mistake-clean-wrong.tsx', right: 'mistake-clean-right.tsx', why: 'The menu is closed, and pressing Escape still calls `close`. Nothing removed the listener. Every time the menu opens, one more stays behind. Return a function from the effect that undoes what it did.' },
    { title: 'A hook for “run once”', kind: 'maintainability', wrong: 'mistake-mount-wrong.tsx', right: 'mistake-mount-right.tsx', why: 'The user goes to another room. The heading changes, and the connection is still to the old one. `useMount` hides from the lint rule that the effect depends on `room`. Name a hook after its purpose, and let the effect list what it uses.' },
    { title: 'Returning a new object every time', kind: 'performance', wrong: 'mistake-object-wrong.tsx', right: 'mistake-object-right.tsx', why: 'The map loads again when only its size changes. The hook makes a new object at every render, and to an effect a new object is a change, even with the same contents. Keep values that never change outside the component.' },
    { title: 'Calling an ordinary function a hook', kind: 'overengineering', wrong: 'mistake-plain-wrong.tsx', right: 'mistake-plain-right.tsx', why: 'This “hook” uses no hooks. But because of its name, the lint rules forbid it inside `map`, so a whole component was added to get around that. Without `use`, you can call it anywhere.' },
    { title: 'A message that not everyone gets', kind: 'accessibility', wrong: 'mistake-silent-wrong.tsx', right: 'mistake-silent-right.tsx', why: 'The text appears for two seconds, away from where the user is. A screen reader says nothing about it. The hook cannot solve this, because it draws nothing. Every component that shows such a message needs `role="status"`, on an element that is there from the start.' },
  ],

  assessment: [
    { id: 'what', kind: 'single', objective: 0, prompt: 'What do two components share when they call the same custom hook?', options: [
      { text: 'The logic. Each has its own state', correct: true, because: 'The hook runs once for each component, and every call gets separate state.' },
      { text: 'The logic and the state', correct: false, because: 'To share a value, keep it in a parent or a context.' },
      { text: 'The state, but not the effects', correct: false, because: 'Neither is shared. Each component has its own state and its own effects.' },
      { text: 'What is shown on the page', correct: false, because: 'A hook draws nothing. To share that, write a component.' },
    ] },
    { id: 'votes', kind: 'predict', objective: 0, prompt: 'The user clicks the first button twice and the second button once. What do the buttons say?', sample: 'question-two.tsx', options: [
      { text: 'Yes 2, No 1', correct: true, because: 'One component can call a hook twice. Each call has its own count.' },
      { text: 'Yes 3, No 3', correct: false, because: 'That would need one count for both. Two calls make two.' },
      { text: 'Yes 1, No 1', correct: false, because: 'The component renders after each click, so every click adds one.' },
      { text: 'Nothing. A hook can be called only once in a component', correct: false, because: 'It can be called as often as you like, in the same order every time. `useState` is too.' },
    ] },
    { id: 'name', kind: 'boolean', objective: 1, prompt: 'A function that calls `useState` should have a name that starts with `use`.', answer: true, because: 'The lint rules rely on it. Without the name, nothing warns you when the function is called in a condition.' },
    { id: 'hook', kind: 'identify', objective: 1, prompt: 'Which of these should be a custom hook?', options: [
      { text: 'Code that listens for the size of the window and keeps it in state', correct: true, because: 'It needs state and an effect, and more than one component may want it.' },
      { text: 'Code that turns a price into text, such as “€12.50”', correct: false, because: 'It only calculates. An ordinary function can be called from anywhere.' },
      { text: 'A heading with an icon that appears on every page', correct: false, because: 'That is something on the page, so it is a component.' },
      { text: 'The address of the server', correct: false, because: 'This never changes. A constant is enough.' },
    ] },
    { id: 'leak', kind: 'spot-bug', objective: 2, prompt: 'After the menu has closed, Escape still calls `close`. Which line starts something that is never stopped?', sample: 'mistake-clean-wrong.tsx', line: 6, because: 'The listener stays on `window` when the menu goes away. The effect has to return a function that removes it.' },
    { id: 'cart', kind: 'scenario', objective: 0, prompt: 'The cart icon at the top and the product page both call `useCart`, which keeps a count with `useState`. Adding a product does not change the icon. What is the right fix?', options: [
      { text: 'Call `useCart` once in a parent, and pass the count and the function down', correct: true, because: 'Then there is one count, and both show it. If they are far apart, a context can carry it.' },
      { text: 'Make both components render again after each click', correct: false, because: 'The icon would render again with its own count, which is still 0.' },
      { text: 'Give both calls the same argument', correct: false, because: 'Arguments do not connect two calls. React keeps separate state for each.' },
      { text: 'Rename the hook', correct: false, because: 'The name matters to the lint rules only.' },
    ] },
    { id: 'room', kind: 'scenario', objective: 2, prompt: 'A hook connects to a chat room. The room can change while the component stays on the page. What should its effect do?', options: [
      { text: 'List the room as a dependency, and return a function that disconnects', correct: true, because: 'When the room changes, React disconnects from the old one and then connects to the new one.' },
      { text: 'Have an empty list, so that it connects only once', correct: false, because: 'It would stay connected to the first room.' },
      { text: 'Have no list, so that it always has the latest room', correct: false, because: 'It would connect again at every render, also when nothing about the room has changed.' },
      { text: 'List the room, and leave the old connection open', correct: false, because: 'Messages from the old room would keep coming in.' },
    ] },
    { id: 'plain', kind: 'boolean', objective: 1, prompt: 'Every function that a component uses should be a custom hook.', answer: false, because: 'Only functions that call hooks need to be one. An ordinary function is simpler, and can be called anywhere.' },
  ],

  challenge: {
    title: 'One hook for the connection', kind: 'refactor', objective: 2,
    brief: 'Two components watch whether the user is online, with two copies of the same logic. One adds new listeners at every render. The other never notices that the connection is back. Neither stops listening. Move the logic into `useOnline`, and get it right once.',
    instructions: [
      'The hook returns `true` while the browser is online, and `false` while it is not.',
      'The first answer is right too, when the page opens without a connection. The browser tells you in `navigator.onLine`.',
      'It follows the events `online` and `offline` on `window`.',
      'When the component goes away, it stops listening.',
      'It does not add its listeners again each time the component renders.',
      'Use the hook in both components in `App`, and remove their copies. The checks use components of their own, so try this part yourself.',
    ],
    hints: [
      'Collect what both copies need: one state, and one effect that listens. Which parts of the two copies are right, and what does each one miss?',
      'Give the effect an empty list, because it uses nothing that changes. Listen for both events, and set the state in each.',
      'To remove a listener, you need the same function that you added. So give the two functions names before you pass them on.',
      'Start with `useState(() => navigator.onLine)`. At the end of the effect, return a function that calls `window.removeEventListener` for `online` and for `offline`.',
    ],
    starter: ['challenge/starter/use-online.ts', 'challenge/starter/app.tsx'],
    solution: ['challenge/solution/use-online.ts'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'Everything about the connection is now in one function. **Whatever the effect starts, it also stops**, and the empty list means that it starts once for each component.' },
      { type: 'prose', text: 'Both components call the hook, and each has its own state. They still agree, because both listen to the same browser.' },
      { type: 'code', sample: 'challenge/solution/use-online.ts', marks: [6, 15] },
      { type: 'prose', text: 'React also has a hook for exactly this situation, `useSyncExternalStore`. It reads a value that lives outside React, and is the better choice in a shared library. Your hook could change to it without any change to the components. That is another reason to have the logic in one place.' },
    ],
  },

  references: [
    { title: 'React: Reusing logic with custom hooks', url: 'https://react.dev/learn/reusing-logic-with-custom-hooks' },
    { title: 'React: useSyncExternalStore', url: 'https://react.dev/reference/react/useSyncExternalStore' },
    { title: 'React: useDebugValue', url: 'https://react.dev/reference/react/useDebugValue' },
  ],
}
