import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'how-react-renders',
  cast: { frame: ['App'], square: ['Search'], ring: ['text'], bar: ['Field'], circle: ['Results'], triangle: ['Help'] },

  recap: {
    idea: 'When state changes, React runs the component that holds it and everything inside. Then it changes only what is different on the screen.',
    sample: 'recap.tsx',
    use: ['You want to know why a component runs', 'Typing feels slow, and you look for the part that runs too often'],
    avoid: ['A component runs often, but is quick. That is normal', 'You have not measured yet. Do that first'],
    remember: [
      'A trigger, then render, then commit.',
      'Rendering is calling your function. It does not mean that the screen changes.',
      'When a component runs, its children run too, whether their props changed or not.',
      'Keep state low. The less there is below it, the less has to run.',
    ],
  },

  discover: [
    { type: 'prose', text: 'You have a page with a text box and a chart. The chart takes a moment to draw. Since it is there, **typing feels sticky**: each letter appears a little late.' },
    { type: 'prose', text: 'The chart does not use the text at all. So why would it slow down the typing?' },
    { type: 'evolution', steps: [
      { label: '1. It runs every time', note: 'A `console.log` in the chart shows that it runs at **every letter**. The year has not changed. It is 2026 each time.', sample: 'page-all.tsx', marks: [8, 10] },
      { label: '2. Without props', note: 'Perhaps React thinks the year is new? You remove the prop, so that nothing at all can change. **The chart still runs at every letter.**', sample: 'page-no-props.tsx', marks: [10, 10] },
      { label: '3. Around React', note: 'You give up on state, and write the text into the page by hand. Typing is fast now. But React knows nothing about it. No other component can use the text, and when React draws this part anew, **the text is gone**.', sample: 'page-by-hand.tsx', marks: [4, 6] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**Guessing costs days.** Without knowing what makes React run a component, every attempt is a guess.',
      '**The page grows.** Ten quick components are fine. A hundred components, or one slow one, and everybody feels it.',
      '**Around React, there are two truths.** One is in your state, the other on the screen, and you have to keep them equal yourself.',
    ] },
    { type: 'prose', text: 'What exactly happens between a key press and a new picture on the screen, and **who decides which components run**?' },
  ],

  concept: [
    { type: 'prose', text: 'Between your code and the screen there are three steps. People say “it renders” for all of them, and that is where most confusion starts.' },
    { type: 'table', head: ['Step', 'What happens', 'Whose code runs'], rows: [
      ['1. Trigger', 'The app starts, or somebody sets state', 'Your event handler'],
      ['2. Render', 'React calls your components and collects what they return', 'Your components'],
      ['3. Commit', 'React changes the page where the result is different', 'React’s'],
    ] },
    { type: 'prose', text: 'After the commit, the browser paints the new picture. Then React runs your effects, if there are any.' },
    { type: 'callout', title: 'Rendering is not drawing', text: 'To render a component means to **call the function**. If it returns the same as last time, nothing on the page changes. A component can run a hundred times without the screen changing once.' },
    { type: 'heading', text: 'What makes a component run' },
    { type: 'list', items: [
      '**It is new on the page.** This is its first render.',
      '**Its own state was set** to another value.',
      '**Its parent runs.** React goes down through everything the parent returns.',
      '**A context that it reads has a new value.**',
    ] },
    { type: 'prose', text: 'Changed props are not on this list. A component gets new props **because** its parent runs, and it would run without them too. That is why removing the prop did not help the chart.' },
    { type: 'heading', text: 'What React leaves alone' },
    { type: 'list', items: [
      'Everything **above** the component whose state changed, and everything beside it.',
      'Content that was made higher up and handed down, such as `children`. It is still the same.',
      'Components that were told to skip: with `memo`, or by the React Compiler. They compare their props first.',
    ] },
    { type: 'heading', text: 'So where do you put the state?' },
    { type: 'prose', text: 'As low as you can. If only one part of the page needs a value, keep it in a component around that part. A change then runs that component, and nothing beside it.' },
    { type: 'code', sample: 'state-down.tsx', marks: [4, 16] },
    { type: 'prose', text: 'Here the chart is next to `Search`, not inside it. Typing does not run it any more, without any special tool.' },
    { type: 'heading', text: 'Coming and going' },
    { type: 'prose', text: 'When a component appears on the page for the first time, it is **mounted**: React creates its state. When it is no longer in what its parent returns, it is **unmounted**: React removes its elements and forgets its state. If it comes back later, it starts again from the beginning.' },
    { type: 'callout', title: 'Twice during development', text: 'In Strict Mode, React calls your components twice in development, to find ones that change something while they render. So a `console.log` may appear twice for one render. In production it does not.' },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['You describe the page, and React works out the changes', 'Control over the exact moment when your component runs'],
      ['The screen always matches the state', 'Some work that turns out to be unnecessary'],
      ['Several changes in one handler are shown together', 'Changing the page by hand'],
    ] },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**State Basics** explains why the new value arrives with the next render.',
      '**Children Composition** uses the fact that React skips content which is still the same.',
      '**Rules of React** says what a component may do, given that it can run at any time.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'Where it all starts', sample: 'root.tsx',
      notes: [
        { lines: [5, 5], text: 'A root connects React to one element of the page. An application usually has a single one.' },
        { lines: [6, 6], text: 'This triggers the first render. Next.js and other frameworks write these lines for you.' },
      ],
    },
    {
      stage: 'improved', title: 'A page with several parts', sample: 'search-page.tsx',
      notes: [
        { lines: [17, 17], text: 'The state is in `Search`, so a change runs `Search` and everything inside it.' },
        { lines: [20, 22], text: 'React calls these in order. `Help` runs as well, and that is fine, because it takes no time.' },
        { lines: [27, 29], text: '`App` runs once. Nothing above a state change runs again.' },
      ],
    },
    {
      stage: 'recommended', title: 'Move the state down', sample: 'state-down.tsx',
      notes: [
        { lines: [4, 12], text: 'The text and everything that shows it are now in one component.' },
        { lines: [15, 15], text: 'The chart stands beside it. `Page` has no state, so typing runs neither of them.' },
      ],
    },
    {
      stage: 'typescript', title: 'Measure before you change', sample: 'measured.tsx',
      notes: [
        { lines: [1, 1], text: '`Profiler` is part of React. `ProfilerOnRenderCallback` is the type of the function that it calls.' },
        { lines: [7, 9], text: 'It is called after each commit. `phase` says whether the part is new or was updated, and `actualDuration` how long rendering took.' },
        { lines: [10, 10], text: 'Put it around the part you want to know about. React DevTools shows the same for every component, without any code.' },
      ],
    },
    {
      stage: 'real-world', title: 'Watch a component come and go', sample: 'comes-and-goes.tsx',
      notes: [
        { lines: [7, 10], text: 'The effect runs when the note has appeared. The function it returns runs when the note leaves.' },
        { lines: [16, 16], text: 'Closing removes the note, and the typed text with it. When it opens again, it is a new note with an empty field.' },
      ],
    },
  ],

  playground: {
    files: ['search-page.tsx'], entry: 'search-page.tsx', component: 'App',
    tryThis: [
      'Add a `console.log` to every component, then type one letter. Which ones run?',
      'Make `Help` slow: before its `return`, add a loop that counts to 300 million. How does typing feel?',
      'Now keep `Help` out of it, without `memo`. Move it to a place where typing does not reach it.',
      'Type a letter, and then delete it. How many times did `Results` run?',
    ],
  },

  applications: [
    { title: 'Search above a long list', why: 'Every letter runs the list. Knowing this, you can decide whether the list is quick enough, or whether only a part of it should be drawn.' },
    { title: 'A page with a chart or a map', why: 'One slow component next to a field makes typing slow. Keep the field’s state beside the chart, not above it.', sample: 'state-down.tsx' },
    { title: 'Live numbers', why: 'A clock or a price changes every second. If its state is in a small component of its own, only that component runs every second, and not the whole page.' },
    { title: 'Finding out what is slow', why: 'The Profiler in React DevTools records a click, and shows which components ran and for how long. It answers the question before you change any code.', sample: 'measured.tsx' },
  ],

  mistakes: [
    { title: 'Expecting a component to run once', kind: 'assumption', wrong: 'mistake-once-wrong.tsx', right: 'mistake-once-right.tsx', why: 'Click the button, and your number is a different one. The component ran again, so it drew again. Something that should happen once does not belong in the component’s body. As the start of a state, it is drawn once and kept.' },
    { title: 'Changing the page by hand', kind: 'implementation', wrong: 'mistake-hand-wrong.tsx', right: 'mistake-hand-right.tsx', why: 'After saving, you type more, and the page still says “Saved”. React’s description did not change, so React leaves the sentence alone, and it stays wrong. Keep in state what was saved, and let the sentence follow from it.' },
    { title: 'Making React run on purpose', kind: 'maintainability', wrong: 'mistake-force-wrong.tsx', right: 'mistake-force-right.tsx', why: 'The number lives outside React, and a random number in state forces another run. Show two of these buttons, and the second one is wrong until something else runs it. If the page shows a value, the value belongs in state.' },
    { title: 'Hiding a slow part with CSS', kind: 'performance', wrong: 'mistake-hidden-wrong.tsx', right: 'mistake-hidden-right.tsx', why: 'Nobody sees the chart, and it still runs at every letter. `hidden` is for the browser. React renders what your component returns, visible or not. If it has nothing to keep, leave it out.' },
    { title: 'Using memo without looking', kind: 'overengineering', wrong: 'mistake-memo-wrong.tsx', right: 'mistake-memo-right.tsx', why: '`memo` skips a component when its props are the same. Here `style` is a new object at every run, so `Title` runs each time anyway, and compares first. It was never slow. Measure, then decide.' },
    { title: 'Starting again by accident', kind: 'accessibility', wrong: 'mistake-key-wrong.tsx', right: 'mistake-key-right.tsx', why: 'At the fourth digit the focus disappears from the field, and the fifth goes nowhere. With a new `key`, React sees a different form, so it removes the old one and makes another. People who use a keyboard or a screen reader are thrown out of the form.' },
  ],

  assessment: [
    { id: 'steps', kind: 'single', objective: 0, prompt: 'What does React do when it renders a component?', options: [
      { text: 'It calls the function, and takes what it returns', correct: true, because: 'Whether the screen changes is decided afterwards, in the commit.' },
      { text: 'It draws the component on the screen', correct: false, because: 'The browser draws, and only after React has changed the page in the commit.' },
      { text: 'It removes the old elements and creates new ones', correct: false, because: 'React changes only what is different. Most elements stay.' },
      { text: 'It compares the new props with the old ones', correct: false, because: 'Only components with `memo`, or compiled ones, do that first. The others simply run.' },
    ] },
    { id: 'type', kind: 'predict', objective: 1, prompt: 'The page is on the screen, and the user types one letter. Which components run?', sample: 'search-page.tsx', options: [
      { text: '`Search`, `Field`, `Results` and `Help`', correct: true, because: 'The state is in `Search`. React runs it and everything inside it.' },
      { text: '`Search`, `Field` and `Results`', correct: false, because: '`Help` has no props that could change, but its parent runs, so it runs too.' },
      { text: 'All of them, with `App` first', correct: false, because: 'React starts at the component whose state changed. `App` is above it.' },
      { text: 'Only `Field`', correct: false, because: '`Field` shows the text, but the state belongs to `Search`.' },
    ] },
    { id: 'same', kind: 'boolean', objective: 0, prompt: 'A component can run without anything changing on the screen.', answer: true, because: 'If it returns the same as last time, the commit finds no difference there and has nothing to do.' },
    { id: 'reason', kind: 'identify', objective: 1, prompt: 'Which of these makes a component run again?', options: [
      { text: 'Its parent runs', correct: true, because: 'React goes on with everything the parent returns, unless it is told to skip it.' },
      { text: 'A variable outside the component changes', correct: false, because: 'React does not watch ordinary variables.' },
      { text: 'A component inside it sets its own state', correct: false, because: 'React starts at that inner component and goes down, not up.' },
      { text: 'The user scrolls the page', correct: false, because: 'Scrolling is the browser’s work. It matters only if a handler sets state.' },
    ] },
    { id: 'hand', kind: 'spot-bug', objective: 0, prompt: 'You save, then type more, and the page still says “Saved”. Which line changes the page without React knowing?', sample: 'mistake-hand-wrong.tsx', line: 5, because: 'React did not write this text, so it has no reason to replace it later. Keep in state what was saved.' },
    { id: 'clock', kind: 'scenario', objective: 2, prompt: 'A dashboard shows the time. The state with the seconds is at the top of the page, and now the whole dashboard runs every second. What is the simplest fix?', options: [
      { text: 'Put the time and its state in a small component of its own', correct: true, because: 'Then only that component runs every second. Nothing beside it or above it is involved.' },
      { text: 'Put `memo` around every other component', correct: false, because: 'It may help, but it is far more work, and one new object in a prop makes it useless.' },
      { text: 'Write the time into the page by hand', correct: false, because: 'Then the page has a part that React knows nothing about.' },
      { text: 'Update the time once a minute', correct: false, because: 'That changes what people see, and the whole dashboard still runs for it.' },
    ] },
    { id: 'slow', kind: 'scenario', objective: 2, prompt: 'Somebody says that typing on a page is slow. What do you do first?', options: [
      { text: 'Record the typing with the Profiler in React DevTools', correct: true, because: 'It shows which components run and how long they take, so you change the right one.' },
      { text: 'Add `memo` to the largest component', correct: false, because: 'The largest one is not always the slow one, and you would not know whether it helped.' },
      { text: 'Split the page into more components', correct: false, because: 'More components do not make it quicker. What matters is where the state is.' },
      { text: 'Hide what is not needed with CSS', correct: false, because: 'React still runs what is hidden with CSS.' },
    ] },
    { id: 'gone', kind: 'boolean', objective: 1, prompt: 'A component leaves the page and comes back later. It still has the state that it had before.', answer: false, because: 'When a component is unmounted, React forgets its state. Later it starts with its first value again.' },
  ],

  challenge: {
    title: 'Give the report some peace', kind: 'refactor', objective: 2,
    brief: 'The dashboard shows a report that takes a fifth of a second to draw. It runs when you type a note, when you open the help, and twice when you change the year. The text box even loses the focus after each letter. Everything on the page should stay as it is, but the report should run only when there is a new one to show.',
    instructions: [
      'The dashboard starts with the report for 2026. “Earlier” and “Later” change the year.',
      'The user can type a note, and the page shows it below the field.',
      'Typing a note does not run `Report`.',
      'Opening and closing the help does not run `Report`.',
      'A new year runs `Report` once, with that year.',
      'The note stays when the year changes.',
    ],
    hints: [
      'For each state in `Dashboard`, ask who needs to know it. Only one of them concerns the report.',
      'Give the note a component of its own, with its own state, and do the same for the help. Then their changes no longer reach `Dashboard`.',
      'Put these components outside `Dashboard`. A component that is made inside another one is a new one at every run, and that is why the text box loses the focus.',
      'The report runs twice because the year is stored twice, and an effect copies one into the other. Give `year` straight to `Report`, and remove the effect.',
    ],
    starter: ['challenge/starter/dashboard.tsx', 'challenge/starter/app.tsx'],
    solution: ['challenge/solution/dashboard.tsx'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'Nothing was made faster. **The state moved down**, to the parts that use it. `Dashboard` now has only the year, and so it runs only when the year changes.' },
      { type: 'prose', text: '`Note` and the help are outside `Dashboard`, so React sees the same components every time and keeps their state. And the year exists once, so a new year is one change and not two.' },
      { type: 'code', sample: 'challenge/solution/dashboard.tsx', marks: [23, 34] },
    ],
  },

  references: [
    { title: 'React: Render and commit', url: 'https://react.dev/learn/render-and-commit' },
    { title: 'React: Preserving and resetting state', url: 'https://react.dev/learn/preserving-and-resetting-state' },
    { title: 'React: Profiler', url: 'https://react.dev/reference/react/Profiler' },
  ],
}
