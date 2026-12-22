import type { Guide } from '@/content/schema'

const reducer = 'State Reducer'
const machine = 'State machine'

export const guide: Guide = {
  id: 'state-reducer-or-machine', slug: 'state-reducer-or-machine', title: 'State Reducer or state machine?',
  summary: 'Both are about the rules of a reducer. A state reducer lets the caller change them; a machine says which events each state takes.',
  figure: [
    { shape: 'circle', box: [6, 8, 40, 40] }, { arrow: [52, 28, 88, 52] }, { shape: 'square', box: [94, 40, 52, 52] },
    { arrow: [120, 98, 120, 112] }, { shape: 'square', box: [104, 116, 32, 20] }, { arrow: [52, 110, 88, 80] }, { shape: 'circle', box: [6, 92, 40, 40], cut: true }, { shape: 'circle', box: [12, 98, 28, 28] },
  ],
  reviewed: '2026-12-23',
  cast: { square: ['machine'], circle: ['extraTime'] },

  scenario: [
    { type: 'prose', text: 'Several schools share one hook for their online exams. It begins an exam, counts the minutes down, and ends it when the pupil hands in or the time is up. Two requests arrive in the same week.' },
    { type: 'code', sample: 'start.ts', marks: [9, 16] },
    { type: 'prose', text: 'One school wants **extra time for some pupils**: when their time is up, 15 minutes more, once. The other schools do not. And a pupil who **hands in at the second the time runs out** is marked as not handed in, because “time up” comes after the hand-in and wins. Two clicks on Hand in also count twice. Are these the same kind of problem?' },
  ],

  approaches: [
    {
      name: reducer, sample: 'with-reducer.ts', marks: [6, 13], lesson: 'state-reducer',
      solves: 'Lets each caller of a shared hook change what an event does, without a flag in the hook for each school. `extraTime` is one school’s rule.',
      limits: [
        'It changes the result of an event. It does not stop an event that comes at the wrong moment.',
        'Every caller can break the hook’s own rules, if its reducer is wrong.',
      ],
    },
    {
      name: machine, sample: 'with-machine.ts', marks: [4, 17], lesson: 'state-machines',
      solves: 'Asks for the state first, and lists the events each state takes. After the hand-in, “time up” and a second hand-in are refused, and nothing changes.',
      limits: [
        'The rules belong to the owner of the part. A caller cannot change one without changing the machine.',
        'More code than a plain reducer, for a part with few states.',
      ],
    },
  ],

  differences: [
    { about: 'The question it answers', values: ['Who may change the rules?', 'Which events does each state take?'] },
    { about: 'Who writes the rule', values: ['The caller of a shared hook', 'The owner of the part'] },
    { about: 'An event at the wrong moment', values: ['Handled as the default handles it', 'Refused: nothing changes'] },
    { about: 'What you add', values: ['A reducer the caller can pass', 'A switch on the state first, or a library such as XState'] },
  ],

  decide: [
    { id: 'callers', ask: 'Is the logic shared, by callers who need rules of their own?', answers: [
      { text: 'Yes, such as a hook used by several schools', to: 'states-shared' },
      { text: 'No, one part owns it', to: 'states' },
    ] },
    { id: 'states-shared', ask: 'Does the same event mean different things, or nothing, in different states?', answers: [
      { text: 'Yes', choose: 'Both', because: 'Let the machine refuse what comes at the wrong moment, and give the caller’s rule what the machine proposes.', approaches: [machine, reducer] },
      { text: 'No', choose: reducer, because: 'Every event is fine in every state, and only some callers want other results.', approaches: [reducer] },
    ] },
    { id: 'states', ask: 'Does the same event mean different things, or nothing, in different states?', answers: [
      { text: 'Yes', choose: machine, because: 'Write down which events each state takes, and refuse the rest.', approaches: [machine] },
      { text: 'No', choose: 'A plain reducer', because: 'Nobody else changes the rules, and no event must be refused. `useReducer` alone says it.', approaches: [] },
    ] },
  ],

  recommendation: [
    { type: 'prose', text: 'The exam needs **both**. Handing in twice, or “time up” after the hand-in, is a question of states: the **machine** refuses those events. Extra time is one school’s wish: a **state reducer** lets that school change what the machine proposes, and the others keep the default.' },
    { type: 'code', sample: 'both.ts', marks: [5, 13] },
    { type: 'prose', text: 'The rule gets what the `machine` proposes. A refused event proposes the same state, so `extraTime` cannot bring back an exam that was handed in.' },
  ],
  unless: [
    'If only one school used the hook, its extra time would be a rule of the machine, and no state reducer would be needed.',
    'If the exam grew pauses, sections and reconnecting, a library such as XState would keep the machine readable.',
  ],

  references: [
    { title: 'Kent C. Dodds: The State Reducer Pattern with React Hooks', url: 'https://kentcdodds.com/blog/the-state-reducer-pattern-with-react-hooks' },
    { title: 'React: useReducer', url: 'https://react.dev/reference/react/useReducer' },
    { title: 'XState documentation', url: 'https://stately.ai/docs/xstate' },
  ],
}
