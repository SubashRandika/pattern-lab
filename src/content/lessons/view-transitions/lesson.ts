import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'view-transitions',
  cast: { frame: ['Collection'], bar: ['startTransition'], square: ['ViewTransition'], circle: ['ObjectPage'], ring: ['name', 'picture-2'], triangle: ['addTransitionType'] },

  recap: {
    idea: '`ViewTransition` marks the parts that the browser animates when React changes them in a transition, a deferred value or a Suspense reveal. Every other update changes the page at once.',
    sample: 'recap.tsx',
    use: ['Moving between views, where visitors should see where things went', 'A card that becomes a page', 'Lists whose items come, go and move'],
    avoid: ['Updates that must be instant, such as the text in a field', 'Telling visitors something only through the animation'],
    remember: [
      'Only transitions, deferred values and Suspense reveals animate. A plain `setState` and `flushSync` do not.',
      'Put `ViewTransition` outermost in the part that appears or goes, not inside it.',
      'One `name` on the old element and the new one moves one into the other. A name must be unique on the page.',
      'Name the change with `addTransitionType`, give each type a class, and stop the animations for reduced motion.',
    ],
  },

  discover: [
    { type: 'prose', text: 'You are building a museum’s online collection. Visitors browse a grid of objects, open one, and step through the others with Next and Previous. Every change swaps the whole page, and visitors lose track of what moved where.' },
    { type: 'evolution', steps: [
      { label: '1. Change the page', note: 'A click sets the state, and in the next frame the grid has gone and the object’s page is there. **Nothing shows that the small tea bowl became the large one**, or that Next went forward.', sample: 'collection-1.tsx', marks: [10, 11] },
      { label: '2. Animate it by hand', note: 'A fade, written by hand: hide the page, wait for the fade, change the state, show it again. **Every click now waits 250 ms**, a second click in that time opens one object and then the other, the picture still jumps from the card to the page, and the fade runs for visitors who asked their system for less motion.', sample: 'collection-2.tsx', marks: [11, 17] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**Two pages at once.** To move a picture from the grid to the page, you need the old page and the new one on screen together, while React keeps only one.',
      '**Each change its own animation.** Next should slide left, Previous right, and opening should move the picture. Timers and classes for each grow fast.',
      '**Not for everyone.** Some visitors get dizzy from motion, and some browsers cannot animate this way at all.',
    ] },
    { type: 'prose', text: 'How does a React page animate between what was and what is, without holding back the update?' },
  ],

  concept: [
    { type: 'prose', text: 'A **view transition** is a browser feature. The browser takes a picture of the page, lets the page change, takes a picture of the new page and animates from one to the other: by default, a fade. `ViewTransition` lets React decide **when** that happens and **which parts** animate on their own.' },
    { type: 'heading', text: 'What animates' },
    { type: 'table', head: ['The update', 'Animates?'], rows: [
      ['A state set in `startTransition`', 'Yes'],
      ['A deferred value catching up', 'Yes'],
      ['A `Suspense` boundary showing its content', 'Yes'],
      ['A state set directly, as in a click handler', 'No, the page changes at once'],
      ['A state set in `flushSync`', 'No'],
      ['Any update, with no `ViewTransition` on the page', 'No, also in a transition'],
    ] },
    { type: 'prose', text: 'So a search field shows each letter at once, and the results follow with an animation. For the visitor, what is urgent stays urgent.' },
    { type: 'heading', text: 'Enter, exit, update and share' },
    { type: 'prose', text: 'In a transition, React looks at each `ViewTransition` and what happened to it:' },
    { type: 'table', head: ['What happened', 'Called', 'By default'], rows: [
      ['It was added', '`enter`', 'Fades in'],
      ['It was removed', '`exit`', 'Fades out'],
      ['What is inside changed, or a part near it moved it', '`update`', 'Fades over, and moves to its new place'],
      ['One with a `name` was removed, and one with the same `name` added', '`share`', 'Moves and grows from the old place to the new'],
    ] },
    { type: 'prose', text: 'Only the outermost `ViewTransition` of the part that is added or removed counts. One inside a `section` that appears does nothing.' },
    { type: 'code', sample: 'basic.tsx', marks: [8, 13] },
    { type: 'heading', text: 'A picture that moves' },
    { type: 'prose', text: 'Give the card’s picture and the page’s picture the same `name`, built from the object’s id. When the grid goes and the page comes, React names both `picture-2`, and the browser moves the small picture into the large one. Only a pair is named: the other cards go with the page. A name must be unique on the page, so it comes from the data, never a fixed text.' },
    { type: 'code', sample: 'pages.tsx', marks: [14, 14] },
    { type: 'heading', text: 'A class for each change' },
    { type: 'prose', text: 'Call `addTransitionType` inside `startTransition` to name the change, such as `next`. Each prop then takes a class, or an object with a class for each type and `default` for the rest. React puts the class on the element during the transition, and your CSS animates it with `::view-transition-old(.to-left)` and `::view-transition-new(.from-right)`. The class `none` gives the part no animation of its own.' },
    { type: 'code', sample: 'slides.ts', marks: [5, 13] },
    { type: 'heading', text: 'Less motion, or none' },
    { type: 'prose', text: 'React starts view transitions also for visitors who asked for less motion, and the browser’s own fades and moves run too. Stop them in your CSS with `prefers-reduced-motion`. The page still changes, at once.' },
    { type: 'prose', text: 'In a browser without the View Transition API, React changes the page at once, without an error. So the animation may never be seen: the page must make sense without it. Here the heading says which object is open.' },
    { type: 'callout', title: 'Pattern or API?', text: '`ViewTransition` and `addTransitionType` are **React APIs**, checked here with React 19.3. They drive the browser’s View Transition API, which does the animating.' },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['Animations that never hold back an update', 'Only updates in transitions, deferred values and Suspense reveals animate'],
      ['A picture that moves from one view to another, with two lines', 'Names that must be unique on the page'],
      ['An animation for each kind of change, in CSS', 'CSS for each class, and a rule for reduced motion'],
    ] },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Transitions** marks updates as not urgent, which is what lets them animate.',
      '**Deferred Values** keeps a field quick while the results follow.',
      '**Suspense** shows content when it arrives, and that reveal can animate too.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'One part that fades', sample: 'basic.tsx',
      notes: [
        { lines: [8, 8], text: 'Opening an object, and going back, set the state in `startTransition`.' },
        { lines: [11, 13], text: 'One `ViewTransition` around what changes. Its content changes, so the browser fades from the grid to the page.' },
      ],
    },
    {
      stage: 'improved', title: 'A picture that moves', sample: 'pages.tsx',
      notes: [
        { lines: [6, 6], text: 'The name comes from the object’s id, so each card has its own.' },
        { lines: [14, 14], text: 'The card’s picture, with its name.' },
        { lines: [31, 31], text: 'The page’s picture, with the same name. The browser moves the card’s picture here, and back when the visitor returns to the grid.' },
      ],
    },
    {
      stage: 'recommended', title: 'Next and Previous slide', sample: 'collection.tsx',
      notes: [
        { lines: [11, 14], text: 'Every change is a transition. Next and Previous also name their type with `addTransitionType`.' },
        { lines: [19, 19], text: 'The CSS for the classes, with the rule for reduced motion.' },
        { lines: [21, 21], text: 'The `key` makes each object’s page a new one: the old page exits with `to-left`, and the new one enters with `from-right`. Opening from the grid has no type, so the page uses `none`, and only the picture moves.' },
      ],
    },
    {
      stage: 'typescript', title: 'Typed classes', sample: 'slides.ts',
      notes: [
        { lines: [1, 3], text: '`ViewTransitionClassPerType` comes from React’s types. `Direction` lists the types this page uses.' },
        { lines: [6, 7], text: 'A class for each type, and `default` for every other change.' },
        { lines: [19, 21], text: 'For reduced motion, no animation at all, also for the browser’s own fades and moves.' },
      ],
    },
    {
      stage: 'real-world', title: 'Search results that move', sample: 'search.tsx',
      notes: [
        { lines: [7, 7], text: 'The field changes at once. The results follow with a deferred value, in a render that can animate.' },
        { lines: [15, 17], text: 'A `ViewTransition` for each result, with its key. Results that go fade out, and those that stay move to their new places.' },
      ],
    },
  ],

  playground: {
    files: ['collection.tsx', 'pages.tsx', 'slides.ts', 'museum-data.ts', 'parts.tsx'], entry: 'collection.tsx', component: 'Collection',
    tryThis: [
      'Open “Tea bowl”, then press Next and Previous. Which class in `slides.ts` makes each slide?',
      'In `collection.tsx`, set the state without `startTransition`. What is left of the animations?',
      'In `pages.tsx`, add `-small` to the card’s name. What does the picture do now?',
    ],
  },

  mistakes: [
    { title: 'A plain update', kind: 'implementation', wrong: 'mistake-plain-wrong.tsx', right: 'mistake-plain-right.tsx', why: 'The `ViewTransition` is there, but nothing animates: the click sets the state directly, and React changes the page at once. Set it in `startTransition`. The other ways in are a deferred value and a Suspense reveal.' },
    { title: 'One name for every card', kind: 'implementation', wrong: 'mistake-name-wrong.tsx', right: 'mistake-name-right.tsx', why: 'Six cards named `picture`. React reports that two `ViewTransition`s with the same name are on the page at once, which the browser cannot animate. Build each name from the data, such as `picture-2`.' },
    { title: 'Inside what appears', kind: 'assumption', wrong: 'mistake-inside-wrong.tsx', right: 'mistake-inside-right.tsx', why: 'The notes appear without sliding down. The `section` was added, and the `ViewTransition` inside it was added with it, so it is not the outermost one, and React starts no view transition at all. Put the `ViewTransition` around the `section`.' },
    { title: 'Motion for everyone', kind: 'accessibility', wrong: 'mistake-motion-wrong.ts', right: 'mistake-motion-right.ts', why: 'React starts the view transition also for visitors who asked their system for less motion, and the pages slide for them too. A rule for `prefers-reduced-motion` stops every animation, the browser’s own included. The page still changes.' },
  ],

  assessment: [
    { id: 'inside', kind: 'predict', objective: 0, prompt: 'The visitor clicks “Read the notes”. What do they see?', sample: 'mistake-inside-wrong.tsx', options: [
      { text: 'The notes appear at once, without an animation', correct: true, because: 'The `ViewTransition` was added together with the `section` around it, so it is not the outermost part that was added. React starts no view transition.' },
      { text: 'The notes slide down', correct: false, because: 'That needs the `ViewTransition` around the `section`, as the outermost part that is added.' },
      { text: 'The whole page fades over', correct: false, because: 'With no `ViewTransition` to animate, React does not ask the browser for a view transition at all.' },
      { text: 'An error, because the class `slide-down` has no CSS', correct: false, because: 'A class without CSS is not an error. Here React does not even use it.' },
    ] },
    { id: 'clocks', kind: 'spot-bug', objective: 0, prompt: 'Choosing “All” animates the list, and choosing “Clocks” does not. Which line causes it?', sample: 'question-bug.tsx', line: 10, because: 'Line 10 sets the state directly, so React changes the list at once. Only line 11 sets it in `startTransition`, which can animate.' },
    { id: 'reduced', kind: 'boolean', objective: 2, prompt: 'React leaves out view transitions when the visitor’s system asks for reduced motion.', answer: false, because: 'React starts them all the same, and the browser runs its own fades and moves. A rule for `prefers-reduced-motion` in your CSS stops them.' },
    { id: 'classname', kind: 'single', objective: 1, prompt: 'An older example writes `<ViewTransition className="slide">`. What does React 19.3 do?', options: [
      { text: 'It logs that `ViewTransition` does not accept `className`, which has been renamed to `default`', correct: true, because: 'The prop for every change is now `default`. `enter`, `exit`, `update` and `share` set the class for one kind of change.' },
      { text: 'It uses `slide` for every change', correct: false, because: 'That is what `default` does now. React refuses `className` with a message.' },
      { text: 'It puts `class="slide"` on the element', correct: false, because: '`ViewTransition` renders no element of its own, and React refuses the prop.' },
      { text: 'Nothing: the prop is passed on to the browser', correct: false, because: 'React checks the prop, and says that it has been renamed to `default`.' },
    ] },
    { id: 'slides', kind: 'scenario', objective: 1, prompt: 'Next should slide the page to the left, Previous to the right, and going back to the grid should only move the picture. What do you write?', options: [
      { text: '`addTransitionType` with `next` or `previous` in their transitions, and `enter` and `exit` with a class for each type and `none` as `default`', correct: true, because: 'Each change gets its class from its type. Going back has no type, so the page has no animation of its own, and only the named picture moves.' },
      { text: 'A `className` that changes with a state saying which button was pressed', correct: false, because: '`ViewTransition` has no `className`, and a state set for the animation would render the page again.' },
      { text: 'Three `ViewTransition`s around the page, one for each direction', correct: false, because: 'One `ViewTransition` takes a class for each type, so the choice stays in one place, next to the CSS that animates it.' },
      { text: 'A `setTimeout` that adds the class before the state changes', correct: false, because: 'That holds back every click, as the fade written by hand did. Types are given to the transition itself.' },
    ] },
    { id: 'which', kind: 'identify', objective: 0, prompt: 'A `ViewTransition` wraps the results. Which of these updates animates them?', options: [
      { text: 'A deferred value of the search text catching up', correct: true, because: 'A deferred value catches up in a render that can animate, like a transition.' },
      { text: '`setResults` called in the field’s `onChange`', correct: false, because: 'A state set directly changes the page at once.' },
      { text: '`setResults` called inside `flushSync`', correct: false, because: '`flushSync` changes the page at once, too.' },
      { text: 'The first render of the page', correct: false, because: 'Nothing was on screen before, and nothing ran in a transition.' },
    ] },
    { id: 'nobrowser', kind: 'single', objective: 2, prompt: 'A visitor’s browser has no View Transition API. What happens when they press Next?', options: [
      { text: 'The next object shows at once, without an animation or an error', correct: true, because: 'React changes the page as it would without `ViewTransition`. The page must make sense without the animation.' },
      { text: 'React throws an error, and the nearest error boundary shows', correct: false, because: 'React checks for the API, and simply changes the page.' },
      { text: 'React animates it with CSS instead', correct: false, because: 'The animation is the browser’s. Without the API, there is none.' },
      { text: 'Nothing changes until the page is reloaded', correct: false, because: 'The update happens as usual. Only the animation is missing.' },
    ] },
  ],

  references: [
    { title: 'React: ViewTransition', url: 'https://react.dev/reference/react/ViewTransition' },
    { title: 'React: addTransitionType', url: 'https://react.dev/reference/react/addTransitionType' },
    { title: 'React: startTransition', url: 'https://react.dev/reference/react/startTransition' },
    { title: 'MDN: View Transition API', url: 'https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API' },
    { title: 'MDN: prefers-reduced-motion', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion' },
  ],
}
