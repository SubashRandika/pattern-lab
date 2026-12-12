import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'effects',
  cast: { frame: ['App'], square: ['Score'], ring: ['goals'], circle: ['connect'], triangle: ['stop'] },

  recap: {
    idea: 'An effect keeps something outside React in step with your component: `connect` when it appears, `stop` when it leaves.',
    sample: 'recap.tsx',
    use: ['The component has to stay connected to something: a server, a timer, the window', 'A part of the browser has to follow your state, such as a video that plays'],
    avoid: ['Somebody clicked. Do it in the handler', 'You want to work out a value. Do that while rendering'],
    remember: [
      'What the effect starts, its cleanup ends.',
      'List everything from the component that the effect uses. The lint rule knows.',
      'React cleans up before it runs the effect again, and when the component leaves.',
      'In development, Strict Mode starts, stops and starts again. A good effect does not mind.',
    ],
  },

  discover: [
    { type: 'prose', text: 'You are building a page for football. `Score` shows one match, and counts the goals as they happen. For that it has to stay connected to the match.' },
    { type: 'prose', text: 'Connecting is one call: `connect(match, onGoal)`. The only question is where to put it.' },
    { type: 'evolution', steps: [
      { label: '1. In the component', note: 'It connects, and a goal arrives. The goal makes the component run again, and **it connects again**. The next goal is counted twice, and the one after that three times.', sample: 'score-1.tsx', marks: [6, 6] },
      { label: '2. In an effect', note: 'You read that such things belong in `useEffect`. But an effect runs after **every** render, unless you say otherwise. So there is still one more connection with each goal.', sample: 'score-2.tsx', marks: [7, 9] },
      { label: '3. Only once', note: 'An empty list makes the effect run once. The lint rule complains, and you switch it off. Then somebody chooses another match. The page says “Semi-final”, and **counts the goals of the final**. When they leave the page, the connection stays open.', sample: 'score-3.tsx', marks: [7, 10] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**It looks right for a while.** With one match and few goals, all three versions seem to work.',
      '**What stays open cannot be seen.** Forgotten connections and timers pile up, and the page gets slower, hours later.',
      '**The outside world does not know React.** It does not notice that the match has changed, or that the component is gone. Somebody has to tell it.',
    ] },
    { type: 'prose', text: 'The connection should follow the component: open while it is there, to the match that it shows. How do you say **that**, and not “do this now”?' },
  ],

  concept: [
    { type: 'prose', text: 'An **effect** connects your component to something that React does not control. You write two things: how to start, and how to stop. React decides when to do it.' },
    { type: 'code', sample: 'score.tsx', marks: [13, 22] },
    { type: 'heading', text: 'Three parts' },
    { type: 'list', items: [
      '**Start.** The function you give to `useEffect`. It runs after React has changed the page.',
      '**Stop.** The function that you return from it, called the **cleanup**. It undoes what was started.',
      '**The list.** The values from the component that the effect uses. If one of them has changed, React stops and starts again.',
    ] },
    { type: 'heading', text: 'When it runs' },
    { type: 'table', head: ['What happens', 'Start', 'Stop'], rows: [
      ['The component appears', 'Yes', 'No'],
      ['It runs again, and nothing in the list has changed', 'No', 'No'],
      ['It runs again, and something in the list has changed', 'Yes, with the new values', 'Yes, first, with the old values'],
      ['The component leaves', 'No', 'Yes'],
    ] },
    { type: 'prose', text: 'Do not think about **when** too much. Read the effect as a sentence: “While this is on the page, stay connected to `match`.” If you can stop and start at any time without harm, it is right.' },
    { type: 'heading', text: 'You do not choose the list' },
    { type: 'prose', text: 'The list is not a way to say how often the effect should run. It follows from what the effect uses: every prop, state and function from the component that appears in it. The official lint rule fills it in for you. If you do not like the result, change the effect, not the list.' },
    { type: 'table', head: ['You write', 'It means'], rows: [
      ['`[match]`', 'Again when the match changes'],
      ['`[]`', 'The effect uses nothing from the component'],
      ['No list', 'Again after every render. That is rarely what you want'],
    ] },
    { type: 'callout', title: 'Twice during development', text: 'In Strict Mode, React starts every effect, stops it, and starts it again, as soon as the component appears. It does this in development only, to show you a missing cleanup early. If that breaks something, the cleanup needs repair, not Strict Mode.' },
    { type: 'heading', text: 'Often you need no effect' },
    { type: 'table', head: ['You want to', 'Better'], rows: [
      ['Do something because somebody clicked', 'The click handler'],
      ['Work out a value from state or props', 'A constant, while rendering'],
      ['Start again for another person or product', 'A `key` on the component'],
      ['Load data', 'Your framework, or a library for it. They also handle the server and repeated requests'],
    ] },
    { type: 'prose', text: 'What is left is real: connections, timers, listeners on the window, and parts of the browser that have to follow your state.' },
    { type: 'callout', title: 'Pattern or API?', text: '`useEffect` is a **React API**, and an escape hatch, like refs. It also has two relatives for rare cases: `useLayoutEffect`, which runs before the browser paints, and `useEffectEvent`, which lets an effect read a value without reacting to it.' },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['The outside world follows your component by itself', 'Seeing at a glance when the code runs'],
      ['Nothing is left behind, if the cleanup is right', 'The server: effects run only in the browser'],
    ] },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Refs** keep what an effect needs, such as an element or a timer.',
      '**Derived State** shows which effects to leave out.',
      '**Custom Hooks** give an effect a name, so that components do not have to know about it.',
      '**Events** is the place for everything that a person causes.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'A timer', sample: 'clock.tsx',
      notes: [
        { lines: [7, 7], text: 'Start. The function gets the latest number, so the effect itself does not use `seconds`.' },
        { lines: [8, 8], text: 'Stop. It is a function, because it should run later.' },
        { lines: [9, 9], text: 'Nothing from the component is used above, so the list is empty.' },
      ],
    },
    {
      stage: 'improved', title: 'A connection that follows a prop', sample: 'score.tsx',
      notes: [
        { lines: [17, 17], text: 'The effect uses `match`, so `match` is in the list.' },
        { lines: [18, 18], text: '`stop` belongs to this one connection. When the match changes, React calls it before it runs the effect again.' },
        { lines: [19, 19], text: '`connect` is not in the list, because it stands outside the component and never changes.' },
      ],
    },
    {
      stage: 'recommended', title: 'Let the browser follow your state', sample: 'video.tsx',
      notes: [
        { lines: [4, 4], text: 'The state says what should be. A button, a key or the parent can change it, and none of them has to know the video.' },
        { lines: [7, 10], text: 'The effect makes the video do it. No cleanup is needed, because playing or pausing twice does no harm.' },
      ],
    },
    {
      stage: 'typescript', title: 'Loading, without old answers', sample: 'profile.tsx',
      notes: [
        { lines: [10, 12], text: 'If the id changes before the answer is there, the cleanup marks this request as old, and its answer is ignored.' },
        { lines: [15, 15], text: 'The page shows an answer only if it belongs to this id. So nothing has to be emptied when the id changes.' },
        { lines: [4, 4], text: 'This is what loading takes at the least, and errors and repeated requests are still missing. In an application, use your framework or a library.' },
      ],
    },
    {
      stage: 'real-world', title: 'Give it a name', sample: 'use-window-width.tsx',
      notes: [
        { lines: [3, 13], text: 'The effect, its cleanup and its state are in a hook. Whoever uses it reads a width.' },
        { lines: [7, 9], text: 'The same function is added and removed. That is why it needs a name.' },
        { lines: [16, 16], text: 'The component says what it is about, and does not mention an effect at all.' },
      ],
    },
  ],

  playground: {
    files: ['score.tsx'], entry: 'score.tsx', component: 'App',
    tryThis: [
      'Open the console, and click Other match. In which order are the two lines logged?',
      'Remove `return stop`, and change the match a few times. How fast do the goals come now?',
      'Remove the list, `[match]`. What does the console say at every goal?',
      'Put `StrictMode` from React around `Score`. What is logged when it appears?',
    ],
  },

  applications: [
    { title: 'Live connections', why: 'Chats, prices and scores. Open while the component shows them, to the room or the match that it shows, and closed when it leaves.' },
    { title: 'Listening to the window', why: 'Its size, whether it is visible, a key pressed anywhere. Add the listener, and remove the same one.', sample: 'use-window-width.tsx' },
    { title: 'Video, audio and maps', why: 'They have commands, and no props for everything. An effect turns your state into those commands.', sample: 'video.tsx' },
    { title: 'Counting visits', why: 'That somebody has seen a page is not the result of a click. It happens because the component appeared, and so it belongs in an effect.' },
  ],

  mistakes: [
    { title: 'An effect for a click', kind: 'assumption', wrong: 'mistake-click-wrong.tsx', right: 'mistake-click-right.tsx', why: 'Order, then load the page again: the order is remembered, so the effect runs, and **it is sent a second time**. The reason for sending was the click, not that the button says “Ordered”. Put it where the click is handled.' },
    { title: 'Switching off the lint rule', kind: 'implementation', wrong: 'mistake-stale-wrong.tsx', right: 'mistake-stale-right.tsx', why: 'It counts to the first step, and stays there. The timer was made in the first run, and knows only the points and the step of that run. With a function, the effect no longer needs `points`, and the list is short and honest.' },
    { title: 'Keeping it from running twice', kind: 'maintainability', wrong: 'mistake-twice-wrong.tsx', right: 'mistake-twice-right.tsx', why: 'Strict Mode starts, stops and starts again. The ref forbids the second start, and so in development there is **no connection at all**. The same happens to a user when React brings back a part that it had put aside. With a cleanup, starting again is harmless.' },
    { title: 'The last answer wins', kind: 'implementation', wrong: 'mistake-race-wrong.tsx', right: 'mistake-race-right.tsx', why: 'Click team 1, then team 2. If the first answer is slow, the page says “Team 2” with the name of team 1. Requests do not always come back in order. The cleanup lets an effect ignore what it no longer wants.' },
    { title: 'Two things in one effect', kind: 'performance', wrong: 'mistake-two-wrong.tsx', right: 'mistake-two-right.tsx', why: 'Somebody changes the sound, and the connection to the match is closed and opened again. The two have nothing to do with each other. Give each its own effect, with its own list.' },
    { title: 'Moving without asking', kind: 'accessibility', wrong: 'mistake-moving-wrong.tsx', right: 'mistake-moving-right.tsx', why: 'The news changes every three seconds. Who reads slowly never gets to the end, and for some people the movement makes the whole page unreadable. Whatever moves by itself for more than five seconds needs a way to stop it.' },
  ],

  assessment: [
    { id: 'when', kind: 'single', objective: 0, prompt: 'When does React run an effect for the first time?', options: [
      { text: 'After the component is on the page', correct: true, because: 'First React renders and changes the page. Then it runs the effects.' },
      { text: 'While the component is rendering', correct: false, because: 'Rendering only describes the page. React notes the effect, and runs it later.' },
      { text: 'Before the component renders', correct: false, because: 'React learns about the effect only when the component runs.' },
      { text: 'When the cleanup is called', correct: false, because: 'The cleanup ends what the effect has started, so it always comes later.' },
    ] },
    { id: 'order', kind: 'predict', objective: 1, prompt: '`name` changes from “Tea” to “Work”, and later the component leaves the page. What is logged from the beginning?', sample: 'question-order.tsx', options: [
      { text: 'enter Tea, leave Tea, enter Work, leave Work', correct: true, because: 'React cleans up the old one before it starts the new one, and again when the component leaves.' },
      { text: 'enter Tea, enter Work, leave Tea, leave Work', correct: false, because: 'Then both would be open for a moment. React always stops first.' },
      { text: 'enter Tea, enter Work, leave Work', correct: false, because: 'The cleanup also runs when a value in the list has changed, not only at the end.' },
      { text: 'enter Tea, leave Work, enter Work, leave Work', correct: false, because: 'A cleanup belongs to the run that made it, and still knows “Tea”.' },
    ] },
    { id: 'list', kind: 'boolean', objective: 1, prompt: 'With the list, you decide how often an effect should run.', answer: false, because: 'The list says which values the effect uses. How often it runs follows from that. If it runs too often, change the effect.' },
    { id: 'open', kind: 'spot-bug', objective: 1, prompt: 'The user changes the match and then leaves the page. Two connections are still open. Which line starts something and throws away the way to end it?', sample: 'score-3.tsx', line: 8, because: '`connect` returns a function that ends the connection. Return that function from the effect, and list `match`.' },
    { id: 'need', kind: 'identify', objective: 2, prompt: 'Which of these needs an effect?', options: [
      { text: 'Stay connected to a chat while it is on the page', correct: true, because: 'The chat is outside React, and nobody clicks to keep it open.' },
      { text: 'Show the number of unread messages', correct: false, because: 'You can count them while rendering.' },
      { text: 'Send a message when somebody presses Enter', correct: false, because: 'There is an event, so there is a handler for it.' },
      { text: 'Empty the field after sending', correct: false, because: 'That belongs to the same handler that sends.' },
    ] },
    { id: 'strict', kind: 'scenario', objective: 1, prompt: 'In development, your component connects, disconnects and connects again as soon as it appears. What do you do?', options: [
      { text: 'Nothing. The cleanup works, and that is what Strict Mode wanted to see', correct: true, because: 'One connection is open in the end. In production it starts only once.' },
      { text: 'Keep it from starting again, with a ref', correct: false, because: 'Then it is stopped once and never started again.' },
      { text: 'Remove the cleanup', correct: false, because: 'Then two connections stay open, and in production one after each visit.' },
      { text: 'Remove Strict Mode', correct: false, because: 'Nothing is broken, and you would lose the warning for the next effect that is.' },
    ] },
    { id: 'buy', kind: 'scenario', objective: 2, prompt: 'After somebody buys something, the page should show a thank you and send the order. A colleague writes an effect that sends the order when `bought` is true. What is wrong with it?', options: [
      { text: 'The order may be sent again whenever the component appears with `bought` set', correct: true, because: 'The effect knows only that `bought` is true, and not that somebody has just clicked.' },
      { text: 'Effects cannot send anything', correct: false, because: 'They can. The question is whether the reason for it was a click or the page itself.' },
      { text: 'The order is sent before the page shows the thank you', correct: false, because: 'It is the other way round, and that would not be a problem.' },
      { text: 'Nothing, as long as the list is right', correct: false, because: 'The list can be right, and the order is still sent for the wrong reason.' },
    ] },
    { id: 'empty', kind: 'boolean', objective: 0, prompt: 'An effect without a list runs after every render of its component.', answer: true, because: 'React does not know what it depends on, so it stops and starts it each time.' },
  ],

  challenge: {
    title: 'Stay with the match', kind: 'fix', objective: 1,
    brief: '`LiveScore` counts the goals of a match. But it opens a new connection at every goal and closes none of them. It does not notice when the page shows another match. And Pause changes only the word on the button. `connect` starts a connection, and returns a function that ends it.',
    instructions: [
      'When the score appears, it connects to its match, once.',
      'Every goal is counted, also when two come right after each other. A goal does not start a new connection.',
      'When the match changes, it ends the old connection, and then starts the new one.',
      'Pause ends the connection. Go on starts it again, for the match that is shown by then.',
      'When the score leaves the page, no connection stays open.',
    ],
    hints: [
      'Say it as a sentence: while the score is on the page and not paused, stay connected to this match. Which three values does the effect use?',
      '`connect` returns a function. Keep it, and return it from the effect. React will call it at the right moment.',
      'The effect runs at every goal because it uses `goals`. Pass a function to `setGoals`, and it does not need to know the number.',
      'Begin the effect with `if (paused) return`. Then the list is `[match, connect, paused]`, and the rest follows.',
    ],
    starter: ['challenge/starter/live-score.tsx', 'challenge/starter/app.tsx'],
    solution: ['challenge/solution/live-score.tsx'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'The effect describes **a situation**, and not a sequence of steps: connected to this match, unless paused. React gets there by itself, whatever changes, and in whatever order.' },
      { type: 'code', sample: 'challenge/solution/live-score.tsx', marks: [10, 14] },
      { type: 'prose', text: 'Pausing needed no extra code in the button. It changes `paused`, the list contains `paused`, and the cleanup does the rest.' },
    ],
  },

  references: [
    { title: 'React: Synchronizing with effects', url: 'https://react.dev/learn/synchronizing-with-effects' },
    { title: 'React: Lifecycle of reactive effects', url: 'https://react.dev/learn/lifecycle-of-reactive-effects' },
    { title: 'React: You might not need an effect', url: 'https://react.dev/learn/you-might-not-need-an-effect' },
    { title: 'React: useEffect', url: 'https://react.dev/reference/react/useEffect' },
  ],
}
