import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'removing-effects',
  cast: { frame: ['PlanPage'], square: ['Workout'], circle: ['finishSet'], triangle: ['useEffect'], bar: ['key'], ring: ['done'] },

  recap: {
    idea: 'Ask why the code runs. Somebody clicked: put it in the handler, such as `finishSet`. It follows from other values: work it out while rendering. The component is on the page: `useEffect`.',
    sample: 'recap.tsx',
    use: ['An effect only sets state, or calls a function from props', 'Effects pass one click on to each other'],
    avoid: ['The effect keeps something outside React in step: a connection, a timer, the screen', 'Each step waits for an answer from the server'],
    remember: [
      'A handler may change several states and call the page. React puts it all into one pass.',
      'A `key` starts a component again. Put it on the part that should start again, and no higher.',
      'Setup for the whole app goes at the top of a module, not in an effect.',
      'The lint rule `react-hooks/set-state-in-effect` finds many of these effects, but not all.',
    ],
  },

  discover: [
    { type: 'prose', text: 'You are building a workout app. `Workout` shows one exercise at a time, and counts its sets. When all sets are done, the next exercise starts.' },
    { type: 'prose', text: 'You have learned that an effect runs when something changes. So you let one watch the sets.' },
    { type: 'evolution', steps: [
      { label: '1. Move on in an effect', note: '`finishSet` adds a set. An effect sees that all are done, and moves on. It works. But the last set of each exercise changes the page twice. After the third set of squats, it says **“Set 4 of 3”** in between.', sample: 'workout-1.tsx', marks: [9, 14] },
      { label: '2. The end', note: 'The page around it wants to save each workout. One more effect notes the end, and one more tells the page. The last click now goes round **four times**. The lint rule reports two of the three effects.', sample: 'workout-2.tsx', marks: [19, 25] },
      { label: '3. Another plan', note: 'People can change the plan during a workout, so a fourth effect starts again. Change from Full body to Legs at the third exercise. Legs has only two, and **the app saves a Legs workout that nobody did**.', sample: 'workout-3.tsx', marks: [27, 30] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**The reason is lost.** `finishSet` only adds a set. Why the page moves on, and why it saves, is spread over effects that know nothing about a click.',
      '**The order decides.** Effects run one after another, after the page has changed. With another plan, the effect for the end ran before the one that starts again.',
      '**There are states in between.** Each pass changes the page. In between, it holds states that never belonged together: a fourth set of three, or the end of a plan that has just begun.',
    ] },
    { type: 'prose', text: 'Nothing in this workout is outside React. A click changes some numbers, and that is all. So why are there effects at all?' },
  ],

  concept: [
    { type: 'prose', text: 'Before you write an effect, ask **why the code runs**. There are three answers, and each one has its own place.' },
    { type: 'table', head: ['It runs because', 'Put it', 'In the workout'], rows: [
      ['Somebody did something', 'In the handler of that event', 'The next exercise, the end, telling the page'],
      ['Other values changed', 'In rendering, as a constant', 'Whether the workout is over: `!exercise`'],
      ['The component is on the page', 'In an effect', 'Keeping the phone’s screen on during the workout'],
    ] },
    { type: 'prose', text: 'Every effect in the workout ran because somebody clicked Done. So all of it belongs in `finishSet`. A handler may change several states, and call the page as well. React puts all of it into one pass.' },
    { type: 'code', sample: 'workout.tsx', marks: [11, 20] },
    { type: 'heading', text: 'Where each effect goes' },
    { type: 'table', head: ['The effect', 'Instead', 'Taught in'], rows: [
      ['Works out a value from state or props', 'A constant, while rendering', 'Derived State'],
      ['Does something because somebody clicked', 'The handler of that click', 'Effects'],
      ['Takes a click further, through several states', 'The handler does all of it', 'This lesson'],
      ['Tells the parent what changed', 'Call its function in the handler', 'Where State Lives'],
      ['Starts all the state again when a prop changes', 'A `key` on the component', 'Keys and Identity'],
      ['Starts part of the state again', 'A `key` on a part below', 'This lesson'],
      ['Sends loaded data up to the parent', 'Load it in the parent, and pass it down', 'This lesson'],
      ['Prepares the whole app once', 'Code at the top of a module', 'This lesson'],
    ] },
    { type: 'heading', text: 'Part of the state' },
    { type: 'prose', text: 'A `key` starts a component again, with all its state. Often only part of it belongs to the plan. The rest between sets is a choice of the person, and should stay. Then put the `key` on the part with the sets, and keep the rest time above it.' },
    { type: 'callout', title: 'Setting state while rendering', text: 'A component may also set its own state while it renders, behind a condition such as “this is not the plan I saw last time”. React then runs it again at once, before it changes the page. It works, and it is hard to read. Use it only when neither a `key` nor a value worked out while rendering will do.' },
    { type: 'heading', text: 'Data goes down' },
    { type: 'compare', before: 'plans-up.tsx', after: 'plans-down.tsx', caption: 'In the first, the list loads the plans, and an effect sends the count up. The page changes three times, and first says “0 plans” above two plans. In the second, the page loads them and passes them down, and it changes once.' },
    { type: 'heading', text: 'Once for the whole app' },
    { type: 'prose', text: 'Some things should happen once, when the app starts, such as starting a library for error reports. An effect in the first component runs again whenever that component appears again. Code at the top of a module runs once, when the file is first loaded.' },
    { type: 'code', sample: 'app-start.ts' },
    { type: 'prose', text: 'In Next.js, the same file is also run on the server, where there is no `window`. That is why it asks first.' },
    { type: 'heading', text: 'When an effect is right' },
    { type: 'list', items: [
      '**Something outside React has to follow.** A connection, a timer, a video, or the lock that keeps the phone’s screen on.',
      '**Data has to follow a choice.** Loading is an effect, or better your framework’s job. When each list waits for the one before, a chain of effects is right, because each one waits for the server.',
      '**Something happens because the page is shown.** A visit counted for statistics happens because the page appeared, and not because of a click.',
    ] },
    { type: 'callout', title: 'The lint rule helps', text: '`react-hooks/set-state-in-effect`, one of React’s official lint rules, reports state that an effect sets straight away. It found two of the three effects in the workout. It cannot know that `onFinish` sets state in the page, so the third needs your own eyes.' },
    { type: 'callout', title: 'Pattern or API?', text: '`useEffect` is a **React API**. Removing the effects that it is not meant for is a way of working with it. There is nothing to import.' },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['One pass for each click, and no states in between', 'Short handlers: one handler now does the whole step'],
      ['The reason next to the change: you read one function', 'A habit. “When this changes, do that” is how many people think of effects'],
      ['Effects that mean something, because each one is needed', 'Some repetition when two handlers share a step. Give it a function'],
    ] },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Effects** explains what an effect is for, and how to stop what it starts.',
      '**Derived State** removes the effects that only work out a value.',
      '**Keys and Identity** shows how a key starts a component again.',
      '**Where State Lives** decides who owns the state, so that nobody has to be told in an effect.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'Do the whole step in the handler', sample: 'workout.tsx',
      notes: [
        { lines: [13, 16], text: 'Most clicks add one set, and nothing else.' },
        { lines: [17, 18], text: 'The last set of an exercise: the next one starts. Two states change, in one pass.' },
        { lines: [19, 19], text: 'The last set of all: the page is told here, because this is where the workout ends. No flag, and no effect.' },
        { lines: [22, 22], text: 'Whether it is over is worked out while rendering. `finished` is gone.' },
      ],
    },
    {
      stage: 'improved', title: 'Start again with a key', sample: 'plan-page.tsx',
      notes: [
        { lines: [18, 18], text: 'Another plan gives `Workout` another `key`, so React makes a new one, with its state at the start. The effect that started again is gone.' },
        { lines: [18, 18], text: '`onFinish` is a new function at every render. With an effect that listed it, that was a loop. Now nothing depends on it.' },
        { lines: [13, 13], text: 'The choice is outside `Workout`, so it keeps the focus when the workout starts again.' },
      ],
    },
    {
      stage: 'recommended', title: 'Start again only what belongs to the plan', sample: 'session.tsx',
      notes: [
        { lines: [12, 12], text: 'The `key` is on the part with the sets. When the plan changes, only that part starts again.' },
        { lines: [8, 8], text: 'The rest time belongs to the person, so it lives above the `key`, and stays.' },
      ],
    },
    {
      stage: 'typescript', title: 'Give the step a name', sample: 'progress.tsx',
      notes: [
        { lines: [6, 10], text: 'The whole step in one function, from one state to the next. It knows nothing about React, so you can test it with a plan and two numbers.' },
        { lines: [7, 8], text: 'This project checks indexes, so `plan.exercises[index]` may be `undefined`. TypeScript makes you think about the end.' },
        { lines: [18, 22], text: 'The handler asks the function, keeps the answer, and tells the page when it is over.' },
      ],
    },
    {
      stage: 'real-world', title: 'A chain that waits for the server', sample: 'picker.tsx',
      notes: [
        { lines: [12, 16], text: 'The exercises follow the chosen muscles. This is an effect: it keeps the list in step with the server.' },
        { lines: [18, 23], text: 'The tip follows the chosen exercise, so it waits for the list. Two effects in a chain, and each one is right.' },
        { lines: [25, 28], text: 'Choosing other muscles also empties the exercise. That happens because somebody chose, so it is in the handler.' },
        { lines: [41, 41], text: 'An answer counts only for what it was asked for. A late tip for squats is never shown under the exercises for the back.' },
      ],
    },
  ],

  playground: {
    files: ['playground.tsx', 'plans.ts', 'types.ts'], entry: 'playground.tsx', component: 'PlanPage',
    tryThis: [
      'Open the console, and do all ten sets. How many lines does the last click write?',
      'Move the work of the first effect into `finishSet`, and count again.',
      'Change to Legs during the third exercise. What does the page say, and what was saved?',
      'Remove `finished` and its two effects. How do you know that the workout is over, and where do you call `onFinish` now?',
    ],
  },

  applications: [
    { title: 'Forms with steps', why: 'Next checks the answers, moves on and keeps a draft. All of it happens because somebody pressed Next, so one handler does it, and no step is shown half done.' },
    { title: 'Editors', why: 'Open another document, and its history of changes starts again, while the zoom stays. A `key` on the part with the history does it.', sample: 'session.tsx' },
    { title: 'Lists that depend on each other', why: 'Country and city, or muscles and exercises. Each list comes from the server, so a chain of effects is right. Emptying the second choice is not an effect: it belongs to the first.', sample: 'picker.tsx' },
    { title: 'Starting the app', why: 'Error reports, saved settings, a check of the login. They belong to the app and not to a component, so they go at the top of a module.', sample: 'app-start.ts' },
  ],

  mistakes: [
    { title: 'Calling the page while rendering', kind: 'implementation', wrong: 'mistake-render-wrong.tsx', right: 'mistake-render-right.tsx', why: 'The effect was removed, and its call moved into rendering. React warns: “Cannot update a component while rendering a different component.” Each time the page saves, `Stretches` runs and calls it again. The stretches end because of a click, so call `onDone` there.' },
    { title: 'useMemo as an early effect', kind: 'assumption', wrong: 'mistake-memo-wrong.tsx', right: 'mistake-memo-right.tsx', why: 'A plan should count as seen once it is shown. With `useMemo`, it was counted three times, all before the card was on the page. React may run a component and not show it yet, for example while something beside it still loads. Here the effect was right: it runs when the card is there.' },
    { title: 'Remembering the last exercise', kind: 'overengineering', wrong: 'mistake-last-wrong.tsx', right: 'mistake-last-right.tsx', why: 'It works: when the exercise changes, the count starts again. But it costs a second state, a comparison, and a second run of `Sets` each time. A `key` with the name of the exercise says the same in one prop.' },
    { title: 'Hiding the passes with a layout effect', kind: 'performance', wrong: 'mistake-layout-wrong.tsx', right: 'mistake-layout-right.tsx', why: 'The browser may paint before an effect runs, so a page can show the pass in between. `useLayoutEffect` runs before the browser paints, so nobody sees it. But both passes still happen, and now the browser waits for them before it shows anything. The handler needs one.' },
    { title: 'A key above the choice', kind: 'accessibility', wrong: 'mistake-focus-wrong.tsx', right: 'mistake-focus-right.tsx', why: 'Choose another plan with the keyboard, and the focus is back at the start of the page. The `key` is on the whole screen, so React makes the select again, and the one that had the focus is gone. Put the `key` on `Workout`, below the choice.' },
    { title: 'Keeping it in step from the handlers', kind: 'maintainability', wrong: 'mistake-lock-wrong.tsx', right: 'mistake-lock-right.tsx', why: 'Start asks for the lock, and Stop releases it. But somebody can leave the page without pressing Stop, and then the screen stays on. There is no handler for leaving. The lock follows whether the workout runs, and an effect says that once, with its cleanup.' },
  ],

  assessment: [
    { id: 'why', kind: 'single', objective: 0, prompt: 'Which question tells you where a piece of code belongs?', options: [
      { text: 'Why does it run: because of an event, because of other values, or because the component is on the page?', correct: true, because: 'Each answer has its place: the handler, rendering, or an effect.' },
      { text: 'When should it run: at the start, or after a change?', correct: false, because: 'That is how effects are often explained, and it leads to an effect for everything.' },
      { text: 'Which values does it use?', correct: false, because: 'That gives the list of an effect, once you know that it should be one.' },
      { text: 'How often should it run?', correct: false, because: 'How often follows from why. The list of an effect does not decide it.' },
    ] },
    { id: 'passes', kind: 'predict', objective: 0, prompt: 'The button says “Round 3: 9 reps”. Somebody clicks it once. How many times does `Rounds` run?', sample: 'question-passes.tsx', options: [
      { text: '3', correct: true, because: 'Once for the click, once for the effect that starts round 4, and once for the effect that notes the end.' },
      { text: '1', correct: false, because: 'That would be so if the click did all of it in its handler.' },
      { text: '2', correct: false, because: 'The second effect sets state too, so there is a third pass.' },
      { text: '4', correct: false, because: 'The first effect sets two states, and React puts them into one pass.' },
    ] },
    { id: 'loop', kind: 'predict', objective: 1, prompt: 'What happens when `Finish` appears?', sample: 'question-loop.tsx', options: [
      { text: 'It saves again and again. React warns in the console, and does not stop it', correct: true, because: 'Each save runs `Page`, which makes a new function. The effect lists `onFinish`, so it runs again, and saves again.' },
      { text: 'It saves once', correct: false, because: 'Only if the function stayed the same. Here it is new at every render of `Page`.' },
      { text: 'It saves twice, because of Strict Mode', correct: false, because: 'There is no Strict Mode here, and the problem is the new function.' },
      { text: 'React stops it with “Too many re-renders”', correct: false, because: 'That error is for state set while rendering. For effects, React only warns.' },
    ] },
    { id: 'module', kind: 'boolean', objective: 1, prompt: 'Code at the top of a module runs once for each component that uses it.', answer: false, because: 'It runs once, when the file is first loaded, however many components import it. That makes it the place for setup of the whole app.' },
    { id: 'render', kind: 'boolean', objective: 1, prompt: 'A component may set its own state while it renders, if it does so behind a condition.', answer: true, because: 'React runs it again at once, before it changes the page. Without a condition it never ends, and React stops with “Too many re-renders”.' },
    { id: 'nobody', kind: 'spot-bug', objective: 0, prompt: 'Somebody changes to a shorter plan during the workout, and the app saves a workout that nobody did. Which line decides too early that the workout is over?', sample: 'workout-3.tsx', line: 20, because: 'With the new plan, `index` is still 2, and Legs has two exercises. This effect runs before the one that starts again, so `finished` stays true. Work the end out while rendering: `!exercise`.' },
    { id: 'part', kind: 'scenario', objective: 1, prompt: 'When the plan changes, the sets should start again, and the chosen rest time should stay. What do you do?', options: [
      { text: 'Put a `key` on the part with the sets, and keep the rest time above it', correct: true, because: 'React makes that part new, and leaves the rest alone.' },
      { text: 'An effect that sets the sets back when the plan changes', correct: false, because: 'It comes one pass late, and in that pass the old sets meet the new plan.' },
      { text: 'A `key` on the whole screen', correct: false, because: 'The rest time would start again too, and the choice of plan would lose the focus.' },
      { text: 'Keep the last plan in state as well, and compare it while rendering', correct: false, because: 'It works, and it costs a second state and a second run. A `key` says the same.' },
    ] },
    { id: 'stay', kind: 'identify', objective: 2, prompt: 'Which of these effects should stay?', options: [
      { text: 'One that keeps the phone’s screen on while a workout runs', correct: true, because: 'The screen is outside React, and nobody clicks to keep it on.' },
      { text: 'One that moves to the next exercise when all sets are done', correct: false, because: 'That is the work of the click on Done.' },
      { text: 'One that tells the page when the workout is over', correct: false, because: 'The click that ends the workout can tell the page.' },
      { text: 'One that sets the sets back to 0 when the plan changes', correct: false, because: 'A `key` does that, without a pass in between.' },
    ] },
  ],

  challenge: {
    title: 'A session without detours', kind: 'refactor', objective: 1,
    brief: '`Session` runs a workout with Done, Skip and a rest time. Its author let effects do the steps: counting sets, moving on, noting the end, telling the page, and starting again with another plan. Each click now goes round several times, Skip counts a set, and the page can be told more than once. Only one of the six effects is right.',
    instructions: [
      'Done counts a set. After the last set of an exercise, the next one starts. After the last exercise, the page says “Well done!” and how many sets were done.',
      'Skip goes to the next exercise, and counts no set.',
      'Each click changes the page once.',
      '`onFinish` is called once, with the number of sets, when the workout ends.',
      'With another plan, the workout starts at its first exercise, from the first pass on. The rest time stays.',
      'While the workout runs, the lock keeps the phone’s screen on. When the session leaves the page, the lock is released.',
    ],
    hints: [
      'Go through the effects one by one, and ask why each one runs. Five of them run because somebody clicked. One runs because the session is on the page.',
      'Write one function, `moveOn(sets)`, for what Done and Skip share: the next exercise, and perhaps the end. Done calls it after the last set of an exercise, and Skip calls it at once.',
      'The workout is over when there is no exercise at `index`, so `over` needs no state. Tell the page in `moveOn`, when the next index is past the last exercise.',
      'Move `index`, `done` and `sets` into a component below `Session`, and give it `key={plan.name}`. The rest time stays in `Session`, above the `key`.',
    ],
    starter: ['challenge/starter/session.tsx', 'challenge/starter/app.tsx'],
    solution: ['challenge/solution/session.tsx'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'Five effects ran because somebody clicked. They are now two handlers, and **Done and Skip share `moveOn`**, which knows the next exercise and the end.' },
      { type: 'code', sample: 'challenge/solution/session.tsx', marks: [39, 54] },
      { type: 'prose', text: 'The part that belongs to the plan starts again with a `key`, below the rest time. The lock stayed in an effect: the phone’s screen has to follow whether the workout runs, whatever started or ended it.' },
      { type: 'code', sample: 'challenge/solution/session.tsx', marks: [31, 37] },
    ],
  },

  references: [
    { title: 'React: You might not need an effect', url: 'https://react.dev/learn/you-might-not-need-an-effect' },
    { title: 'React: Preserving and resetting state', url: 'https://react.dev/learn/preserving-and-resetting-state' },
    { title: 'React: Removing effect dependencies', url: 'https://react.dev/learn/removing-effect-dependencies' },
    { title: 'MDN: Screen Wake Lock API', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Screen_Wake_Lock_API' },
  ],
}
