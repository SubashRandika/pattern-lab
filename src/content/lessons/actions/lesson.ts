import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'actions',
  cast: { square: ['useActionState'], circle: ['renameAction'], triangle: ['isPending'], bar: ['renameChannel'], ring: ['state'], frame: ['RenameForm'] },

  recap: {
    idea: 'An action is a function that React runs in a transition. `useActionState` runs it one call at a time, keeps what it returns as `state`, and says with `isPending` whether it is still running.',
    sample: 'recap.tsx',
    use: ['Forms and buttons that ask a server and wait for its answer', 'Changes whose answer may be no, such as a name that is taken'],
    avoid: ['Calling the action outside a transition: pass it to `action`, or call it in `startTransition`', 'Throwing answers that you expect: return them as state'],
    remember: [
      'Calls run one after another, and the last answer wins.',
      '`isPending` stays true until the last call has finished.',
      'A form empties its fields after the action: `defaultValue` from the state keeps what was typed.',
      'An error that you did not expect goes to the nearest error boundary.',
    ],
  },

  discover: [
    { type: 'prose', text: 'You are building a team chat. A form renames a channel. The server takes a moment, says no when the name is taken, and takes longer for longer names.' },
    { type: 'evolution', steps: [
      { label: '1. Saving by hand', note: 'Four pieces of state: the name, what is typed, whether it is saving, and the error. A `try` and a `finally` keep them in step, for **one** rename at a time.', sample: 'rename-1.tsx', marks: [5, 8] },
      { label: '2. Two quick renames', note: 'Rename to “design-team”, then quickly to “design”. The shorter name is answered first, then the older answer arrives and wins: the channel ends as **#design-team**. And “Saving…” disappears with the first answer, although the other is still on its way.', sample: 'rename-1.tsx', marks: [15, 19] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**Every form repeats the same flags.** Saving, the error and the answer are written again for each form.',
      '**Answers arrive in any order.** Two requests that cross leave the page with the older answer.',
      '**One flag for many requests is wrong.** It goes false with the first answer.',
    ] },
    { type: 'prose', text: 'The form should send, wait and show the answer, in order, without flags written by hand. How?' },
  ],

  concept: [
    { type: 'prose', text: 'An **action** is a function that React runs in a transition. Since React 19, it may be async: React counts the transition as running until the function has finished. **Building Forms** showed that a form’s `action` can be a function. `useActionState` goes further: it keeps what the function returns.' },
    { type: 'code', sample: 'rename.tsx', marks: [6, 14] },
    { type: 'list', items: [
      '`renameAction` receives the last `state` and the form’s data, and returns the next state.',
      '`useActionState` returns that `state`, a function to pass to the form, and `isPending`.',
      'Calls run **one after another**. A second rename waits for the first, so the answers cannot cross. React shows the result once the last call has finished.',
      '`isPending` is true from the first call until the last one has finished.',
    ] },
    { type: 'heading', text: 'Answers and errors' },
    { type: 'table', head: ['What happens', 'What the action does'], rows: [
      ['The server agrees', 'Returns the new state'],
      ['The server says no, such as a name that is taken', 'Returns the answer as state, and the form shows it'],
      ['Something nobody expected, such as a server that does not answer', 'Lets the error leave: the nearest error boundary shows it'],
    ] },
    { type: 'prose', text: 'After the action, React empties the form’s fields, also when the answer was no. Return what was typed in the state, and give the field `defaultValue` from it.' },
    { type: 'heading', text: 'Buttons and other calls' },
    { type: 'prose', text: 'A form calls the action in a transition by itself. Anywhere else, call it inside `startTransition`. Outside a transition, the action still runs, but `isPending` never becomes true, and React says so in the console. For a button that is not part of a form, `useTransition` gives `isPending` and a `startTransition` that accepts an async function. React’s documentation asks for state set after an `await` to be wrapped in `startTransition` again.' },
    { type: 'code', sample: 'mute.tsx', marks: [8, 13] },
    { type: 'callout', title: 'Pattern or API?', text: '`useActionState`, `useTransition` and async functions in `startTransition` are **React APIs**, from React 19. A form’s `action` comes from **React DOM**. In Next.js, the function can also run on the server; the form works the same way.' },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['No flags for saving and errors', 'An action shaped as `(previous, data) => next state`'],
      ['Requests that cannot cross', 'Calls of one form wait for each other'],
      ['`isPending` that covers every call', 'Fields that empty themselves, unless the state keeps what was typed'],
    ] },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Building Forms** builds forms with state and events, and introduces a function as a form’s `action`.',
      '**Error Boundaries** catches the errors that an action does not expect.',
      '**Effects** loads data when a component appears. An action runs when the person asks for something.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'A form with useActionState', sample: 'basic.tsx',
      notes: [
        { lines: [5, 8], text: 'The action receives the current name and the form’s data, and returns the next name.' },
        { lines: [11, 11], text: 'The form calls `rename` in a transition, with its data.' },
      ],
    },
    {
      stage: 'improved', title: 'A button with useTransition', sample: 'mute.tsx',
      notes: [
        { lines: [6, 6], text: '`useTransition` gives `isPending` and a `startTransition` that accepts an async function.' },
        { lines: [9, 12], text: 'The state set after `await` is wrapped in `startTransition` again, as React’s documentation asks.' },
      ],
    },
    {
      stage: 'recommended', title: 'Answers, typing and saving', sample: 'rename.tsx',
      notes: [
        { lines: [9, 10], text: 'A taken name is an answer, returned as state with what was typed. Only a new name changes the heading.' },
        { lines: [19, 19], text: '`defaultValue` from the state: when the form empties itself after a no, the field gets the typed name back.' },
        { lines: [21, 22], text: 'The status line is always there, and only its text changes, so screen readers read “Saving…”. The answer is in `role="alert"`.' },
      ],
    },
    {
      stage: 'typescript', title: 'A typed answer', sample: 'channels.ts',
      notes: [
        { lines: [1, 1], text: 'The answer is a union. After `if (!result.ok)`, TypeScript knows that `error` is there, and after it, that `name` is.' },
        { lines: [10, 10], text: 'An error that nobody expects is thrown, not returned. The action lets it through to the error boundary.' },
      ],
    },
    {
      stage: 'real-world', title: 'Channel settings', sample: 'settings.tsx',
      notes: [
        { lines: [5, 5], text: 'Each form has its own `useActionState`, its own state and its own “Saving…”.' },
        { lines: [20, 22], text: 'An action may return the server’s promise directly: the topic the server kept becomes the state.' },
      ],
    },
  ],

  playground: {
    files: ['rename.tsx', 'channels.ts'], entry: 'rename.tsx', component: 'RenameForm',
    tryThis: [
      'Rename to “design-team”, then at once to “design”. Which name does the channel end with?',
      'Rename to “random”. Then remove `defaultValue={state.typed}` and try again. What happens to the field?',
      'Rename to a name longer than twenty letters. Then wrap the form in an error boundary of your own.',
      'Replace `return { ...previous, error: result.error, typed }` with `throw new Error(result.error)`, and rename to “random”.',
    ],
  },

  applications: [
    { title: 'Settings forms', why: 'Each form sends one change and waits for the answer, with its own “Saving…” and its own errors.', sample: 'settings.tsx' },
    { title: 'Buttons that change something', why: 'Like, follow, mute and archive: `useTransition` shows that the click is being handled, without a flag.' },
    { title: 'Answers that may be no', why: 'Sign-up with a taken name, a coupon that has run out, a seat that someone else booked. The answer is state, shown next to what was typed.' },
    { title: 'Next.js forms', why: 'The same form and the same `useActionState` work when the function runs on the server.' },
  ],

  mistakes: [
    { title: 'Throwing an answer you expect', kind: 'implementation', wrong: 'mistake-thrown-wrong.tsx', right: 'mistake-thrown-right.tsx', why: 'A taken name is a normal answer. Thrown, it leaves the action like an error that nobody expected: the nearest error boundary replaces the whole form, and what was typed is lost. Return it as state, and keep throwing for what you did not expect.' },
    { title: 'A form that forgets what was typed', kind: 'implementation', wrong: 'mistake-typed-wrong.tsx', right: 'mistake-typed-right.tsx', why: 'After the action, React empties the form’s fields, also when the name was taken. The person reads the answer, and has to type the name again. Return what was typed in the state, and give the field `defaultValue` from it.' },
    { title: 'Calling the action outside a transition', kind: 'assumption', wrong: 'mistake-outside-wrong.tsx', right: 'mistake-outside-right.tsx', why: '`rename` is called in `onSubmit`, outside a transition. The rename still works, but `isPending` never becomes true, so nothing says “Saving…”, and React says so in the console. Call it inside `startTransition`, or pass it to the form’s `action`.' },
    { title: 'A saving message nobody hears', kind: 'accessibility', wrong: 'mistake-silent-wrong.tsx', right: 'mistake-silent-right.tsx', why: '“Saving…” appears as a new paragraph, which screen readers do not read out. Keep an element with `role="status"` on the page from the start, and change only its text.' },
  ],

  assessment: [
    { id: 'order', kind: 'predict', objective: 2, prompt: 'Rename to “design-team”, then to “design” before the first answer. “design-team” takes the server longer. What does the heading say at the end?', sample: 'question-order.tsx', options: [
      { text: '#design', correct: true, because: '`useActionState` runs the calls one after another. “design” is renamed last, so its answer is the last state.' },
      { text: '#design-team', correct: false, because: 'That happens when both requests run at once and the slower one arrives last. Here the second waits for the first.' },
      { text: '#general', correct: false, because: 'Both names are free, so both renames succeed.' },
      { text: '#design, then #design-team', correct: false, because: 'The answers cannot cross: the second call starts after the first has finished.' },
    ] },
    { id: 'outside', kind: 'spot-bug', objective: 0, prompt: 'The button never says “Saving…”, and React complains in the console. Which line causes it?', sample: 'question-outside.tsx', line: 7, because: 'Line 7 calls the action outside a transition, so `isPending` is never updated. Call `toggle` inside `startTransition`.' },
    { id: 'throw', kind: 'boolean', objective: 1, prompt: 'An answer such as “That name is taken” should be thrown from the action, so that an error boundary shows it.', answer: false, because: 'It is an answer you expect. Return it as state and show it next to the field. A thrown error replaces the whole form with the boundary’s fallback.' },
    { id: 'pending', kind: 'boolean', objective: 2, prompt: 'With two calls of `useActionState` queued, `isPending` becomes false as soon as the first one has finished.', answer: false, because: 'It stays true until the last call has finished.' },
    { id: 'typed', kind: 'single', objective: 1, prompt: 'After a name is taken, the field is empty. What keeps what was typed?', options: [
      { text: 'Return the typed name in the state, and give the field `defaultValue` from it', correct: true, because: 'React empties the form after the action, and the field then gets its default value: the typed name.' },
      { text: '`event.preventDefault()` in the action', correct: false, because: 'The action receives the form’s data, not an event.' },
      { text: 'A `value` on the field, without `onChange`', correct: false, because: 'React makes such a field read only: nobody could type in it.' },
      { text: 'Throwing the answer, so that the form does not finish', correct: false, because: 'The error boundary replaces the whole form, field and all.' },
    ] },
    { id: 'like', kind: 'scenario', objective: 0, prompt: 'A like button, not in a form, sends a like to the server and should show that it is busy. What fits?', options: [
      { text: '`useTransition`, an async function in `startTransition`, and `isPending`', correct: true, because: 'The transition lasts until the function has finished, and `isPending` says so.' },
      { text: 'An effect that watches a `liked` flag and sends the like', correct: false, because: 'The like is a reaction to a click, so it belongs in the event, not in an effect.' },
      { text: 'Calling the function from `useActionState` in `onClick`, without `startTransition`', correct: false, because: 'Outside a transition, `isPending` is never updated.' },
      { text: 'A timer that clears a busy flag after a second', correct: false, because: 'The server may take longer, or less. The flag would lie.' },
    ] },
    { id: 'unexpected', kind: 'single', objective: 1, prompt: 'Where does an error that nobody expected, thrown in `renameAction`, go?', options: [
      { text: 'To the nearest error boundary', correct: true, because: 'React passes it to the nearest error boundary above the component that uses the action.' },
      { text: 'Into `state`, as the next state', correct: false, because: 'Only what the action returns becomes the state.' },
      { text: 'Nowhere: React ignores it', correct: false, because: 'React does not hide errors from actions.' },
      { text: 'To an `onError` prop of the form', correct: false, because: 'Forms have no such prop.' },
    ] },
  ],

  challenge: {
    title: 'A rename that keeps up', kind: 'refactor', objective: 0,
    brief: 'The rename form of the team chat keeps its saving flag, its error and its answer by hand. Two quick renames end with the older name, “Saving…” stops too early and says nothing to a screen reader, and an error that nobody expected is hidden as “Something went wrong.”. Rewrite it with `useActionState`.',
    instructions: [
      'While the server works, an element with `role="status"` says “Saving…”, until the last rename has finished.',
      'When the server agrees, the heading shows the new name.',
      'When a name is taken, show the server’s answer in `role="alert"`, and keep what was typed in the field.',
      'Two quick renames end with the last one.',
      'Let an error that you do not expect leave the action: the checks put an error boundary around the form.',
      'Keep `createRenameForm(renameChannel)`, the field, the button and the texts. The checks give it a server of their own.',
    ],
    hints: [
      'The four `useState` calls become one `useActionState`, and the form gets `action` instead of `onSubmit`.',
      'Write the action as `(previous, form) => next state`. Read the name with `form.get(\'name\')`.',
      'Return `{ ...previous, error: result.error, typed }` when the name is taken, and give the field `defaultValue={state.typed}`.',
      'Remove the `try` and `catch`: an error you do not expect should reach the boundary. Show “Saving…” from `isPending`, in a `role="status"` element that is always there.',
    ],
    starter: ['challenge/starter/rename-form.tsx', 'challenge/starter/app.tsx'],
    solution: ['challenge/solution/rename-form.tsx'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'One action replaces the four pieces of state. It returns a new name, or the server’s answer with what was typed. It does not catch errors, so one that nobody expected reaches the boundary.' },
      { type: 'code', sample: 'challenge/solution/rename-form.tsx', marks: [7, 12] },
      { type: 'prose', text: '`useActionState` runs the renames one after another, so the last one wins, and `isPending` lasts until it has finished. The field gets back what was typed.' },
      { type: 'code', sample: 'challenge/solution/rename-form.tsx', marks: [15, 22] },
    ],
  },

  references: [
    { title: 'React: useActionState', url: 'https://react.dev/reference/react/useActionState' },
    { title: 'React: useTransition', url: 'https://react.dev/reference/react/useTransition' },
    { title: 'React DOM: <form>', url: 'https://react.dev/reference/react-dom/components/form' },
    { title: 'React 19', url: 'https://react.dev/blog/2024/12/05/react-19' },
    { title: 'Next.js: Forms', url: 'https://nextjs.org/docs/app/guides/forms' },
  ],
}
