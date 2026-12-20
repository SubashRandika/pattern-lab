import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'activity',
  cast: { frame: ['SupportDesk'], square: ['Activity'], circle: ['Conversation'], ring: ['draft'], triangle: ['connect'] },

  recap: {
    idea: '`Activity` hides a part without removing it. Hidden, the part keeps its state and its DOM, its effects are cleaned up, and React renders it only after everything visible.',
    sample: 'recap.tsx',
    use: ['Tabs and panels the user comes back to', 'A form or a reply half written in another view', 'Preparing the view the user will probably open next'],
    avoid: ['Parts that must keep working while hidden, such as a timer or a count', 'Parts that will not come back, such as a closed conversation', 'Parts that should start afresh each time, such as a new dialog'],
    remember: [
      'Hidden: state and DOM kept, effects cleaned up, rendered after what is visible.',
      'Shown again, the effects run again. Write cleanups that undo everything.',
      'Keep what must go on while hidden outside the `Activity`.',
      'Remove what will not come back.',
    ],
  },

  discover: [
    { type: 'prose', text: 'You are building a support desk. An agent has a tab for each open conversation. Each `Conversation` has a reply being written, and a live connection that shows when the customer is typing. Agents switch between tabs all day.' },
    { type: 'evolution', steps: [
      { label: '1. Show only the open tab', note: 'The desk renders the conversation in view and leaves the others out. Switching to Jonas and back to Amara **throws away the reply** the agent was writing to her.', sample: 'desk-1.tsx', marks: [13, 13] },
      { label: '2. Hide the others', note: 'All three are rendered, and the attribute `hidden` hides two. The replies are kept. But **every conversation keeps its connection open**, also those nobody looks at, and React renders all of them each time the desk changes, as if they were on screen.', sample: 'desk-2.tsx', marks: [12, 16] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**State or quiet, not both.** Leaving a part out stops its effects and loses its state. Hiding it with CSS keeps the state and keeps everything running.',
      '**More tabs, more work.** Agents keep ten conversations open: ten connections, and ten conversations rendered each time the desk changes.',
      '**Lifting the state is not enough.** Moving each reply up to the desk saves the text, but every other piece of state, and the history already loaded, would have to move too.',
    ] },
    { type: 'prose', text: 'How does a part stay as it was, without working while nobody sees it?' },
  ],

  concept: [
    { type: 'prose', text: '`Activity` shows or hides the part inside it, without removing it. Its `mode` is `visible` or `hidden`. It came with React 19.2.' },
    { type: 'list', items: [
      '**Left out**, the part loses its state and its DOM, and its effects are cleaned up. Shown again, it starts from the start.',
      '**Hidden with `hidden`**, it keeps its state and its DOM, its effects keep running, and it renders with everything else.',
      '**In a hidden `Activity`**, it keeps its state and its DOM, its effects are cleaned up, and it renders after everything visible. Shown again, it is as it was, and its effects start again.',
    ] },
    { type: 'heading', text: 'What hidden means' },
    { type: 'list', items: [
      '**The DOM stays.** React gives the part’s outer element `display: none !important`. The elements stay, with the text in a field.',
      '**The state stays.** The `draft` is there when the agent comes back.',
      '**The effects are cleaned up.** Each cleanup runs, as if the part had been removed: `connect` closes the connection. When the part is shown, the effects run again.',
      '**It still renders, later.** When its props change, or its parent renders, React renders a hidden part too, but only once everything visible is done. Its effects do not run.',
    ] },
    { type: 'code', sample: 'basic.tsx', marks: [13, 15] },
    { type: 'heading', text: 'Effects that clean up after themselves' },
    { type: 'prose', text: 'Hiding a part is like removing it, and showing it again is like adding it. So each effect must undo all it did in its cleanup. `Conversation` closes the connection and clears “is typing”, which would otherwise be stale when the agent comes back. Strict Mode already checks this in development, by running each effect twice.' },
    { type: 'code', sample: 'conversation.tsx', marks: [8, 14] },
    { type: 'heading', text: 'Preparing what comes next' },
    { type: 'prose', text: 'A part that starts hidden is rendered without its effects. React does that after everything visible is finished, its data included, so preparing never slows down what the user sees. The next conversation in the queue loads its history while the agent works on the current one, and appears at once when they take it. A hidden part that waits for data does not make a boundary around the `Activity` show its fallback.' },
    { type: 'heading', text: 'When not to use it' },
    { type: 'list', items: [
      '**Work that must go on while hidden**, such as a call timer or a count of new messages, stops with the effects. Keep it outside the `Activity`, or count from a start time kept in state.',
      '**Parts that will not come back**, such as a closed conversation, still take memory and still render. Remove them.',
      '**Parts that should start afresh**, such as a dialog for a new message, are better left out.',
    ] },
    { type: 'callout', title: 'Pattern or API?', text: '`Activity` is a **React API**, from React 19.2, checked here with React 19.3. Keeping hidden tabs as they were is a way to use it.' },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['Tabs that come back as they were, with all their state', 'Memory for every hidden part'],
      ['No effects running for parts nobody sees', 'Effects whose cleanups undo everything'],
      ['The next view prepared without slowing down this one', 'Work that must go on while hidden, which has to live outside'],
    ] },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Conditional Rendering** leaves a part out, or hides it with `hidden`.',
      '**Where State Lives** keeps a value for longer by moving it up to a part that stays.',
      '**Effects** run after rendering, and clean up after themselves.',
      '**View Transitions** animates a part as it appears or goes.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'A hidden tab', sample: 'basic.tsx',
      notes: [
        { lines: [13, 13], text: 'Every conversation has its `Activity`. Only the open one is visible.' },
        { lines: [14, 14], text: 'The `Conversation` itself does not change.' },
      ],
    },
    {
      stage: 'improved', title: 'Cleanups that undo everything', sample: 'conversation.tsx',
      notes: [
        { lines: [8, 9], text: 'The effect opens a live connection while the conversation is shown.' },
        { lines: [10, 13], text: 'The cleanup closes it and clears “is typing”, so a conversation shown again starts with neither.' },
        { lines: [21, 21], text: 'The `draft` is state, so a hidden conversation keeps it.' },
      ],
    },
    {
      stage: 'recommended', title: 'Closed means removed', sample: 'desk.tsx',
      notes: [
        { lines: [9, 14], text: 'Closing removes the conversation from the list. It will not come back, so nothing keeps it.' },
        { lines: [26, 30], text: 'Every open conversation has its `Activity`, and keeps its state while the agent is elsewhere.' },
      ],
    },
    {
      stage: 'typescript', title: 'A typed connection', sample: 'desk-data.ts',
      notes: [
        { lines: [15, 15], text: '`connect` returns the function that closes the connection, which is the cleanup an effect returns.' },
        { lines: [22, 25], text: 'Closing counts down the open connections, so a test can check that hidden conversations hold none.' },
      ],
    },
    {
      stage: 'real-world', title: 'The next conversation, prepared', sample: 'queue.tsx',
      notes: [
        { lines: [11, 11], text: 'The queue renders the conversation in hand and the next one.' },
        { lines: [17, 17], text: 'The next one is hidden. React renders it, and starts loading its history, once the visible one is done.' },
        { lines: [20, 22], text: 'Its own boundary: taken before its history has arrived, it says that it is loading.' },
      ],
    },
  ],

  playground: {
    files: ['desk.tsx', 'conversation.tsx', 'desk-data.ts'], entry: 'desk.tsx', component: 'SupportDesk',
    tryThis: [
      'Write a reply to Amara, open Mei, and come back. What is kept?',
      'In `conversation.tsx`, add a `console.log` in the effect and in its cleanup. What does the console show when you switch tabs?',
      'In `desk.tsx`, render only the open conversation, without `Activity`. What happens to a reply now?',
    ],
  },

  mistakes: [
    { title: 'Closed, but kept', kind: 'performance', wrong: 'mistake-closed-wrong.tsx', right: 'mistake-closed-right.tsx', why: 'Closing hides Jonas’s conversation instead of removing it. It stays in the page with his reply, renders again with the desk, and can never be seen again. Keep hidden what the agent will come back to. Remove what is closed.' },
    { title: 'A timer that stops', kind: 'assumption', wrong: 'mistake-timer-wrong.tsx', right: 'mistake-timer-right.tsx', why: 'The call has lasted 8 seconds, and the timer says 3: its interval is an effect, and it stopped while the tab was hidden. Keep the start time in state, which a hidden part keeps, and count from it. Work that must go on while hidden belongs outside the `Activity`.' },
    { title: 'A greeting sent again', kind: 'implementation', wrong: 'mistake-joined-wrong.tsx', right: 'mistake-joined-right.tsx', why: 'Every time the agent comes back to Amara, she is told again that an agent has joined: the effect runs each time the conversation is shown. Something that should happen once, because the user did something, belongs in the event: here, the first click on her tab.' },
  ],

  assessment: [
    { id: 'reply', kind: 'predict', objective: 0, prompt: 'The agent types “On its way” to Amara, opens Mei, then opens Amara again. What does Amara’s reply show?', sample: 'basic.tsx', options: [
      { text: '“On its way”', correct: true, because: 'A hidden `Activity` keeps the state and the DOM of the part inside it.' },
      { text: 'Nothing: the reply starts empty', correct: false, because: 'That happens when the conversation is left out. Here it was only hidden.' },
      { text: '“On its way”, but only if the reply was moved up to the desk', correct: false, because: 'The `draft` can stay in `Conversation`. `Activity` keeps it there.' },
      { text: 'Mei’s reply', correct: false, because: 'Each conversation has its own `Activity` and its own state, under its own key.' },
    ] },
    { id: 'connection', kind: 'boolean', objective: 1, prompt: 'While a conversation is hidden in an `Activity`, its live connection stays open.', answer: false, because: 'Hiding runs the cleanups of the effects, so `connect` closes it. The effect opens a new one when the conversation is shown again.' },
    { id: 'count', kind: 'spot-bug', objective: 2, prompt: 'Each `Conversation` is in an `Activity`. The desk counts how often each customer starts typing, through `onTyped`, and the counts stop for the tabs the agent is not looking at. Which line causes it?', sample: 'question-unread.tsx', line: 7, because: 'Line 7 connects in an effect of the conversation, and hiding cleans the effect up, so a hidden conversation hears nothing. What must work while hidden belongs outside the `Activity`, in the desk.' },
    { id: 'dom', kind: 'single', objective: 0, prompt: 'What does React do with the DOM of a part in a hidden `Activity`?', options: [
      { text: 'It keeps it, and gives the outer element `display: none !important`', correct: true, because: 'So the elements, and the text in a field, are still there when the part is shown.' },
      { text: 'It removes it, and builds it again from the state when the part is shown', correct: false, because: 'React keeps the elements, and only hides them.' },
      { text: 'It moves it outside the page', correct: false, because: 'The DOM stays where it is, with `display: none`.' },
      { text: 'It leaves it as it is, and only stops the effects', correct: false, because: 'It also hides the part, with `display: none !important`.' },
    ] },
    { id: 'next', kind: 'scenario', objective: 2, prompt: 'The next conversation in the queue should be ready when the agent takes it, without slowing down the one in hand. What do you write?', options: [
      { text: 'Render the next one in a hidden `Activity`, with its own `Suspense` boundary', correct: true, because: 'React renders it, and starts loading what it reads, once everything visible is done. Taken early, it shows its own loading message.' },
      { text: 'Render it off screen with CSS', correct: false, because: 'Then it renders with everything else, as if it were visible, and its effects run.' },
      { text: 'Load its history in an effect of the hidden conversation', correct: false, because: 'A hidden part runs no effects, so the history would not load.' },
      { text: 'Load its history when the agent clicks “Take the next conversation”', correct: false, because: 'Then the agent waits for it every time.' },
    ] },
    { id: 'suits', kind: 'identify', objective: 2, prompt: 'Which of these suits a hidden `Activity`?', options: [
      { text: 'A tab with a half-written reply that the agent will come back to', correct: true, because: 'It keeps the reply and the DOM, and stops its effects while hidden.' },
      { text: 'A conversation the agent has closed for good', correct: false, because: 'It would never be seen again. Remove it.' },
      { text: 'A dialog for a new message, which should start empty each time', correct: false, because: 'Leave it out when it is closed, so it starts afresh.' },
      { text: 'A call timer that must keep counting while the agent is elsewhere', correct: false, because: 'Its interval stops with the effects. Keep it outside, or count from a start time.' },
    ] },
    { id: 'fallback', kind: 'boolean', objective: 0, prompt: 'A hidden part that waits for data makes the nearest `Suspense` boundary around its `Activity` show its fallback.', answer: false, because: 'It does not: what is visible stays. Give the hidden part a boundary of its own for the moment it is shown.' },
  ],

  references: [
    { title: 'React: Activity', url: 'https://react.dev/reference/react/Activity' },
    { title: 'React 19.2', url: 'https://react.dev/blog/2025/10/01/react-19-2' },
    { title: 'React: Synchronizing with Effects', url: 'https://react.dev/learn/synchronizing-with-effects' },
    { title: 'React: Preserving and Resetting State', url: 'https://react.dev/learn/preserving-and-resetting-state' },
  ],
}
