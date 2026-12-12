import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'state-reducer',
  cast: { frame: ['Switch'], square: ['useToggle'], circle: ['limitReducer'], triangle: ['toggleReducer'], ring: ['State'] },

  recap: {
    idea: '`useToggle` has its normal reducer. The caller can pass another, such as `limitReducer`, which sees every change first and decides.',
    sample: 'recap.tsx',
    use: ['Many pages share a hook, and a few need exceptions you cannot predict', 'You publish a library and cannot change it for each user'],
    avoid: ['Every page needs the same rule. Make it an option', 'Callers only need to know that something changed. A callback is enough'],
    remember: [
      'Let the normal reducer handle every action you do not want to change.',
      'Return a new object. React ignores a state that was changed in place.',
      'A reducer only works out the next state. React may run it twice, so save and send elsewhere.',
      'When a rule refuses a change, tell the user why.',
    ],
  },

  discover: [
    { type: 'prose', text: 'Your team shares a hook called `useToggle`. It turns something on and off, and it is used for switches, menus and panels all over the product. It is a few lines long.' },
    { type: 'prose', text: 'Then pages start asking for small exceptions.' },
    { type: 'evolution', steps: [
      { label: '1. First version', note: 'Short, clear and easy to trust.', sample: 'flags-1.ts', marks: [6, 8] },
      { label: '2. A trial', note: 'The trial page allows only a few clicks, so the hook starts counting. It gets a `maxClicks` option.', sample: 'flags-2.ts', marks: [10, 11] },
      { label: '3. Ask first', note: 'The settings page wants to ask “are you sure?” before turning something off. Now there is a `canTurnOff` option.', sample: 'flags-3.ts', marks: [12, 12] },
      { label: '4. Both at once', note: 'A page uses both options and reports a bug: **when a user says “no”, it still uses up a click**. Another page likes it that way. So there is an option for that too.', sample: 'flags-4.ts', marks: [10, 12] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**The options affect each other.** The fourth option exists only to settle an argument between the second and the third.',
      '**Pages want opposite things.** Should a refused click count? There is no right answer, so the hook has to support both.',
      '**The order is hidden.** To know what a click does, you must read the hook line by line. The options do not tell you.',
      '**Everyone carries everything.** A simple menu now runs code for trials and confirmations that it will never use.',
    ] },
    { type: 'prose', text: 'None of these rules belongs to the idea of a toggle. Each belongs to **one page**. The hook keeps growing because it is the only place where the decision can be made.' },
    { type: 'prose', text: 'What if the hook told the page what was about to happen, and let the page decide?' },
  ],

  concept: [
    { type: 'prose', text: 'In the **state reducer pattern**, a hook lets its caller decide how the state changes. The hook has its normal behaviour. The caller can supply a function that sees every change first and has the final say.' },
    { type: 'prose', text: 'Think of a writer and an editor. The writer produces a draft. The editor may print it as it is, change a line or reject it. The writer does not need to know what the editor will do.' },
    { type: 'heading', text: 'First, what is a reducer?' },
    { type: 'prose', text: 'A **reducer** is a function that takes the current state and an **action**, and returns the next state. An action is a small object that says what happened, such as `{ type: "toggle" }`. Every change goes through this one function, which makes it a good place to step in.' },
    { type: 'heading', text: 'The trial page again' },
    { type: 'prose', text: 'Here is the limit on clicks, written by the page that needs it. `useToggle` has no idea that limits exist.' },
    { type: 'code', sample: 'switch.tsx', marks: [3, 7] },
    { type: 'heading', text: 'How it works' },
    { type: 'list', items: [
      '**The hook has a normal reducer.** `toggleReducer` describes what usually happens, and the hook exports it.',
      '**The caller passes its own.** `limitReducer` goes to the hook as an argument.',
      '**The caller’s reducer runs instead.** It calls the normal one to see what would usually happen.',
      '**The caller decides.** It returns that answer, changes it or refuses it. Whatever it returns becomes the state.',
    ] },
    { type: 'callout', title: 'Inversion of control', text: 'Usually you call a hook, and the hook makes the decisions. Here the hook calls **your** function to make them. Handing the decision to the caller like this is called **inversion of control**.' },
    { type: 'callout', title: 'Is this just useReducer?', text: 'No. `useReducer` is a **React API** that manages state with a reducer. The state reducer pattern is a **React component pattern** that lets a caller replace that reducer. A hook can use `useReducer` and give its callers no say at all.' },
    { type: 'heading', text: 'When to use it' },
    { type: 'table', head: ['A good fit', 'Not worth it'], rows: [
      ['Many pages share a hook, and a few need exceptions', 'One or two pages use it, so you can simply change it'],
      ['You cannot predict what the exceptions will be', 'Every page needs the same rule, so make it an option'],
      ['You publish a library and cannot change it for each user', 'Callers only need to know that something changed, so a callback is enough'],
    ] },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['Callers can change any behaviour, even in ways you never imagined', 'Callers must understand your state and your actions'],
      ['The hook stays small', 'Your actions become a promise: renaming one can break a caller'],
      ['Each rule lives with the page that needs it', 'A mistake in a caller’s rule looks like a bug in your hook'],
    ] },
    { type: 'heading', text: 'Related patterns' },
    { type: 'list', items: [
      '**Render Props** hand over control of what is drawn. This pattern hands over control of what happens.',
      '**Compound Components** often use it too, so that a page controls both the layout and the behaviour.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'Put every change in one function', sample: 'toggle-reducer.ts',
      notes: [
        { lines: [5, 7], text: 'The reducer takes the state and returns the next one. Every change the hook makes is described here.' },
        { lines: [10, 11], text: '`useReducer` keeps the state and runs the reducer. Callers have no say yet, but now there is one place to give them one.' },
      ],
    },
    {
      stage: 'improved', title: 'Let the caller replace it', sample: 'use-toggle.ts',
      notes: [
        { lines: [6, 11], text: 'The normal reducer is exported, so a caller’s reducer can ask it what would usually happen.' },
        { lines: [13, 14], text: 'This is the whole pattern: the hook accepts a reducer. Callers who pass nothing get the normal behaviour.' },
      ],
    },
    {
      stage: 'typescript', title: 'Give every change a name', sample: 'typed-toggle.ts',
      notes: [
        { lines: [4, 4], text: 'A list of everything that can happen. Callers get suggestions as they type, and a misspelled action is an error.' },
        { lines: [5, 5], text: 'One exported type gives callers everything they need to write a rule.' },
        { lines: [10, 17], text: 'If you add an action and forget to handle it here, TypeScript tells you.' },
      ],
    },
    {
      stage: 'recommended', title: 'Send a proposal', sample: 'proposal-toggle.tsx',
      notes: [
        { lines: [10, 13], text: 'The hook works out the normal result first, and passes it along as `changes`.' },
        { lines: [18, 21], text: 'Now a rule reads like a decision. Return `changes` to accept, or something else to override. Callers no longer have to import the normal reducer, or remember to call it.' },
        { lines: [7, 7], text: 'The default rule accepts everything.' },
      ],
    },
    {
      stage: 'real-world', title: 'A menu that stays open', sample: 'multi-select.tsx',
      notes: [
        { lines: [6, 13], text: 'Normally, choosing an item closes the menu and replaces the last choice.' },
        { lines: [25, 30], text: 'This page allows many choices. Its rule keeps the menu open and adds to the list, and leaves every other action alone.' },
        { lines: [33, 33], text: 'A single-choice menu and a multiple-choice menu share one hook.' },
      ],
    },
  ],

  playground: {
    files: ['switch.tsx', 'use-toggle.ts'], entry: 'switch.tsx', component: 'Switch',
    tryThis: [
      'Change the limit from two clicks to four.',
      'Write a rule that lets the switch turn on but never off.',
      'Remove `limitReducer` from the call to `useToggle`. What happens, and why?',
      'Add `console.log` to both reducers and click. Which one runs first?',
    ],
  },

  applications: [
    { title: 'Menus and search boxes', why: 'Downshift, a popular library for dropdowns, accepts a `stateReducer`. Pages use it to keep a menu open after a choice, or to keep the text someone typed. You saw the idea in the implementation section.' },
    { title: 'Step-by-step forms', why: 'A shared hook moves between steps, and each form has its own rules for when you may go on. This checkout refuses the next step until there is an email address.', sample: 'wizard.tsx' },
    { title: 'Carousels and players', why: 'The shared hook handles next, previous and play. One page wants to loop at the end, another to stop, and another to skip slides that have not loaded. Each is a short rule.' },
    { title: 'Selecting rows in a table', why: 'A table hook knows how to select rows. One page allows five at most, and another never lets the first row be cleared. The hook needs to know about neither.' },
  ],

  mistakes: [
    { title: 'Changing the state in place', kind: 'implementation', wrong: 'mistake-mutate-wrong.tsx', right: 'mistake-mutate-right.tsx', why: 'React compares the old state with the new one. Here they are the same object, so React sees no change and shows nothing. It gets worse: this object is also the starting state, so **every other switch on the page now starts on**. Always return a new object.' },
    { title: 'Dropping the other actions', kind: 'implementation', wrong: 'mistake-drop-wrong.tsx', right: 'mistake-drop-right.tsx', why: 'The rule handles `toggle` and refuses everything else, so `reset` stops working. Check for the one case you want to change, and pass all the others to the normal reducer.' },
    { title: 'Doing work inside a reducer', kind: 'assumption', wrong: 'mistake-effect-wrong.tsx', right: 'mistake-effect-right.tsx', why: 'React runs reducers while it renders, and in Strict Mode it runs each one twice to help find mistakes like this one. Your data would be saved twice. A reducer should only work out the next state. Do the saving in an effect.' },
    { title: 'Reading the new state too soon', kind: 'assumption', wrong: 'mistake-stale-wrong.tsx', right: 'mistake-stale-right.tsx', why: 'Calling `toggle` only asks for a change. The reducer runs later, when React renders, so `on` still has its old value on the next line. Use the state while rendering instead.' },
    { title: 'Using it for a rule everyone needs', kind: 'overengineering', wrong: 'mistake-option-wrong.tsx', right: 'mistake-option-right.tsx', why: 'If every page writes the same rule, it is not an exception. An option is shorter and harder to get wrong. Keep the state reducer for rules you cannot predict.' },
    { title: 'Refusing without saying why', kind: 'accessibility', wrong: 'mistake-silent-wrong.tsx', right: 'mistake-silent-right.tsx', why: 'A button that does nothing seems broken, especially to someone using a screen reader. If your rule can refuse, show a message and mark the button as disabled.' },
  ],

  assessment: [
    { id: 'say', kind: 'single', objective: 0, prompt: 'In the state reducer pattern, who has the final say about the next state?', options: [
      { text: 'The caller’s reducer', correct: true, because: 'Whatever it returns becomes the state. It may ask the normal reducer first, but it does not have to agree.' },
      { text: 'The hook’s normal reducer', correct: false, because: 'It only describes what would usually happen. The caller can override it.' },
      { text: 'The component that rendered last', correct: false, because: 'The order of rendering does not decide the state.' },
      { text: 'React', correct: false, because: 'React runs the reducer and keeps the result, but has no opinion about what it should be.' },
    ] },
    { id: 'three', kind: 'predict', objective: 1, prompt: 'The user clicks Power three times. Is the switch on or off?', sample: 'switch.tsx', options: [
      { text: 'Off, because the rule refuses the third click', correct: true, because: 'The first click turns it on and the second turns it off. By the third, two clicks have been counted, so the rule keeps it off.' },
      { text: 'On, because three clicks is an odd number', correct: false, because: 'That would be right without the rule. The rule refuses every click after the second.' },
      { text: 'On, because the rule refuses the second click', correct: false, because: 'The rule checks the count before the click. At the second click it is still one, so the click is allowed.' },
      { text: 'Off, because the rule refuses every click', correct: false, because: 'The first two clicks are allowed. The switch really does turn on and off again.' },
    ] },
    { id: 'just', kind: 'boolean', objective: 0, prompt: 'Any hook that calls `useReducer` follows the state reducer pattern.', answer: false, because: 'The pattern is about letting the caller change the reducer. A hook can use `useReducer` and keep it entirely to itself.' },
    { id: 'when', kind: 'single', objective: 1, prompt: 'The user clicks, and the hook dispatches an action. When does the caller’s reducer run?', options: [
      { text: 'While React renders the component', correct: true, because: 'Dispatching puts the action in a queue. React runs the reducer when it renders and reaches `useReducer`.' },
      { text: 'Straight away, before the next line of the click handler', correct: false, because: 'This is a common belief. It is why reading the state just after dispatching gives you the old value.' },
      { text: 'After the page has changed', correct: false, because: 'React needs the new state in order to know how to change the page.' },
      { text: 'Before the click handler starts', correct: false, because: 'The click handler is what dispatches the action, so there is nothing to run yet.' },
    ] },
    { id: 'reset', kind: 'spot-bug', objective: 1, prompt: 'Since a page added this rule, its Reset button does nothing. Which line is to blame?', sample: 'mistake-drop-wrong.tsx', line: 8, because: 'Every action except an allowed `toggle` reaches this line, which returns the old state. It should pass other actions to `toggleReducer`.' },
    { id: 'open', kind: 'scenario', objective: 1, prompt: 'Thirty pages share a dropdown hook with a state reducer. Two of them want the menu to stay open after a choice. What do you do?', options: [
      { text: 'Those two pages pass a rule that keeps it open', correct: true, because: 'The exception lives with the pages that need it, and the other pages are not affected.' },
      { text: 'Add a `keepOpen` option to the hook', correct: false, because: 'It would work, but it is how hooks fill up with options that affect each other.' },
      { text: 'Copy the hook for those two pages', correct: false, because: 'The copy would miss every future fix.' },
      { text: 'Open the menu again after it closes', correct: false, because: 'The menu would close and open on the screen, and the hook would not know why.' },
    ] },
    { id: 'actions', kind: 'identify', objective: 2, prompt: 'You are designing a dropdown hook. Which actions would be most useful to callers?', options: [
      { text: '`{ type: "choose"; item: string } | { type: "close" }`', correct: true, because: 'Each says what the user did, and TypeScript knows exactly what comes with it.' },
      { text: '`{ type: string; data: any }`', correct: false, because: 'TypeScript cannot help. A misspelled type or a missing item is found only when it fails.' },
      { text: '`{ type: "setOpenFalseAndItem"; item: string }`', correct: false, because: 'This describes how the hook works inside. If that changes, the name becomes wrong.' },
      { text: '`{ type: "update"; state: DropdownState }`', correct: false, because: 'A caller cannot tell what happened, so it cannot decide whether to allow it.' },
    ] },
    { id: 'rename', kind: 'boolean', objective: 2, prompt: 'Renaming an action in a shared hook can break the pages that use it.', answer: true, because: 'Callers’ rules check for actions by name. Once you let callers see your actions, they are part of your public API.' },
  ],

  challenge: {
    title: 'Let pages set the rules', kind: 'refactor', objective: 1,
    brief: 'Your shop’s `useQuantity` hook controls how many of an item are in the basket. Pages keep asking for exceptions: three at most, or five when the basket is cleared. Let each page bring its own rule.',
    instructions: [
      'Without a rule, the hook works as it does now. It starts at 1, and never goes below zero.',
      '`quantityReducer` takes a state and an action, and returns the next state. It never changes the state it was given.',
      '`useQuantity` accepts a rule. Whatever the rule returns becomes the state.',
      'The rule receives the state before the change, and the action.',
      'If the rule changes between renders, the newest one is used.',
      'Two changes in one click both count.',
    ],
    hints: [
      'The hook changes its state in three places. Which React hook would bring them together?',
      'Start with `quantityReducer`. Move what `add`, `remove` and `clear` do into it, with one case for each action.',
      'Now replace `useState` with `useReducer`. Which of the two reducers should you give it: `quantityReducer`, or the one the caller passed?',
      'Call `useReducer(reducer, { quantity: 1 })`. Then `add` becomes `() => dispatch({ type: "add" })`, and the others follow the same shape.',
    ],
    starter: ['challenge/starter/use-quantity.ts', 'challenge/starter/app.tsx'],
    solution: ['challenge/solution/use-quantity.ts'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'Once every change is an action, the hook itself is almost nothing: it **gives the caller’s reducer to `useReducer`**. With no rule, that reducer is `quantityReducer`, so it behaves as it always did.' },
      { type: 'prose', text: 'Two things come for free. React passes each action the latest state, so two changes in one click both count. And it always uses the reducer from the latest render, so a new rule applies straight away.' },
      { type: 'code', sample: 'challenge/solution/use-quantity.ts', marks: [18, 26] },
    ],
  },

  references: [
    { title: 'React: useReducer', url: 'https://react.dev/reference/react/useReducer' },
    { title: 'React: Extracting state logic into a reducer', url: 'https://react.dev/learn/extracting-state-logic-into-a-reducer' },
    { title: 'Kent C. Dodds: The state reducer pattern with React hooks', url: 'https://kentcdodds.com/blog/the-state-reducer-pattern-with-react-hooks' },
    { title: 'Downshift: useSelect and its stateReducer', url: 'https://www.downshift-js.com/use-select' },
  ],
}
