import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'reducers',
  cast: { square: ['Player'], circle: ['playerReducer'], triangle: ['action'], ring: ['state'], bar: ['Queue'] },

  recap: {
    idea: 'Handlers only say what happened, with `dispatch`. One function, the reducer, turns the state and that action into the next state.',
    sample: 'recap.tsx',
    use: ['One event changes several values that must agree', 'Several handlers change the same state', 'You want to test the rules without rendering anything'],
    avoid: ['The state is one or two values that change on their own', 'Every change is “set this to that”'],
    remember: [
      'Name actions after what happened, such as “removed”, not after what to set.',
      'A reducer is pure: the same state and action always give the same result. Random numbers and times come in with the action.',
      '`dispatch` only queues the action. React runs the reducer during the next render.',
      'Return the same state when nothing changes. React then skips the children.',
      'Pass a function as the third argument to build the first state once.',
    ],
  },

  discover: [
    { type: 'prose', text: 'You are building a music player. It has a queue of songs, a song that is current, and it plays or it does not. Three values, so three states. Each handler sets what it needs.' },
    { type: 'evolution', steps: [
      { label: '1. Play and Next', note: 'Next finds the current song and takes the one after it, or the first. Fine.', sample: 'player-1.tsx', marks: [11, 14] },
      { label: '2. A song ends', note: 'When a song ends, the player should go on. That is nearly Next, so it is copied, with one difference: after the last song it stops. Two handlers now know how the queue works, and differ in one line.', sample: 'player-2.tsx', marks: [15, 19] },
      { label: '3. Remove from the queue', note: 'A remove button filters the queue. Nobody thought of the song that is playing. Remove it, and the page says **“Nothing to play”, while the button still says “Pause”**.', sample: 'player-3.tsx', marks: [20, 20] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**The rules are spread out.** What happens after the last song is decided in two places, and will be in a third when shuffle arrives.',
      '**One event, several states.** Removing a song may change the queue, the current song and whether it plays. Each handler has to remember all three.',
      '**You cannot test the rules alone.** They are inside handlers, inside a component. To check one, you have to render it and click.',
    ] },
    { type: 'prose', text: 'The handlers know too much. What if they only said what happened, and one place decided what that means?' },
  ],

  concept: [
    { type: 'prose', text: 'A **reducer** is a function that takes the current state and an **action**, and returns the next state. An action is a small object that says what happened, such as `{ type: "removed", id: "s1" }`. `useReducer` keeps the state, and gives you `dispatch` to send actions.' },
    { type: 'code', sample: 'volume.tsx', marks: [6, 15] },
    { type: 'heading', text: 'How it works' },
    { type: 'list', items: [
      '**A handler dispatches.** It says what the user did, and nothing else.',
      '**React runs the reducer.** It passes the current state and the action.',
      '**The reducer decides.** It looks at the type, and returns a new state, or the same one.',
      '**The component renders** with what the reducer returned.',
    ] },
    { type: 'heading', text: 'Actions say what happened' },
    { type: 'prose', text: 'Name an action after the event, such as `ended`, `removed` or `chosen`. Then the reducer can apply every rule that belongs to that event. An action such as `set_current` brings the rules back into the handlers, which is where the trouble began.' },
    { type: 'heading', text: 'The reducer is pure' },
    { type: 'list', items: [
      '**Same input, same result.** It reads nothing else: no random numbers, no clock, no network. Those come in with the action.',
      '**It changes nothing.** It returns new objects and leaves the old state alone.',
      '**It only works things out.** Saving, logging and sending belong in the handler or an effect.',
    ] },
    { type: 'prose', text: 'In return, you can test every rule with a plain function call, without rendering anything.' },
    { type: 'heading', text: 'When does it run?' },
    { type: 'prose', text: '`dispatch` does not run the reducer. It puts the action in a queue and returns, so the next line still sees the old state. React runs the reducer when it renders the component again. Two dispatches in one click run it twice, each time on the result of the one before.' },
    { type: 'callout', title: 'When nothing changes', text: 'If the reducer returns the same state object, React keeps what is on the screen and skips the children. It may still call the component first, because it only knows the answer once the reducer has run.' },
    { type: 'callout', title: 'Pattern or API?', text: '`useReducer` is a **React API**. Moving updates into one function is a **state technique**, and an old one: Redux is built on it. State Reducer, a later lesson, goes one step further and lets the caller of a hook replace its reducer.' },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['Every rule in one place, read as a list of events', 'More code for a state that is simple'],
      ['Values that change together, in one step', 'A detour: to see what a click does, you read the reducer'],
      ['Rules you can test without React', 'Actions to name and type'],
    ] },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**State Basics** shows `useState`, which is often enough.',
      '**Structuring State** gives the state a shape. A reducer then keeps the changes to it in one place.',
      '**State Reducer** lets the caller of a hook change its reducer.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'Your first reducer', sample: 'volume.tsx',
      notes: [
        { lines: [4, 4], text: 'Three things can happen. Each action is an object with a `type`.' },
        { lines: [8, 9], text: 'Louder also unmutes. The rule is written once, here, and no button has to remember it.' },
        { lines: [18, 18], text: '`useReducer` takes the reducer and the first state, and gives back the state and `dispatch`.' },
      ],
    },
    {
      stage: 'improved', title: 'Handlers that only say what happened', sample: 'player.tsx',
      notes: [
        { lines: [7, 7], text: 'The third argument builds the first state from the songs. React calls it once, not at every render.' },
        { lines: [13, 15], text: 'Three events, and not one rule. What “Next” means is the reducer’s business.' },
        { lines: [16, 16], text: '`Queue` gets `dispatch` instead of a handler for each thing it can do. React gives you the same function in every render.' },
      ],
    },
    {
      stage: 'recommended', title: 'Every rule in one place', sample: 'reducer.ts',
      notes: [
        { lines: [5, 10], text: 'Everything that can happen to the player, in five lines. A new feature starts here.' },
        { lines: [22, 29], text: 'Skipping and ending differ only at the last song, and you can see it, because they are next to each other.' },
        { lines: [31, 31], text: 'Choosing the song that already plays changes nothing, so the same state comes back.' },
        { lines: [33, 38], text: 'Removing the current song goes on with the next one. The rule that the first version forgot.' },
      ],
    },
    {
      stage: 'typescript', title: 'Actions that TypeScript checks', sample: 'queue.tsx',
      notes: [
        { lines: [5, 5], text: '`Dispatch<Action>` accepts only the actions of the player. A typo in a type, or a missing `id`, is an error before you run anything.' },
        { lines: [12, 13], text: 'Each button sends one action. Inside the reducer, TypeScript then knows that a `removed` action has an `id`, because the `type` was checked first.' },
      ],
    },
    {
      stage: 'real-world', title: 'Undo for any reducer', sample: 'undoable.ts',
      notes: [
        { lines: [7, 8], text: 'A reducer around a reducer. It takes the player’s reducer, and returns one that also knows undo and redo.' },
        { lines: [10, 13], text: 'Every other action goes to the reducer inside. If nothing changed, nothing is remembered.' },
        { lines: [14, 19], text: 'Undo and redo only move states between the past and the future. This works because reducers never change a state, so the old ones are still intact.' },
      ],
    },
  ],

  playground: {
    files: ['player.tsx', 'reducer.ts', 'queue.tsx', 'songs.ts'], entry: 'player.tsx', component: 'Player',
    tryThis: [
      'Remove the song that is playing. What plays now? Find the line in the reducer that decides it.',
      'Add a “Back” button. You need one action and one case.',
      'Make the player start again from the top after the last song, instead of stopping.',
      'Log something in the reducer, and click “Next”. When does it appear?',
    ],
  },

  applications: [
    { title: 'Players and editors', why: 'Play, pause, next, undo. Many events, each touching several values. The reducer is a list of them.' },
    { title: 'Step-by-step forms and quizzes', why: 'Next, back, answer and finish follow rules: no next without an answer, no finish before the end. One function holds them all.' },
    { title: 'Undo and redo', why: 'Because a reducer never changes the old state, every state is still there. A reducer around it can keep a history.', sample: 'editor.tsx' },
    { title: 'Shopping baskets', why: 'Adding, removing and changing quantities, with discounts that depend on all of them. The rules can be tested with a list of actions.' },
  ],

  mistakes: [
    { title: 'A case without its own return', kind: 'implementation', wrong: 'mistake-fallthrough-wrong.ts', right: 'mistake-fallthrough-right.ts', why: 'You switch to another tab while the music is paused, and the player skips a song. The `paused` case returns only when the music plays. Otherwise JavaScript runs on into the next case. Let every case return, also when nothing changes. ESLint’s rule `no-fallthrough` warns about this.' },
    { title: 'Actions that say what to set', kind: 'maintainability', wrong: 'mistake-setter-wrong.tsx', right: 'mistake-setter-right.tsx', why: 'This reducer only merges what it is given, so each handler works out the changes again. The remove button forgets the song that plays, and the page says “Nothing to play”. Send what happened, and let the reducer decide.' },
    { title: 'Randomness in the reducer', kind: 'assumption', wrong: 'mistake-random-wrong.tsx', right: 'mistake-random-right.tsx', why: 'The same queue and the same action give a different order each time. React may run a reducer twice, and it does in Strict Mode. Tests and undo need the same answer each time. Shuffle in the handler, and send the new order with the action.' },
    { title: 'A reducer for one switch', kind: 'overengineering', wrong: 'mistake-toggle-wrong.tsx', right: 'mistake-toggle-right.tsx', why: 'One value with one change does not need a type, an action and a switch. `useState` says the same in two lines. Reach for a reducer when events change several values.' },
    { title: 'Making the first state at every render', kind: 'performance', wrong: 'mistake-init-wrong.tsx', right: 'mistake-init-right.tsx', why: '`create(songs)` runs at every render, also when the volume changes, and React throws the result away each time. Imagine it reads a long saved queue. Pass the function as the third argument, and React calls it once.' },
    { title: 'Controls that are only icons', kind: 'accessibility', wrong: 'mistake-icons-wrong.tsx', right: 'mistake-icons-right.tsx', why: 'A screen reader announces the symbols, or nothing. The state is in the reducer, so the name can follow it: “Play” or “Pause”. Give every icon button a name.' },
  ],

  assessment: [
    { id: 'twice', kind: 'predict', objective: 2, prompt: 'The button says “Count: 0”. What does it say after one click?', sample: 'question-twice.tsx', options: [
      { text: 'Count: 2', correct: true, because: 'React runs the reducer once for each action, each time on the result of the one before.' },
      { text: 'Count: 1', correct: false, because: 'That is what `setCount(count + 1)` twice would do, because `count` is the same in both. The reducer gets the newest value.' },
      { text: 'Count: 0', correct: false, because: 'Both actions are applied when React renders again.' },
      { text: 'It changes from 1 to 2', correct: false, because: 'React handles both actions before it changes the screen, so it renders once.' },
    ] },
    { id: 'soon', kind: 'boolean', objective: 2, prompt: '`dispatch` runs the reducer at once, so the next line in the handler sees the new state.', answer: false, because: '`dispatch` only queues the action. The reducer runs during the next render, and the handler still has the old state.' },
    { id: 'name', kind: 'identify', objective: 1, prompt: 'Which action says what happened?', options: [
      { text: '`{ type: "removed", id: "s2" }`', correct: true, because: 'It describes the event. The reducer decides what follows, such as which song plays next.' },
      { text: '`{ type: "set_queue", queue }`', correct: false, because: 'It says what to set. The handler has already decided, and the reducer only copies.' },
      { text: '`{ type: "set_current", id: "s3" }`', correct: false, because: 'Another setter. Each handler that removes a song must remember to send it.' },
      { text: '`{ queue, currentId, playing }`', correct: false, because: 'That is a whole new state, worked out outside the reducer.' },
    ] },
    { id: 'impure', kind: 'spot-bug', objective: 1, prompt: 'This reducer gives a different result for the same state and action. Which line causes it?', sample: 'question-impure.ts', line: 7, because: '`Date.now()` reads the clock, so the result depends on when the reducer runs. Read the time in the handler and send it with the action.' },
    { id: 'toggle', kind: 'scenario', objective: 2, prompt: 'A settings page has a switch for dark mode. Someone suggests `useReducer`. What do you say?', options: [
      { text: '`useState` is enough. One value changes on its own', correct: true, because: 'A reducer pays off when an event changes several values, or when several handlers share rules.' },
      { text: 'Yes, a reducer is always better', correct: false, because: 'For one value, it is more code that says the same.' },
      { text: 'Yes, because a reducer renders less', correct: false, because: 'Both render when the value changes. A reducer organizes changes. It does not make renders faster.' },
      { text: 'No, reducers are only for Redux', correct: false, because: '`useReducer` is part of React, and many components use it without any library.' },
    ] },
    { id: 'same', kind: 'single', objective: 2, prompt: 'The reducer returns the very same state object it was given. What does React do?', options: [
      { text: 'It keeps the screen as it is and skips the children', correct: true, because: 'React compares the states with `Object.is`. It may already have called the component, and throws that result away.' },
      { text: 'It renders the component and all its children again', correct: false, because: 'Nothing changed, so there is nothing to render.' },
      { text: 'It throws an error, because a reducer must return a new object', correct: false, because: 'Returning the same state is how a reducer says that nothing changed.' },
      { text: 'It runs the reducer again until something changes', correct: false, because: 'React runs the reducer once for each action.' },
    ] },
    { id: 'test', kind: 'boolean', objective: 0, prompt: 'You can test the rules of a reducer without rendering a component.', answer: true, because: 'A reducer is a plain function. Call it with a state and an action, and compare the result.' },
    { id: 'spread', kind: 'scenario', objective: 0, prompt: 'Three handlers each update the queue, the current song and whether it plays. After a remove, the values disagree. What is the best repair?', options: [
      { text: 'Move the rules into a reducer, and let the handlers dispatch what happened', correct: true, because: 'Then each event changes all three values in one place, and the rule for removing is written once.' },
      { text: 'Add an effect that corrects the current song when the queue changes', correct: false, because: 'The page shows the wrong values first, and the rules are now in four places.' },
      { text: 'Put the three values in one object, and keep the handlers', correct: false, because: 'One object helps them change together. Each handler still has to know every rule.' },
      { text: 'Write a comment above each handler', correct: false, because: 'The next person will still have to read three handlers to change one rule.' },
    ] },
  ],

  challenge: {
    title: 'A quiz with rules', kind: 'refactor', objective: 0,
    brief: 'A quiz keeps its question, answers and result in three states, with the rules in the buttons. Next works without an answer, and “Start again” keeps the old answers. Move every rule into a reducer that you can test without React.',
    instructions: [
      'Write `quizReducer`. `createQuiz(questions)` already makes the first state.',
      'Handle five actions: `answered`, with `question` and `option`, then `went_on`, `went_back`, `finished` and `restarted`.',
      'Next and Finish do nothing until the current question has an answer.',
      'Going back keeps the answers. Starting again clears them.',
      'The reducer never changes the state it gets, and returns that same state when nothing changes.',
      'Use the reducer in `Quiz` with `useReducer(quizReducer, questions, createQuiz)`. Keep the texts and buttons.',
    ],
    hints: [
      'Begin with the reducer alone. For each action, ask: when does it change nothing, and what is new when it does?',
      'Write two small helpers: is the current question answered, and is it the last one? Most cases use them.',
      'For `answered`, make a new `answers` object: `{ ...state.answers, [action.question]: action.option }`. For `restarted`, call `createQuiz(state.questions)`.',
      'When a rule says no, `return state`. Then let every button only `dispatch`, and delete the three states.',
    ],
    starter: ['challenge/starter/quiz.tsx', 'challenge/starter/app.tsx'],
    solution: ['challenge/solution/quiz.tsx'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'The quiz is now a list of five events, and each says when it changes nothing. The buttons only report what happened.' },
      { type: 'code', sample: 'challenge/solution/quiz.tsx', marks: [24, 41] },
      { type: 'prose', text: 'Two checks called the reducer directly, without rendering anything. That is the reward for keeping it pure: the rules of the quiz can be tested like any other function.' },
    ],
  },

  references: [
    { title: 'React: useReducer', url: 'https://react.dev/reference/react/useReducer' },
    { title: 'React: Extracting state logic into a reducer', url: 'https://react.dev/learn/extracting-state-logic-into-a-reducer' },
    { title: 'React: Queueing a series of state updates', url: 'https://react.dev/learn/queueing-a-series-of-state-updates' },
    { title: 'ESLint: no-fallthrough', url: 'https://eslint.org/docs/latest/rules/no-fallthrough' },
  ],
}
