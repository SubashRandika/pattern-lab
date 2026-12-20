import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'optimistic-updates',
  cast: { square: ['useOptimistic'], circle: ['tick'], triangle: ['shown'], bar: ['tickChore'], ring: ['chores'], frame: ['ChoreList'] },

  recap: {
    idea: '`useOptimistic` shows the real state with the changes that are still on their way. Add a change inside an action. When the action ends, React shows the real state again: what the server kept, or what was there before.',
    sample: 'recap.tsx',
    use: ['Changes that the server nearly always accepts: ticks, likes, new messages', 'Pages that should answer at the tap, while the server takes a moment'],
    avoid: ['What cannot be taken back, such as a payment', 'What only the server decides: show what you know, and “Saving…” for the rest'],
    remember: [
      'Add the change inside `startTransition` or an action. Outside one, nothing shows.',
      'Put the server’s answer in the real state. A refusal leaves it alone, and the change goes back by itself.',
      'Say which change was refused, in an element with `role="alert"`.',
      'Give a new item the id it will keep, so that its row is not made again.',
    ],
  },

  discover: [
    { type: 'prose', text: 'You are building a chores app for a shared flat. Each flatmate ticks off chores and adds new ones on their phone. The server takes 0.8 seconds to answer, decides who does a new chore, and refuses to tick a chore that is someone else’s.' },
    { type: 'evolution', steps: [
      { label: '1. Waiting for the server', note: 'Each tick and each new chore waits for the answer. For almost a second nothing happens, so people tap again. A chore sent twice comes back as **“It is already on the list.”**, about the chore they had just added.', sample: 'chores-1.tsx', marks: [15, 23] },
      { label: '2. Setting it at once, by hand', note: 'The tick shows at once, and the old list goes back when the server says no. But Kofi added “Descale the kettle” while the tick was saving. When the bathroom is refused, **the kettle disappears with it**: the old list did not have it. And a tick that is not saved looks like one that is.', sample: 'chores-2.tsx', marks: [10, 17] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**Waiting feels broken.** A tap that does nothing for a second gets a second tap.',
      '**Going back by hand goes too far.** The old list does not have what changed meanwhile.',
      '**The screen claims too much.** A change that is not saved looks the same as one that is.',
    ] },
    { type: 'prose', text: 'The page should show the change at once, mark it as not saved yet, and fall back to what the server says by itself. How?' },
  ],

  concept: [
    { type: 'prose', text: '`useOptimistic`, from React 19, shows a value that is not true yet. Give it the real state, and it returns what to show. While an action runs, you add the changes you expect. When the action ends, React drops them and shows the real state again.' },
    { type: 'code', sample: 'chores.tsx', marks: [6, 7] },
    { type: 'list', items: [
      '`chores` is the real state: what the server agreed to, and what flatmates added.',
      '`useOptimistic(chores, withChange)` returns `shown`, and `change`, which adds a change.',
      'While an action runs, `shown` is `chores` with every change applied by `withChange`. When it ends, `shown` is `chores` again.',
      'Call `change` inside `startTransition` or an action. Outside one, nothing shows until the server answers, and React says so in the console.',
    ] },
    { type: 'heading', text: 'Falling back by itself' },
    { type: 'table', head: ['The server', 'The action', 'What shows after it'], rows: [
      ['Agrees', 'Puts the server’s chore in `chores`', 'The chore as the server kept it'],
      ['Says no', 'Sets a message, and leaves `chores` alone', 'The chore as it was, and the message'],
      ['Does not answer at all', 'Throws', 'With the `startTransition` of `useTransition`, the nearest error boundary. With the one imported from React, the chore as it was, and an uncaught error'],
    ] },
    { type: 'prose', text: 'Changes from elsewhere join in. When a flatmate’s chore arrives in `chores`, React runs `withChange` again on the new list. Whatever the server then says about your tick, the kettle stays.' },
    { type: 'heading', text: 'Two at once' },
    { type: 'prose', text: 'Each tick and each new chore is an action of its own, and shows at once. React finishes actions that overlap together, though: a chore whose answer has arrived says “Saving…” until the last answer has arrived too.' },
    { type: 'heading', text: 'Mark what is not saved' },
    { type: 'prose', text: '`withChange` marks each change `saving`, and the row says “Saving…” instead of who does the chore. The page knows the title of a new chore, but only the server decides who does it, so the row shows what the page knows, and nothing more. A new chore gets the id it will keep: `crypto.randomUUID()` on the page, sent to the server.' },
    { type: 'code', sample: 'changes.ts', marks: [10, 17] },
    { type: 'heading', text: 'When to be optimistic' },
    { type: 'table', head: ['The change', 'Optimistic?'], rows: [
      ['A tick, a like, a new message: the server nearly always agrees', 'Yes'],
      ['A field that only the server fills in, such as who does a chore, or a price', 'Show what the page knows, and “Saving…” for the rest'],
      ['A change that cannot be taken back, such as a payment or a sent email', 'No. Wait for the answer, and say that you are waiting'],
      ['A change that the server often refuses', 'No. The screen would keep changing its mind'],
    ] },
    { type: 'callout', title: 'Pattern or API?', text: '`useOptimistic` is a **React API** from React 19. Showing what you expect while you wait is a **state technique**: the real state stays the truth, and what is shown is worked out from it.' },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['A page that answers at the tap', 'A change that may still go back, which the page must explain'],
      ['A fall back to the real state, without going back by hand', 'An action for each change, which must update the real state'],
      ['Changes from elsewhere that are never lost', 'A function such as `withChange`, which applies a change to any list'],
    ] },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Actions** runs async functions in transitions, and shows how `useActionState` runs its calls one after another.',
      '**Transitions** explains what a transition is.',
      '**Building Forms** builds the form that adds a chore.',
      '**Error Boundaries** catches an action that fails without an answer.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'One tick', sample: 'tick.tsx',
      notes: [
        { lines: [5, 6], text: '`done` is the truth. `shownDone` is what the checkbox shows: `done`, or the change while it is on its way.' },
        { lines: [9, 10], text: 'The change is added inside the transition, before the `await`, so it shows at once.' },
        { lines: [12, 12], text: 'When the server agrees, the truth changes. When it refuses, nothing does, and the tick goes back by itself.' },
        { lines: [19, 19], text: 'While the two differ, the change is not saved yet.' },
      ],
    },
    {
      stage: 'improved', title: 'A list, and a refusal', sample: 'ticks.tsx',
      notes: [
        { lines: [7, 9], text: 'A reducer: it applies one change to the list, and marks the chore `saving`.' },
        { lines: [20, 23], text: 'The state set after the `await` is wrapped in `startTransition` again, as React’s documentation asks. A refusal sets the message, and leaves the chores alone.' },
      ],
    },
    {
      stage: 'recommended', title: 'Ticks, new chores and flatmates', sample: 'chores.tsx',
      notes: [
        { lines: [7, 7], text: 'The types are named: on its own, `useOptimistic` would take them from `chores`, which has no `saving`.' },
        { lines: [11, 11], text: 'Chores from flatmates go into the real state. `withChange` runs again on them, so nothing is lost.' },
        { lines: [29, 31], text: 'The id is made on the page, so the row keeps its key when it is saved. The field is emptied in the event, at once: a form’s `action` would empty it only when the action ends.' },
        { lines: [42, 46], text: 'The list shows `shown`, and “Saving…” for each change that is still on its way.' },
        { lines: [53, 53], text: 'The message is in an element with `role="alert"` that is always there, so screen readers read each refusal.' },
      ],
    },
    {
      stage: 'typescript', title: 'Typed changes', sample: 'changes.ts',
      notes: [
        { lines: [7, 7], text: 'A union of changes. In `withChange`, TypeScript knows which fields each `type` has.' },
        { lines: [10, 17], text: 'React runs `withChange` again whenever `chores` changes, so it must be pure: it makes a new list, and changes nothing.' },
        { lines: [20, 22], text: '`withSaved` puts the server’s copy in place of the chore, so a ticked chore keeps its place in the list.' },
      ],
    },
    {
      stage: 'real-world', title: 'A chat that sends at once', sample: 'chat.tsx',
      notes: [
        { lines: [12, 12], text: 'The message shows at once, with “Sending…”.' },
        { lines: [14, 18], text: 'When it cannot be sent, what was typed is not thrown away: it goes into the real state, marked as not sent.' },
        { lines: [35, 36], text: 'A message that was not sent offers to send it again, with the same id.' },
      ],
    },
  ],

  playground: {
    files: ['app.tsx', 'chores.tsx', 'changes.ts', 'flat.ts'], entry: 'app.tsx', component: 'App',
    tryThis: [
      'Tick “Clean the bathroom”, then press Kofi’s button before the server answers. What happens to the tick, and to the kettle?',
      'Add two chores quickly. When does the first stop saying “Saving…”?',
      'Add “Take the bins out” again. What does the list show, and for how long?',
      'In `changes.ts`, remove `saving: true` from the tick. How can you now tell a saved tick from one that is on its way?',
    ],
  },

  applications: [
    { title: 'Ticks, likes and stars', why: 'The server nearly always agrees, and a tap that answers at once feels right. A refusal is rare, and the change goes back by itself.' },
    { title: 'Chat and comments', why: 'A message shows at once with “Sending…”. One that fails stays, marked as not sent, so that what was typed is not lost.', sample: 'chat.tsx' },
    { title: 'Lists that several people change', why: 'Shared lists, boards and documents. Changes from others arrive in the real state, and yours are applied on top of them.' },
    { title: 'Renaming and moving', why: 'A renamed file or a card moved to another column shows in its new place at once, and goes back if the server says no.' },
  ],

  mistakes: [
    { title: 'Forgetting the real state', kind: 'implementation', wrong: 'mistake-real-wrong.tsx', right: 'mistake-real-right.tsx', why: 'The server saved “Buy milk”, and the chore disappeared when the action ended. The change was only ever shown: React drops it when the action ends, and `chores` never had the chore. Put the server’s answer in the real state.' },
    { title: 'Optimistic changes in a queue', kind: 'performance', wrong: 'mistake-queue-wrong.tsx', right: 'mistake-queue-right.tsx', why: 'Add two chores quickly, and the second appears only when the first is saved, almost a second later. `useActionState` runs its calls one after another, so the second change waits for the first. Start each change in a transition of its own. The form’s `action` also leaves the typed text in the field until the action ends.' },
    { title: 'A temporary id as the key', kind: 'accessibility', wrong: 'mistake-key-wrong.tsx', right: 'mistake-key-right.tsx', why: 'The new chore is shown as “new-Buy milk”, and the server saves it as “chore-4”. The key changes, so React takes the row off the page and makes a new one: a keyboard user who had moved to the new chore loses their place. Make the id on the page, with `crypto.randomUUID()`, and send it to the server.' },
    { title: 'A refusal without a word', kind: 'assumption', wrong: 'mistake-silent-wrong.tsx', right: 'mistake-silent-right.tsx', why: 'The tick goes back by itself, so it seems that nothing more is needed. But someone who looked away, or uses a screen reader, never learns that the bathroom was not ticked. Say which change was refused, and why, in an element with `role="alert"`.' },
  ],

  assessment: [
    { id: 'overlap', kind: 'predict', objective: 1, prompt: '“Buy milk” is added, and “Buy bread” 0.3 seconds later. The server answers each after 0.8 seconds. What does the row of “Buy milk” say at 0.9 seconds?', sample: 'chores.tsx', options: [
      { text: '“Saving…”', correct: true, because: 'Its answer arrived at 0.8 seconds, but React finishes actions that overlap together. Both saved chores show when the bread’s answer arrives, at 1.1 seconds.' },
      { text: '“Kofi”, the flatmate the server chose', correct: false, because: 'That shows only when the last of the actions that overlap has ended, at 1.1 seconds.' },
      { text: 'Nothing: the row has gone', correct: false, because: 'The change stays until the action ends, and the action then puts the saved chore in `chores`.' },
      { text: '“Saving…” twice, once for each action', correct: false, because: 'Each row shows its own change. The milk’s row has only one.' },
    ] },
    { id: 'outside', kind: 'spot-bug', objective: 0, prompt: 'The checkbox ticks only when the server answers, and React complains in the console. Which line causes it?', sample: 'question-outside.tsx', line: 9, because: 'Line 9 sets the optimistic value outside a transition, so React does not show it, and says so. Wrap the change and the `await` in `startTransition`, as **Actions** shows.' },
    { id: 'back', kind: 'boolean', objective: 1, prompt: 'When the server refuses a tick, the action must put the old value back into the state.', answer: false, because: 'The state never changed. When the action ends, React drops the change, and the tick goes back by itself. The action only says why.' },
    { id: 'kettle', kind: 'single', objective: 1, prompt: 'Your tick of the bathroom is saving. Kofi’s new chore arrives, then the server refuses your tick. What does the list show?', options: [
      { text: 'The bathroom not ticked, and Kofi’s chore', correct: true, because: 'Kofi’s chore is in the real state. Your change was only shown, and it is dropped.' },
      { text: 'The bathroom not ticked, without Kofi’s chore', correct: false, because: 'That happens when the old list is put back by hand. `useOptimistic` falls back to the real state, which has Kofi’s chore.' },
      { text: 'The bathroom ticked, and Kofi’s chore', correct: false, because: 'The server refused, so nothing put the tick in the real state.' },
      { text: 'The bathroom ticked, until the page is reloaded', correct: false, because: 'React drops the change as soon as the action ends.' },
    ] },
    { id: 'pay', kind: 'scenario', objective: 2, prompt: 'A “Pay rent” button sends the payment to the bank, which takes 3 seconds. Should the page say “Paid” at once?', options: [
      { text: 'No. Wait for the bank’s answer, and say that the payment is on its way', correct: true, because: 'A payment cannot be taken back, so “Paid” must be true. Show that the page is waiting, for example with `isPending`.' },
      { text: 'Yes, with `useOptimistic`, and “Not paid” if the bank refuses', correct: false, because: 'Someone may leave the page believing that the rent is paid. Be optimistic only about what can be taken back.' },
      { text: 'Yes, and reload the page if the bank refuses', correct: false, because: 'The person may have left by then, and nothing tells them.' },
      { text: 'No, and show nothing until the answer comes', correct: false, because: 'Waiting is right, but the page should say what it is waiting for.' },
    ] },
    { id: 'id', kind: 'identify', objective: 2, prompt: 'Which id should a new chore have while it is saving?', options: [
      { text: 'The id it will keep, made on the page with `crypto.randomUUID()` and sent to the server', correct: true, because: 'The key stays the same when the saved chore takes its place, so React keeps the row.' },
      { text: 'A temporary id, such as “new-Buy milk”, until the server sends its own', correct: false, because: 'The key changes when the server’s chore arrives, and React makes the row again.' },
      { text: 'Its place in the list', correct: false, because: 'Places change when chores are added or removed, so React would mix up the rows.' },
      { text: 'None: the server gives it one later', correct: false, because: 'React needs a key for each row, and the change needs an id to find its chore.' },
    ] },
    { id: 'queue', kind: 'single', objective: 0, prompt: 'With `useActionState`, the second new chore appears only when the first is saved. Why?', options: [
      { text: '`useActionState` runs its calls one after another, so the second change is added only when its call starts', correct: true, because: 'The change is added inside the call, which waits in the queue. Start each change in a transition of its own.' },
      { text: '`useOptimistic` shows one change at a time', correct: false, because: 'It shows every change of the actions that are running.' },
      { text: 'The server answers one request at a time', correct: false, because: 'The second request has not been sent yet: its call waits in the queue.' },
      { text: 'React shows changes only after the form has rendered once', correct: false, because: 'The first change shows at once, so that is not the reason.' },
    ] },
  ],

  challenge: {
    title: 'A chores list that answers at once', kind: 'refactor', objective: 1,
    brief: 'The chores list waits for the server before it shows anything. A tap does nothing for almost a second, so flatmates tap again, and a refused tick says only “It is Sam’s turn this week.”, without saying which chore. Make it optimistic with `useOptimistic`, and let the real state decide what stays when each action ends.',
    instructions: [
      'A tick and a new chore show at once. A chore that is not saved yet says “Saving…”.',
      'When the server agrees, show the chore as the server kept it: it decides who does a new chore.',
      'Chores that flatmates add while yours are saving appear, and stay whatever the server says about yours.',
      'When the server refuses, the change goes back, and an element with `role="alert"` names the chore and says why.',
      'Two new chores added quickly both show at once.',
      'Keep `createChoreList(server)`, the checkbox labels, the field, the button and the texts. The checks give it a server of their own.',
    ],
    hints: [
      'Keep `chores` as the real state, add `const [shown, change] = useOptimistic<Shown[], Change>(chores, withChange)`, and render `shown`.',
      'Write `withChange(chores, change)` for two kinds of change, a tick and a new chore. Mark the chore `saving: true`, and show “Saving…” for it.',
      'In `tick` and `add`, call `change(…)` inside `startTransition(async () => { … })`, then `await` the server.',
      'Make the id of a new chore with `crypto.randomUUID()`, and pass it to `server.addChore`. After the `await`, put the answer in `chores` inside `startTransition`, or set a message that names the chore.',
    ],
    starter: ['challenge/starter/chore-list.tsx', 'challenge/starter/app.tsx'],
    solution: ['challenge/solution/chore-list.tsx'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'The real state is what the server agreed to and what flatmates added. `useOptimistic` shows it with the changes that are still on their way, marked “Saving…”.' },
      { type: 'code', sample: 'challenge/solution/chore-list.tsx', marks: [26, 31] },
      { type: 'prose', text: 'Each change starts in a transition of its own, so two show at once. The answer goes into the real state. A refusal only sets the message, and the change goes back by itself.' },
      { type: 'code', sample: 'challenge/solution/chore-list.tsx', marks: [33, 45] },
    ],
  },

  references: [
    { title: 'React: useOptimistic', url: 'https://react.dev/reference/react/useOptimistic' },
    { title: 'React: startTransition', url: 'https://react.dev/reference/react/startTransition' },
    { title: 'React: useTransition', url: 'https://react.dev/reference/react/useTransition' },
    { title: 'React 19', url: 'https://react.dev/blog/2024/12/05/react-19' },
    { title: 'MDN: Crypto.randomUUID()', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Crypto/randomUUID' },
  ],
}
