import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'composing-hooks',
  cast: { frame: ['GardenPlanner'], square: ['usePlanner'], circle: ['useHistory'], triangle: ['useAutosave'], bar: ['useShortcut'], ring: ['plants'] },

  recap: {
    idea: '`usePlanner` calls `useHistory`, `useShortcut` and `useAutosave` in order, and hands what one returns to the next: `plants` and `undo`.',
    sample: 'recap.tsx',
    use: ['One hook needs what another returns', 'The same combination of hooks is needed in more than one place'],
    avoid: ['The hooks have nothing to hand each other. Call them side by side', 'It would wrap a single call. A hook for one line is one more name to look up'],
    remember: [
      'A hook can use only what the hooks above it returned, in the same render.',
      'Each value has one owner. The other hooks receive it as an argument.',
      'A function that is new at every render looks like a change to the next hook.',
      'A hook that only calls a function it receives can read it with `useEffectEvent`.',
    ],
  },

  discover: [
    { type: 'prose', text: 'You are building a garden planner. People put plants into a bed, and want Undo, the keys Ctrl+Z and Ctrl+Y, and saving without a Save button. Your team already has a hook for each.' },
    { type: 'evolution', steps: [
      { label: '1. Undo, with keys', note: '`useHistory` returns the plants and `undo`. `useShortcut` receives `undo`, and calls it on Ctrl+Z. Two hooks, and what the first returns goes into the second.', sample: 'planner-1.tsx', marks: [7, 9] },
      { label: '2. Saving', note: '`useAutosave` receives the plants, and saves them two seconds after the last change. It works: the garden is saved while people plant.', sample: 'planner-2.tsx', marks: [12, 12] },
      { label: '3. “Saved 5 s ago”', note: 'A small clock tells people how long ago that was. Nothing else changed, and now **the garden is never saved**. Each tick runs the planner, which makes a new function for saving, and `useAutosave` starts its two seconds again.', sample: 'planner-3.tsx', marks: [13, 15] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**Each hook is right alone.** `useAutosave` lists `save`, because the lint rule asks for it. `useNow` ticks, as a clock should.',
      '**The fault is between them.** Whether the garden is saved depends on how often the planner runs, and no hook decides that.',
      '**Nothing tells you.** There is no error and no warning. The label simply says “Not saved yet”.',
    ] },
    { type: 'prose', text: 'Hooks are functions that hand things to each other. What exactly do they hand on, and what does the next one do with it?' },
  ],

  concept: [
    { type: 'prose', text: 'Hooks **compose** like the functions they are. A component calls them from top to bottom. Each one takes values and returns values, which the next one may take. All their state belongs to the component that calls them.' },
    { type: 'code', sample: 'use-planner.tsx', marks: [7, 16] },
    { type: 'heading', text: 'What they hand on' },
    { type: 'table', head: ['What', 'The same at the next render?', 'Example'], rows: [
      ['A value from state', 'Yes, until it changes', '`plants` from `useHistory`'],
      ['A function from `useState` or `useReducer`', 'Yes, always', '`setText`, `dispatch`'],
      ['A function written in the component', 'No, a new one each time', '`(value) => saveGarden(id, value)`'],
      ['The same, inside `useCallback`', 'Yes, until a value in its list changes', '`save` in `usePlanner`'],
      ['An object or array written in the component', 'No, a new one each time', '`{ delay: 2000 }`, `[...plants]`'],
    ] },
    { type: 'prose', text: 'This matters when the next hook has an effect. What it receives is in the effect’s list, and a new function looks like a change, even when it does the same thing. That is why the clock stopped the saving.' },
    { type: 'heading', text: 'Two places to fix it' },
    { type: 'table', head: ['Where', 'How', 'When'], rows: [
      ['In the hook that hands it on', 'Keep the function with `useCallback`, or write it outside the component', 'You own the code that makes the function'],
      ['In the hook that receives it', 'Read it with `useEffectEvent`, and leave it out of the list', 'The hook only calls the function, and many pages use it'],
    ] },
    { type: 'callout', title: 'useEffectEvent', text: 'New in React 19.2. It wraps a function that an effect calls, and always calls the newest one. It is never in the effect’s list, and the lint rule says so if you put it there. Call it only from inside effects.' },
    { type: 'heading', text: 'Order and owners' },
    { type: 'list', items: [
      '**Order.** A hook can use only what the hooks above it returned. If two hooks each need the other’s result, they share something that belongs in one place. Keep it in one hook.',
      '**One owner.** The plants belong to `useHistory`. `useAutosave` receives them, and keeps only what it has saved. A second copy would soon disagree.',
      '**Waiting.** A hook cannot be called inside an `if`. When it needs a value that is not there yet, it takes `undefined`, and does nothing until the value comes.',
    ] },
    { type: 'heading', text: 'In the component, or in a hook?' },
    { type: 'prose', text: 'Call the hooks in the component when the combination is used once, so that the reader sees the wiring. Give it a name, such as `usePlanner`, when the same combination comes back, or when its details would hide what the component is about.' },
    { type: 'callout', title: 'Pattern or API?', text: 'Composing hooks is a **logic reuse pattern**. It needs nothing but custom hooks. `useEffectEvent`, a React API since 19.2, helps a hook that receives functions.' },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['Small hooks that each do one thing, and can be tested alone', 'A fault can hide between two hooks that are each right'],
      ['A name for a combination, wherever it is needed', 'One more place to look, when the wiring is in a hook'],
      ['Values that flow one way, from top to bottom', 'Care with every function and object that you hand on'],
    ] },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Custom Hooks** shows how to write one hook, and why two calls give two states.',
      '**Effects** explains the list of an effect, which decides when a hook starts again.',
      '**Removing Unnecessary Effects** helps when hooks pass work to each other through effects.',
      '**Memoization** has more about `useCallback`, and when it pays off.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'Hand on values, in order', sample: 'planner.tsx',
      notes: [
        { lines: [11, 11], text: '`useHistory` comes first, because the others need what it returns.' },
        { lines: [12, 13], text: '`undo` and `redo` go into `useShortcut`. They are the same functions at every render, so its listener stays.' },
        { lines: [8, 8], text: 'The function for saving is written outside the component, so it never changes. The clock can tick as often as it likes.' },
        { lines: [14, 16], text: '`useAutosave` gets the plants, and `useNow` gets nothing from the others. Their results meet in the label.' },
      ],
    },
    {
      stage: 'improved', title: 'Give the combination a name', sample: 'use-planner.tsx',
      notes: [
        { lines: [7, 16], text: '`usePlanner` holds the wiring. The page asks for a garden, and gets plants, functions and a status.' },
        { lines: [11, 11], text: '`save` needs the garden’s id, so it is made here. `useCallback` keeps it while the id stays the same.' },
        { lines: [19, 19], text: 'The page reads like a description. How the saving works is not its business.' },
      ],
    },
    {
      stage: 'recommended', title: 'Receive a function as an event', sample: 'use-autosave-event.ts',
      notes: [
        { lines: [8, 8], text: '`useEffectEvent` wraps `save`. When the event is called, it calls the newest `save`.' },
        { lines: [14, 14], text: 'The timer calls the event, with the value of this change.' },
        { lines: [19, 19], text: '`save` is no longer in the list, so a new function does not start the wait again. Pages may pass an inline function.' },
      ],
    },
    {
      stage: 'typescript', title: 'Let the types flow from hook to hook', sample: 'use-history.ts',
      notes: [
        { lines: [3, 4], text: 'The history and its steps are typed. A step that does not exist is an error.' },
        { lines: [14, 15], text: '`T` comes from the caller: `useHistory<string[]>([])`, or from the start value. The reducer gets the same `T`.' },
        { lines: [19, 19], text: 'What comes out has the same `T`, so `plants` is a `string[]`. `useAutosave` has a `T` of its own, and TypeScript checks that its `save` takes one.' },
      ],
    },
    {
      stage: 'real-world', title: 'Wait for the value you need', sample: 'my-gardens.tsx',
      notes: [
        { lines: [28, 29], text: '`useGardens` needs the user’s id, which `useUser` does not have at first. A hook cannot wait in an `if`, so it takes `undefined`.' },
        { lines: [19, 19], text: 'Without an id, it does nothing. When the id comes, the effect runs, because the id is in its list.' },
        { lines: [24, 24], text: 'An answer counts only for the user it was asked for.' },
      ],
    },
  ],

  playground: {
    files: ['planner-3.tsx', 'use-autosave.ts', 'use-now.ts', 'use-history.ts', 'use-shortcut.ts', 'garden.ts'], entry: 'planner-3.tsx', component: 'GardenPlanner',
    tryThis: [
      'Add a plant, wait, and watch the console. Is the garden ever saved?',
      'Move the function for saving out of the component. What changes?',
      'Put it back, and let `useAutosave` read `save` with `useEffectEvent` instead.',
      'Click in the preview, then press Ctrl+Z twice and Ctrl+Y once. Which hook did the work, and which one only listened?',
    ],
  },

  applications: [
    { title: 'Editors with Undo', why: 'Text, drawings, forms with many steps. A history hook owns the value, a shortcut hook gives it keys, and a saving hook receives what the history returns.', sample: 'use-planner.tsx' },
    { title: 'Data that waits for other data', why: 'The user, then their orders, then one order. Each hook takes what the one before returned, and waits while it is `undefined`. TanStack Query has an option for this, `enabled`.', sample: 'my-gardens.tsx' },
    { title: 'Hooks shared by a team', why: 'A hook in a shared library cannot know how its callers write their functions. Receiving them as events makes it safe for all of them.', sample: 'use-autosave-event.ts' },
    { title: 'Forms that keep drafts', why: 'The text goes into a saving hook, its status into a warning before the page is left, and the connection decides whether to try at all.' },
  ],

  mistakes: [
    { title: 'Leaving the function out of the list', kind: 'implementation', wrong: 'mistake-stale-wrong.tsx', right: 'mistake-stale-right.tsx', why: 'The listener was added again at every render, so somebody switched off the lint rule. Now Ctrl+S saves the plants of the first render: an empty bed, however much is planted. `useEffectEvent` keeps the listener, and calls the newest function.' },
    { title: 'Calling the other hook yourself', kind: 'assumption', wrong: 'mistake-inside-wrong.tsx', right: 'mistake-inside-right.tsx', why: 'The page shows basil, and the garden is never saved. `useGardenSave` called `useHistory` itself, and got a history of its own, which stays empty. Every call is a new one. Hand the plants in as an argument.' },
    { title: 'A hook for every line', kind: 'overengineering', wrong: 'mistake-lines-wrong.tsx', right: 'mistake-lines-right.tsx', why: 'Four hooks with four names, and each one only passes its arguments on. A reader has to look up each name to find out that nothing happens there. Call the hooks directly, and give a name to a combination that does something.' },
    { title: 'A clock at the top', kind: 'performance', wrong: 'mistake-clock-wrong.tsx', right: 'mistake-clock-right.tsx', why: 'The label needs the time, and the time changes every second. Because the planner calls `useNow`, the planner and every bed run every second. In a small component of its own, the clock runs only that component.' },
    { title: 'A shortcut that takes the keys from a text field', kind: 'accessibility', wrong: 'mistake-field-wrong.tsx', right: 'mistake-field-right.tsx', why: 'Someone writes a note, presses Ctrl+Z to take back a word, and a plant disappears from the bed. The field’s own undo is stopped too. Leave the keys to a field that has the focus.' },
    { title: 'One hook with every job', kind: 'maintainability', wrong: 'mistake-everything-wrong.tsx', right: 'mistake-everything-right.tsx', why: 'All the state is one object, and the saving writes back the copy it started with. Add a carrot while basil is being saved, and the carrot is gone, with the status “saved”. Small hooks each own their part, and cannot overwrite each other.' },
  ],

  assessment: [
    { id: 'order', kind: 'single', objective: 0, prompt: 'In `usePlanner`, `useAutosave` needs the plants that `useHistory` returns. Where must it be called?', options: [
      { text: 'After `useHistory`, in the same hook', correct: true, because: 'Hooks run from top to bottom. A hook can use only what was returned above it.' },
      { text: 'Before `useHistory`, so that it is ready in time', correct: false, because: 'The plants would not exist yet, and JavaScript does not allow a constant to be used before it is made.' },
      { text: 'Anywhere, because hooks find each other by name', correct: false, because: 'Hooks know nothing of each other. Values reach them as arguments.' },
      { text: 'Inside `useHistory`, so that both share one state', correct: false, because: 'Then `useHistory` would also know about saving, and nobody could use it alone.' },
    ] },
    { id: 'clock', kind: 'predict', objective: 2, prompt: 'Somebody types a note, and stops. When does `send` run?', sample: 'question-clock.tsx', options: [
      { text: 'Never, while the page is open', correct: true, because: 'The clock runs `Notes` every half second, and each run gives `useAutosave` a new function. It starts its wait again each time.' },
      { text: 'One second after the last letter', correct: false, because: 'That would be so if the function kept its identity.' },
      { text: 'Every half second', correct: false, because: 'The clock starts the wait again. It does not save.' },
      { text: 'Right after the first letter', correct: false, because: '`useAutosave` waits for a pause.' },
    ] },
    { id: 'belongs', kind: 'boolean', objective: 1, prompt: 'When `usePlanner` calls `useHistory`, the history belongs to the component that calls `usePlanner`.', answer: true, because: 'Hooks have no state of their own. Whatever they ask for, they ask for on behalf of the component.' },
    { id: 'event-list', kind: 'boolean', objective: 2, prompt: 'A function from `useEffectEvent` belongs in the list of the effect that calls it.', answer: false, because: 'It always calls the newest function, so it never needs to start the effect again. The lint rule asks you to remove it.' },
    { id: 'inside', kind: 'spot-bug', objective: 1, prompt: 'The button says “1 planted”, and the garden is never saved. Which line gets plants that the page never changes?', sample: 'mistake-inside-wrong.tsx', line: 8, because: 'This is a second call of `useHistory`, with a history of its own that stays empty. Give `useGardenSave` the plants as an argument.' },
    { id: 'shared', kind: 'scenario', objective: 2, prompt: 'Your team’s `useAutosave` takes a function for saving. Some pages pass a new one at every render. What should the hook do?', options: [
      { text: 'Read it with `useEffectEvent`, and leave it out of the list', correct: true, because: 'Then a new function changes nothing, and the newest one is still called.' },
      { text: 'Ask every page to wrap it in `useCallback`', correct: false, because: 'It works while every page remembers. The next page will not.' },
      { text: 'Leave it out of the list, and switch off the lint rule', correct: false, because: 'Then it calls the first function for ever, with the values of the first render.' },
      { text: 'Save at every render, to be safe', correct: false, because: 'That sends the same plants again and again, at each tick of a clock.' },
    ] },
    { id: 'same', kind: 'identify', objective: 2, prompt: 'Which of these can a component hand to `useAutosave` without starting its wait again at every render?', options: [
      { text: 'The `plants` that `useHistory` returns', correct: true, because: 'It is the same array until the plants change.' },
      { text: '`(value) => saveGarden(id, value)`, written in the component', correct: false, because: 'A new function at every render.' },
      { text: '`[...plants]`', correct: false, because: 'A new array at every render, with the same contents.' },
      { text: '`{ plants }`', correct: false, because: 'A new object at every render.' },
    ] },
    { id: 'need', kind: 'scenario', objective: 0, prompt: 'A new hook keeps the chosen plant, and Undo should bring back the choice as well. What do you do?', options: [
      { text: 'Keep the choice in the history’s value too, so that one hook owns both', correct: true, because: 'Then each step back brings the plants and the choice together.' },
      { text: 'Call `useHistory` a second time, for the choice', correct: false, because: 'Two histories step back separately, and soon disagree.' },
      { text: 'An effect that sets the choice back after each Undo', correct: false, because: 'It comes one pass late, and has to guess what the choice was.' },
      { text: 'Let the new hook call `useHistory` itself', correct: false, because: 'It would get a history of its own, which knows nothing of the plants.' },
    ] },
  ],

  challenge: {
    title: 'A letter that saves itself', kind: 'build', objective: 2,
    brief: 'A job site saves the cover letter while it is written. `draft.ts` has three hooks that each work alone: `useAutosave`, `useOnline` and `useLeaveWarning`. `useDraft` uses only the first. The page has a clock, so the letter is never saved. It is sent without a connection, and nothing warns before the page is left.',
    instructions: [
      '`useDraft(save, delay)` returns the `text`, `setText`, the `status`, and whether the browser is `online`.',
      'The letter is saved once it has not changed for `delay` milliseconds: once, with the latest text.',
      'A new function for saving from the page does not start the wait again.',
      'Without a connection, nothing is sent. When it comes back, the letter is saved.',
      'While the letter is not saved, or is still being saved, the browser warns before the page is left. When everything is saved, it does not.',
      'When the letter leaves the page, nothing more is saved, and no listener stays behind.',
    ],
    hints: [
      'Take the problems one at a time. Which hook already knows the answer to each, and what does it need to receive?',
      '`useAutosave` starts again because `save` is in its list. Wrap it with `useEffectEvent`, call the event in the timer, and take `save` out of the list.',
      'Give `useAutosave` a fourth argument, `paused`, and return early from its effect while it is true. `useDraft` passes `!online`, from `useOnline`.',
      '`useLeaveWarning` needs to know whether the letter is safe. Call it after `useAutosave`, with `status !== "saved"`.',
    ],
    starter: ['challenge/starter/draft.ts', 'challenge/starter/app.tsx'],
    solution: ['challenge/solution/draft.ts'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'Each hook still does what it did before. **`useDraft` only hands things on**: the text to `useAutosave`, the connection as `paused`, and the status to `useLeaveWarning`. Their order follows from that.' },
      { type: 'code', sample: 'challenge/solution/draft.ts', marks: [53, 59] },
      { type: 'prose', text: '`useAutosave` changed in one place: it receives `save` as an event. Now a page can pass any function, as often as it renders.' },
      { type: 'code', sample: 'challenge/solution/draft.ts', marks: [26, 37] },
    ],
  },

  references: [
    { title: 'React: Reusing logic with custom hooks', url: 'https://react.dev/learn/reusing-logic-with-custom-hooks' },
    { title: 'React: useEffectEvent', url: 'https://react.dev/reference/react/useEffectEvent' },
    { title: 'React: Separating events from effects', url: 'https://react.dev/learn/separating-events-from-effects' },
    { title: 'React: useCallback', url: 'https://react.dev/reference/react/useCallback' },
  ],
}
