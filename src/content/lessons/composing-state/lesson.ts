import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'composing-state',
  cast: { frame: ['TimesheetApp'], square: ['stopTimer'], ring: ['timer'], circle: ['WeekList'], triangle: ['Total'], bar: ['Header'] },

  recap: {
    idea: 'Give each value one home, chosen by who owns it, who reads it, how long it must last and how often it changes. Work everything else out from the homes while rendering. Let other features use a feature’s hooks, never its store, and change two homes in one moment.',
    sample: 'recap.tsx',
    use: ['An app with values of several kinds: typed, shared, from the server, saved', 'Features that need each other’s values'],
    avoid: ['One home for everything', 'A copy of a value kept in step by an effect', 'A new library for each kind of value'],
    remember: [
      'One home for each value. The rest is worked out.',
      'A provider lives as long as the part around which it is placed.',
      'Change two homes in the same task, or keep the old value until the new one is there.',
    ],
  },

  discover: [
    { type: 'prose', text: 'A small design agency writes its hours in a timesheet app. A timer runs in the header while someone works. The week page lists the hours, with a box to tick each entry and a note for the client. Reports adds up the week. Colleagues add hours from their own computers.' },
    { type: 'evolution', steps: [
      { label: '1. One store at the top', note: 'Everything is in one reducer, shared by one context: the timer, a copy of the week, the note. **Each letter of the note runs every part.** The week was read once, so a colleague’s hours never appear. And `Reports` adds up `state.week` itself, so it breaks when the shape of the store changes.', sample: 'one-store.tsx', marks: [21, 34] },
      { label: '2. Homes joined by copies', note: 'Now the timer is a store, and the week a copy that is read again. But the header keeps a total of its own, set by an effect, so **for one render it says 135 while the list shows 160**. And Stop clears the timer before it saves, so for the time of the save the 25 minutes are in neither home.', sample: 'copies.tsx', marks: [8, 22] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**Values of different kinds.** Some are typed, some shared, some owned by the server, some must outlive a page.',
      '**Features grow apart.** Reports needs the week, and should not need to know how the week is kept.',
      '**Events change several values.** Stopping the timer changes the timer and the server.',
    ] },
    { type: 'prose', text: 'Where does each value live, and how do the homes work together without copies?' },
  ],

  concept: [
    { type: 'prose', text: 'Ask four questions about each value: **who owns it** (this part, this page, the browser, the server), **who reads it**, **how long it must last**, and **how often it changes**. The answers choose its home.' },
    { type: 'table', head: ['The value', 'Its home', 'Because'], rows: [
      ['The note being typed', '`useState` in `NoteField`', 'One part reads it, and it may go when the part goes'],
      ['Which entries are ticked', 'A context and a reducer around the week page', 'Several parts of one page share it, and it ends with the page'],
      ['The running `timer`', 'A store', 'Parts on every page read it, and it changes each minute'],
      ['The hours of the week', 'A copy of the server’s week, read again', 'The server owns them, and colleagues change them'],
      ['The total', 'No home: worked out', 'It follows from the week and the timer'],
    ] },
    { type: 'prose', text: 'Other homes come from the same questions: the address for what a link should keep, and storage for what must outlive the visit. Persisting State compares them.' },
    { type: 'heading', text: 'One home, and the rest worked out' },
    { type: 'prose', text: 'A value in two homes will disagree. The `Total` is not kept anywhere: it is worked out from the week and the `timer` each time it renders, so it can never be behind either of them.' },
    { type: 'heading', text: 'A feature shows hooks, not homes' },
    { type: 'prose', text: 'The week feature keeps its copy to itself, and gives `useWeek` and `useWeekTotal`. Reports uses the hook. The feature can change how it keeps the week, for example to a library, and Reports does not change.' },
    { type: 'heading', text: 'A provider lasts as long as its part' },
    { type: 'prose', text: 'The ticks are in a context with a reducer, placed around the week page and not around the app. When the week page closes, they go with it, and nothing else runs when one is ticked. The `timer`, in a store, goes on.' },
    { type: 'heading', text: 'One event, two homes' },
    { type: 'prose', text: 'Stop changes the `timer` and the server. `stopTimer` keeps the timer, marked as saving, until the server has the hours and the week has been read again. Then it changes both homes in the same task, and React renders them once. At no moment are the minutes in both homes, or in neither.' },
    { type: 'callout', title: 'How many tools?', text: 'Most apps need React’s own state, contexts, and one way to keep the server’s data. A store comes in when parts across the app read a value that changes often. Add a tool when a value needs a home that the others do not give.' },
    { type: 'callout', title: 'Pattern or API?', text: 'Composing state is a **state technique**, and a question of **architecture**: where each value lives, and how features reach each other’s values. It uses React APIs that other lessons teach.' },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Server State and Client State** tells the server’s values from the page’s.',
      '**External Stores** builds the store that the timer uses.',
      '**Efficient Context** splits a context so that each part reads only what it needs.',
      '**Persisting State** keeps values that must outlive the visit.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'Each value in its home', sample: 'app.tsx',
      notes: [
        { lines: [8, 8], text: 'The `Header` reads the `timer` from its store. No provider is needed.' },
        { lines: [19, 19], text: 'Reports uses the week feature’s hook.' },
        { lines: [29, 29], text: 'The week page brings its own provider for the ticks, so they end when it closes.' },
      ],
    },
    {
      stage: 'improved', title: 'A feature that shows hooks', sample: 'week.ts',
      notes: [
        { lines: [5, 6], text: 'The copy is not exported. Other features cannot reach it.' },
        { lines: [21, 24], text: 'Parts that open together share one request.' },
        { lines: [36, 40], text: 'The total is worked out from the copy and the `timer`, every time.' },
      ],
    },
    {
      stage: 'recommended', title: 'One event, two homes', sample: 'stop.ts',
      notes: [
        { lines: [9, 9], text: 'The `timer` stays, marked as saving, so its minutes still count.' },
        { lines: [11, 13], text: 'The week is read after the save, and both homes change in the same task. React renders them once.' },
      ],
    },
    {
      stage: 'real-world', title: 'The same with TanStack Query and Zustand', sample: 'with-libraries.tsx',
      notes: [
        { lines: [8, 12], text: 'Zustand keeps the `timer`: a store and its hook in one.' },
        { lines: [15, 15], text: 'TanStack Query keeps the server’s copy of the week.' },
        { lines: [31, 34], text: 'The timer is cleared only after the week has been read again. In our tests, the total is right at every change.' },
      ],
    },
  ],

  applications: [
    { title: 'Dashboards', why: 'Figures from the server, filters in the address, a panel that is open in its part, and a live feed in a store.' },
    { title: 'Editors', why: 'The document in a reducer, the selection beside it, the text being typed in the field, and saving to the server in order.' },
    { title: 'Shops', why: 'Products from the server, the basket saved in the browser, and the open menu in its part.' },
  ],

  mistakes: [
    { title: 'A copy kept in step by an effect', kind: 'maintainability', wrong: 'mistake-copy-wrong.tsx', right: 'mistake-copy-right.tsx', why: 'The total is set after each render, so for one render it is behind: the list shows 25 more minutes than the total. Work it out while rendering, and there is nothing to keep in step.' },
    { title: 'The hours in neither home', kind: 'implementation', wrong: 'mistake-order-wrong.ts', right: 'mistake-order-right.ts', why: 'The timer is cleared first, so while the server saves, the total says 135 instead of 160. Keep the timer until the week has the hours, and then change both in the same task.' },
    { title: 'A provider at the top for one page', kind: 'assumption', wrong: 'mistake-top-wrong.tsx', right: 'mistake-top-right.tsx', why: 'The ticks belong to the week page, but the provider is around the whole app. Tick an entry, open Reports, and come back days later: it is still ticked. Place a provider around the part whose state it holds.' },
  ],

  assessment: [
    { id: 'note', kind: 'scenario', objective: 0, prompt: 'The note for the client is typed in one field, and sent with a button next to it. Where should its text live?', options: [
      { text: 'In `useState` in the part with the field', correct: true, because: 'One part reads it, and it may go when the part goes. Every letter then runs that part alone.' },
      { text: 'In the store of the app', correct: false, because: 'Every letter would tell every reader of the store.' },
      { text: 'In a context at the top', correct: false, because: 'Every letter would run every part that reads the context.' },
      { text: 'On the server, at every letter', correct: false, because: 'The server owns what is sent, not what is being typed.' },
    ] },
    { id: 'order', kind: 'predict', objective: 2, prompt: 'The week has 90 and 45 minutes, and the timer has run for 25. While the server saves, what does the total show?', sample: 'question-order.ts', options: [
      { text: '135', correct: true, because: 'The timer is cleared at once, and the week has not got the hours yet.' },
      { text: '160', correct: false, because: 'That would need the minutes in one of the homes. They are in neither.' },
      { text: '185', correct: false, because: 'That would count them twice, in the timer and the week.' },
      { text: '0', correct: false, because: 'The week is still there. Only the timer is cleared.' },
    ] },
    { id: 'bug', kind: 'spot-bug', objective: 2, prompt: 'After Stop, the 25 minutes are gone from the page, although the server has them. Which line causes it?', sample: 'question-bug.ts', line: 9, because: 'The week is read before the hours are saved, so the copy it puts in place does not have them, and the timer is then cleared. Read it after the save.' },
    { id: 'together', kind: 'boolean', objective: 2, prompt: 'When two stores change in the same task, React renders both changes together.', answer: true, because: 'React renders the changes of one task in one render. That is why `stopTimer` changes both homes one after the other, with no `await` between them.' },
    { id: 'hooks', kind: 'single', objective: 1, prompt: 'Why does Reports use `useWeekTotal`, and not the copy of the week?', options: [
      { text: 'So that the week feature can change how it keeps the week without changing Reports', correct: true, because: 'The hook is what the feature promises. The copy is how it keeps that promise today.' },
      { text: 'Because a hook is faster than a variable', correct: false, because: 'Speed is not the reason. Both read the same copy.' },
      { text: 'Because React does not allow reading a module from a component', correct: false, because: 'It does. It just would not notice changes, and Reports would depend on the copy’s shape.' },
      { text: 'Because the copy is on the server', correct: false, because: 'The copy is in the page. The server has the original.' },
    ] },
    { id: 'copy', kind: 'identify', objective: 1, prompt: 'Which of these can disagree with the values it comes from?', options: [
      { text: 'A total kept in state, and set by an effect', correct: true, because: 'It is set after the render, so for one render it is behind.' },
      { text: 'A total worked out while rendering', correct: false, because: 'It is made from the current values each time.' },
      { text: 'The timer, read with the same hook by two parts', correct: false, because: 'Both read one store.' },
      { text: 'The week, read again when its page opens', correct: false, because: 'It is the one copy of the page, shared by every part.' },
    ] },
  ],

  references: [
    { title: 'React: Choosing the state structure', url: 'https://react.dev/learn/choosing-the-state-structure' },
    { title: 'React: Sharing state between components', url: 'https://react.dev/learn/sharing-state-between-components' },
    { title: 'React: Scaling up with a reducer and context', url: 'https://react.dev/learn/scaling-up-with-reducer-and-context' },
    { title: 'TanStack Query: Invalidations from mutations', url: 'https://tanstack.com/query/latest/docs/framework/react/guides/invalidations-from-mutations' },
    { title: 'Zustand', url: 'https://zustand.docs.pmnd.rs/' },
  ],
}
