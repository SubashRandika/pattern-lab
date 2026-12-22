import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'state-machines',
  cast: { frame: ['SubmitFilm'], square: ['submission'], ring: ['state'], circle: ['upload'], triangle: ['review'], bar: ['send'] },

  recap: {
    idea: 'List the states of a part, and the events each one takes. Every other event is refused, and changes nothing. The work of a state starts when the state begins, and stops when it ends.',
    sample: 'recap.tsx',
    use: ['Events from outside: timers, the network, the browser', 'An event that means something else, or nothing, in another state'],
    avoid: ['Every event taken in every state: a `status` is enough', 'A library for three states and no rules'],
    remember: [
      'Ask for the state first, then for the event.',
      'A refused event returns the very same state.',
      'The effect for the work of a state depends only on what starts it.',
    ],
  },

  discover: [
    { type: 'prose', text: 'A short-film festival takes its films online. A film can be 2 GB, so sending it takes twenty minutes. Film-makers pause it to make a call, the Wi-Fi drops, and they try again. When the film has arrived, the festival checks it. The page already has one `status`, as Structuring State teaches, and still goes wrong.' },
    { type: 'evolution', steps: [
      { label: '1. One status', note: 'Pause stops the upload, but the part that was already on its way arrives a moment later, and **its report sets the status back to “uploading”**. The page says it is sending, and nothing is sent. The error of the first try also stays under the second, and while the festival checks the film, Try again is still there and sends it again.', sample: 'submit-1.tsx', marks: [16, 18] },
      { label: '2. A check in every handler', note: 'Now each handler asks whether it may act. The reports were made in an earlier render, so they read the status from a ref. Pause works. But **the rules are spread over seven places**, every new button needs its own, and the old error still shows.', sample: 'submit-2.tsx', marks: [18, 29] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**Events arrive whenever they like.** Reports, failures and answers come from the network, also after the person has moved on.',
      '**A status names the states, and nothing more.** Which events each one takes is written again in every handler.',
      '**Data outlives its moment.** The error of one try is still in state during the next.',
      '**Work is started in one place and stopped in others.** Every way out of “uploading” must remember to stop the upload.',
    ] },
    { type: 'prose', text: 'How do you say, in one place, what each state takes, and keep everything else out?' },
  ],

  concept: [
    { type: 'prose', text: 'A **state machine** is a list of states, and for each state the events it takes and where each one leads. Any other event is **refused**: the state stays as it is. The whole upload fits in a table.' },
    { type: 'code', sample: 'table.ts', marks: [5, 12] },
    { type: 'heading', text: 'Ask for the state first' },
    { type: 'prose', text: 'With data, the table becomes a reducer, as Reducers shows. Its order is what makes it a machine: first the state, then the event. `submission` gets `progress` in `uploading` and in `paused`, and nowhere else. In `paused` a report counts, and the film stays paused. In `choosing`, a late report is refused.' },
    { type: 'code', sample: 'submission.ts', marks: [17, 50] },
    { type: 'heading', text: 'Data that belongs to a state' },
    { type: 'prose', text: 'Each state has its own data. Only `failed` has an error, and a new try makes a new `state` without one, so an old error cannot be shown. TypeScript knows it too: in `uploading`, `state.error` does not exist. A rule on a change, such as three tries at most, is called a **guard**.' },
    { type: 'heading', text: 'Work that belongs to a state' },
    { type: 'prose', text: 'The upload is the work of `uploading`. An effect starts it when that state begins, and its cleanup stops it when the state ends, by Pause, Cancel, a failure, or because the page has gone. The effect depends on the state’s name and on where the upload starts, so a report, which changes only `sent`, does not start it again. Strict Mode runs effects twice only when a component first appears, so an upload that starts in a later state starts once.' },
    { type: 'heading', text: 'What a refused event costs' },
    { type: 'prose', text: 'With `useReducer`, a refused event still makes React run the component once more. It finds the same state, and stops there: nothing below it runs, and no effect runs. That is cheap, and the page stays right.' },
    { type: 'callout', title: 'Do you need one?', text: 'If every event is taken in every state where its button shows, a `status` says enough. A machine pays when events come from outside, such as timers, the network or the browser, and some of them must be refused.' },
    { type: 'callout', title: 'Pattern or API?', text: 'A state machine is a **design pattern**, much older than React. Here it is a **state technique**: `useReducer` holds it, and effects do its work. Libraries such as XState add states inside states, and drawings of the machine.' },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['Every rule in one place, in one order', 'More code than a `status` at first'],
      ['Late and repeated events change nothing', 'Naming every state, also the short ones'],
      ['Data and work that end with their state', 'Values that several states share are written in each'],
    ] },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Structuring State** replaces values that contradict each other with one `status`.',
      '**Reducers with useReducer** holds the machine, and explains when it runs.',
      '**State Reducer** lets the caller of a hook change its rules.',
      '**Effects** starts and stops work that lives outside React.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'States and events in a table', sample: 'table.ts',
      notes: [
        { lines: [5, 12], text: 'Each state lists the events it takes. `accepted` takes none.' },
        { lines: [15, 17], text: 'An event that is not in the table returns the state it got.' },
      ],
    },
    {
      stage: 'improved', title: 'A machine with data', sample: 'submission.ts',
      notes: [
        { lines: [1, 7], text: 'Each state has its own data. `from` is where this upload started; `sent` is how far it has come.' },
        { lines: [18, 18], text: 'The state first. Inside each case, only the events that this state takes.' },
        { lines: [40, 40], text: 'A guard: a fourth try is refused.' },
      ],
    },
    {
      stage: 'recommended', title: 'Work that starts and stops with its state', sample: 'submit-film.tsx',
      notes: [
        { lines: [12, 19], text: 'The upload runs while the state is `uploading`. React stops it whenever that ends, also when the page goes.' },
        { lines: [21, 24], text: 'The check by the festival is the work of `checking`, in the same way.' },
        { lines: [27, 29], text: 'A button appears only when the machine would take its event.' },
      ],
    },
    {
      stage: 'typescript', title: 'Each state with its own data', sample: 'status-line.tsx',
      notes: [
        { lines: [8, 8], text: 'Inside each case, TypeScript knows the state: `state.error` exists in `failed`, and in no other case.' },
        { lines: [4, 11], text: 'A case for every state. A new state in the type makes TypeScript ask for its words here.' },
      ],
    },
    {
      stage: 'real-world', title: 'The same machine with XState', sample: 'with-xstate.tsx',
      notes: [
        { lines: [25, 35], text: '`sending` and `paused` are states inside `uploading`. Cancel and the reports are written once, for both.' },
        { lines: [30, 30], text: '`invoke` starts the upload when `sending` begins, and stops it when it ends. A stopped upload can no longer send, so XState drops the part on its way, and Resume sends it again.' },
        { lines: [19, 19], text: 'A guard, named once and used by name.' },
        { lines: [50, 51], text: '`can` asks the machine whether an event would be taken. An event that is refused changes nothing, and `useMachine` renders nothing.' },
      ],
    },
  ],

  playground: {
    files: ['app.tsx', 'submit-film.tsx', 'submission.ts', 'status-line.tsx', 'festival.ts'], entry: 'app.tsx', component: 'FestivalPage',
    tryThis: [
      'Choose a film, and press Pause. What arrives a moment later, and what does the page do with it?',
      'Tick “Bad Wi-Fi”, and press Try again until it is gone. Which line refuses the fourth try?',
      'In `submission`, log `event.type` at the top. Press Cancel while the film is sending. Which event comes after it?',
    ],
  },

  applications: [
    { title: 'Payments', why: 'Paying waits for the bank. A second click must not pay twice, and an answer that arrives after Cancel must not take the money.' },
    { title: 'Calls and live connections', why: 'Connecting, connected, reconnecting, closed. Mute works only in a call, and the browser says “online” in every state.' },
    { title: 'Drag and drop', why: 'Waiting, dragging, over a target, dropped. A pointer moving matters only while dragging.' },
    { title: 'Uploads and long jobs', why: 'Sending, paused, failed and checked, each with its own buttons and its own work.' },
  ],

  mistakes: [
    { title: 'An event answered before the state', kind: 'implementation', wrong: 'mistake-first-wrong.ts', right: 'mistake-first-right.ts', why: 'The film was accepted, and an old Withdraw button in another tab withdraws it. `withdraw` is handled before the state is asked, so every state takes it. Ask for the state first, and list the events that each one takes.' },
    { title: 'Work started in a click', kind: 'implementation', wrong: 'mistake-click-wrong.tsx', right: 'mistake-click-right.tsx', why: 'The film-maker leaves the page while the film is sending, and it goes on sending. Only the clicks stop the upload, and a state can end in other ways. Start the work in an effect for the state: React stops it whenever the state ends.' },
    { title: 'An effect that follows every report', kind: 'performance', wrong: 'mistake-every-wrong.ts', right: 'mistake-every-right.ts', why: 'Each report makes a new state, so the effect stops the upload and starts it again, at every part. Let the effect depend on what starts the work: the state’s name and where to start.' },
    { title: 'A machine where a status is enough', kind: 'overengineering', wrong: 'mistake-tabs-wrong.tsx', right: 'mistake-tabs-right.tsx', why: 'Every tab can be opened from every tab. The table lists nine changes and refuses none, so it says nothing that `useState` does not. A machine pays when some events must be refused.' },
  ],

  assessment: [
    { id: 'late', kind: 'predict', objective: 0, prompt: 'The film is paused at 40%. The part that was on its way arrives. What does this log?', sample: 'question-late.ts', options: [
      { text: 'The state `paused`, with `sent` at 50', correct: true, because: '`paused` takes `progress`. The part counts, and the film stays paused.' },
      { text: 'The state `uploading`, with `sent` at 50', correct: false, because: 'Only `resume` leads from `paused` to `uploading`.' },
      { text: 'The same state, with `sent` at 40', correct: false, because: 'That is what a refused event returns. `paused` takes `progress`.' },
      { text: 'An error, because nothing is being sent', correct: false, because: 'A machine never throws for an event. It takes it or refuses it.' },
    ] },
    { id: 'refused', kind: 'boolean', objective: 0, prompt: 'With `useReducer`, an event that the state refuses makes React run no component at all.', answer: false, because: 'React runs the component once more, finds the same state, and stops there. Nothing below it runs, and no effect runs.' },
    { id: 'bug', kind: 'spot-bug', objective: 0, prompt: 'A film-maker presses Pause, and a moment later the film is sending again by itself. Which line causes it?', sample: 'question-bug.ts', line: 7, because: 'In `paused`, a report moves the machine to `uploading`, so its effect starts the upload again. A report should count, and keep the film paused.' },
    { id: 'strict', kind: 'single', objective: 1, prompt: 'The page runs in Strict Mode, and starts in `choosing`. A film is chosen. How many times does `upload` start?', options: [
      { text: 'Once', correct: true, because: 'Strict Mode runs effects twice only when a component first appears. The upload begins in a later state.' },
      { text: 'Twice, because Strict Mode runs every effect twice', correct: false, because: 'Only when a component first appears, and then the cleanup runs in between.' },
      { text: 'Once for each report', correct: false, because: 'A report changes `sent`, and the effect does not depend on it.' },
      { text: 'Not at all, because Strict Mode stops effects', correct: false, because: 'Strict Mode stops nothing. It only runs some things twice, to find mistakes.' },
    ] },
    { id: 'deps', kind: 'identify', objective: 1, prompt: 'Which dependencies start the upload once for each time the state is `uploading`?', options: [
      { text: 'The state’s name, the film, where it starts, and `upload`', correct: true, because: 'None of them changes while the film is sending, so the effect runs when the state begins, and is cleaned up when it ends.' },
      { text: 'The whole `state`', correct: false, because: 'Each report makes a new state, so the upload would start again at every part.' },
      { text: 'None: an empty list', correct: false, because: 'Then the effect runs only when the page first appears, before any film is chosen.' },
      { text: 'Only `sent`', correct: false, because: 'It changes at every report, and it does not say whether the state is `uploading`.' },
    ] },
    { id: 'which', kind: 'scenario', objective: 2, prompt: 'Which of these is most worth a state machine?', options: [
      { text: 'A video call: joining, in the call, reconnecting and ended. Mute works only in the call, and the network can drop at any moment', correct: true, because: 'Events arrive from outside, and the same event means different things, or nothing, in different states.' },
      { text: 'A switch between dark and light', correct: false, because: 'Two states, and the one event is taken in both. `useState` says it.' },
      { text: 'The text in a search box', correct: false, because: 'It is a value, not a state with rules.' },
      { text: 'A list of favourite films', correct: false, because: 'Adding and removing are taken at any time. A reducer or `useState` is enough.' },
    ] },
    { id: 'save', kind: 'scenario', objective: 2, prompt: 'A settings page has a Save button. It is saving, saved or failed, and people may save again from each of them. What do you use?', options: [
      { text: 'One `status`', correct: true, because: 'Every state takes Save. There is nothing to refuse, so a table would only repeat it.' },
      { text: 'A state machine in XState', correct: false, because: 'A library adds weight and gives nothing here: no event is refused.' },
      { text: 'Three yes-or-no values', correct: false, because: 'They can say two things at once, such as saving and failed.' },
      { text: 'A reducer that asks for the state first', correct: false, because: 'It works, but every state would take the same events. A `status` says the same in one line.' },
    ] },
  ],

  challenge: {
    title: 'A submission page that knows its states', kind: 'refactor', objective: 0,
    brief: 'The festival’s page keeps one status, and starts and stops the upload in its handlers. A report that arrives after Pause sends the film on, Try again works for ever and stays while the film is checked, the old error stays, a late answer after Cancel moves on, and leaving the page leaves the upload running. Give the page a machine.',
    instructions: [
      'Keep the props, the file field labelled “Your film”, and the words in the element with role="status".',
      'Choosing a film calls `upload(film, 0, reports)`. It returns a function that stops the upload.',
      'Pause stops the upload. Resume starts a new one from where the film stopped.',
      'A report that arrives while the film is paused does not start it again.',
      'Three tries in all. After the third failure, there is no Try again.',
      'A new try shows no old error. While the festival checks the film, there is no Try again.',
      'After Cancel, late reports and answers change nothing.',
      'Leaving the page stops the upload, and the festival’s check: `review(film, onAccepted)` returns a function that stops it.',
    ],
    hints: [
      'Write the states first: choosing, uploading, paused, failed, checking and accepted. For each, which events does it take?',
      'One reducer, with a `switch` on the state, and inside each case the events it takes. Return the same state for everything else.',
      'Put the error in the failed state only, and the number of tries in each state that needs it. A guard refuses `retry` at three.',
      'Start the upload in an effect that returns if the state is not `uploading`, and returns the stop function otherwise. Its dependencies: the name, the film, where it starts, and `upload`.',
      'Show a button only when `submission(state, event) !== state`.',
    ],
    starter: ['challenge/starter/submit-film.tsx', 'challenge/starter/app.tsx'],
    solution: ['challenge/solution/submit-film.tsx'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'The machine asks for the state first, and lists the events each state takes. A late report or answer in a state that does not take it returns the same state, and changes nothing. The error lives in `failed`, the tries are counted by a guard, and the effects start the upload and the check when their state begins, and stop them when it ends.' },
      { type: 'code', sample: 'challenge/solution/submit-film.tsx', marks: [26, 59] },
    ],
  },

  references: [
    { title: 'React: useReducer', url: 'https://react.dev/reference/react/useReducer' },
    { title: 'React: Choosing the state structure', url: 'https://react.dev/learn/choosing-the-state-structure' },
    { title: 'React: Synchronizing with Effects', url: 'https://react.dev/learn/synchronizing-with-effects' },
    { title: 'XState documentation', url: 'https://stately.ai/docs/xstate' },
    { title: 'David Harel: Statecharts, a visual formalism for complex systems (1987)', url: 'https://www.sciencedirect.com/science/article/pii/0167642387900359' },
  ],
}
