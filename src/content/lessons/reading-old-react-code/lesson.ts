import type { Lesson } from '@/content/schema'

export const lesson: Lesson = {
  id: 'reading-old-react-code',
  cast: { circle: ['PriceTag'], triangle: ['AuctionPrice'], square: ['OfferForm'], ring: ['currency'], bar: ['Total'] },

  recap: {
    idea: 'Old React code falls into four groups: silent, gone, warned about, and fine. Look for the silent changes first, repair the rest with small steps, and leave what is fine.',
    sample: 'recap.tsx',
    use: ['You move an old app to React 19', 'You meet a piece of React that nobody in the team knows'],
    avoid: ['The old part works, and you have no reason to change it'],
    remember: [
      '`defaultProps` on a function are ignored, without a word.',
      '`propTypes` are never called.',
      '`UNSAFE_` in front of a name stops the warning, and repairs nothing.',
      'Classes, `forwardRef` and `<Context.Provider>` still work.',
    ],
  },

  discover: [
    { type: 'prose', text: 'A stamp dealer has had the same online shop since 2016. You move it to React 19. TypeScript finds nothing, the shop starts, and the console is empty. The next day a customer writes: some prices have no currency, and one invoice asks €123 for a stamp of €12.' },
    { type: 'evolution', steps: [
      { label: '1. A price without its €', note: '`PriceTag` gets its `currency` from `defaultProps`. React 19 **ignores them on a function**, so the page shows “12”. TypeScript still believes in them, and does not miss the prop either.', sample: 'price-tag.tsx', marks: [7, 7] },
      { label: '2. A price that is right', note: '`AuctionPrice` says the same in a class, and still shows “€30”. That is why only **some** prices are wrong, and why a quick look at the shop was not enough.', sample: 'auction-price.tsx', marks: [6, 6] },
      { label: '3. A check that sleeps', note: 'The price arrives from the server as the text “12”. With 3 for postage, `Total` makes **“123”** of it. The `propTypes` were there to report this. React 19 never calls them.', sample: 'total.tsx', marks: [9, 12] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**No error does not mean no change.** The worst changes are the ones that say nothing.',
      '**Old code comes in many styles.** One shop has three ways to load data, and two ways to share logic.',
      '**The people who wrote it have left.** The only description is the code.',
    ] },
    { type: 'prose', text: 'You could write the shop again. But most of it works. Which parts have to change, and which do you only have to understand?' },
  ],

  concept: [
    { type: 'prose', text: 'When you find an old piece, do not ask how old it is. Ask **what React does with it today**. There are four answers. The first three groups were tested line by line with React 19.3.1.' },
    { type: 'heading', text: '1. Silent: it does something else' },
    { type: 'prose', text: 'Search for these before anything else, because nobody will tell you about them.' },
    { type: 'table', head: ['What you find', 'What to write now'], rows: [
      ['`defaultProps` on a function, also inside `memo` or `forwardRef`', 'A default in the parameters: `currency = \'€\'`'],
      ['`propTypes`', 'Types in TypeScript, and a check where data arrives'],
      ['`mixins` in a class', 'A custom hook'],
    ] },
    { type: 'heading', text: '2. Gone: it stops' },
    { type: 'prose', text: 'These you notice at once, if somebody opens the page.' },
    { type: 'table', head: ['What you find', 'What to write now'], rows: [
      ['`ReactDOM.render`', '`createRoot`, from `react-dom/client`'],
      ['`hydrate`, also from `ReactDOM`', '`hydrateRoot`, from the same place'],
      ['`findDOMNode`', 'A ref on the element'],
      ['`createClass`', 'A function. Each of its mixins becomes a hook'],
      ['`ref="field"`', '`useRef`, or `createRef` in a class'],
      ['`contextTypes`', '`createContext`. Until then the value is missing, and the console says so'],
      ['A link to `javascript:…`', 'A `button`. React replaces the address with one that throws'],
      ['`react-dom/test-utils`', 'Testing Library. Only `act` is left'],
    ] },
    { type: 'heading', text: '3. Warned about: it still runs' },
    { type: 'table', head: ['What you find', 'What to write now'], rows: [
      ['Methods with `Will` in their names, except the one for unmounting', 'The methods with `Did` in their names, or a function'],
      ['`useFormState`', '`useActionState`, from `react`'],
      ['`element.ref`', 'The `ref` in its props'],
    ] },
    { type: 'heading', text: '4. Fine: leave it' },
    { type: 'table', head: ['What you find', 'In new code'], rows: [
      ['A class, also with `defaultProps`', 'A function'],
      ['`forwardRef`', '`ref` as an ordinary prop'],
      ['`.Provider` after the name of a context', 'The name alone'],
      ['A higher-order component or a render prop that shares logic', 'A custom hook'],
      ['A class that loads data when it appears', 'A data library, a framework, or an effect that also cleans up'],
      ['A wrapper that loads a component later', '`lazy` and `Suspense`'],
    ] },
    { type: 'prose', text: 'The last two run, but look at them closely. Old loading code often forgets that a prop can change, or that an answer can come too late.' },
    { type: 'heading', text: 'An order for the move' },
    { type: 'list', items: [
      '**Look at the packages.** Which of them do not allow React 19 yet? They contain old code too, and it can be just as silent.',
      '**Write a few tests** for the pages that earn the money. Test what a visitor sees, such as “€12”.',
      '**Repair group 1.** All of it also works in the old version, so you can release it before the move.',
      '**Go to React 18.3 first.** According to React’s documentation, it works like 18.2 and warns about what 19 removes.',
      '**Repair group 2, and move.** React’s team offers codemods, which are programs that rewrite some of these lines for you. Read what they change.',
      '**Group 3 can wait for a while. Group 4 can stay.** Change a part when you have to work on it anyway.',
    ] },
    { type: 'callout', title: 'What the sources are', text: 'We tested what React 19 does. What older versions did, and what 18.3 warns about, comes from React’s documentation, and we did not run it. If your shop stands on a version before 18, read the upgrade guide of each step.' },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Class Components** teaches how to read and repair a class.',
      '**Higher-Order Components** and **Container and Presentational Components** explain two old ways to divide an app.',
      '**Refs as Props** is about `forwardRef` and the refs of today.',
      '**Render Props** and **Custom Hooks** show the same logic before and after.',
    ] },
  ],

  implementation: [
    {
      stage: 'basic', title: 'Read it', sample: 'offer-form-1.tsx',
      notes: [
        { lines: [6, 6], text: 'Group 2. The form asks for a value from above, in the old way. It gets nothing, so the label ends with “in”.' },
        { lines: [11, 13], text: 'Group 3. It should start again for another stamp. But it runs whenever the page renders, so an offer that somebody typed is **lost**.' },
        { lines: [5, 5], text: 'Group 4. A class. That alone is no reason to touch it.' },
      ],
    },
    {
      stage: 'improved', title: 'The smallest repair', sample: 'offer-form-2.tsx',
      notes: [
        { lines: [7, 8], text: 'One name changes, from `contextTypes` to `contextType`, and it takes a context made with `createContext`. A class can read only one this way.' },
        { lines: [12, 15], text: 'It runs after a change, and starts again only when the stamp is another one. The typed offer stays.' },
        { lines: [17, 20], text: 'The rest is as it was. This repair takes minutes, and is good enough for the move.' },
      ],
    },
    {
      stage: 'recommended', title: 'When you work on it anyway', sample: 'offer-form.tsx',
      notes: [
        { lines: [8, 8], text: 'The same form as a function.' },
        { lines: [6, 6], text: 'No code compares stamps any more. The page gives a `key`, and React starts a new form for a new stamp.' },
      ],
    },
    {
      stage: 'real-world', title: 'React in a part of an old page', sample: 'main.tsx',
      notes: [
        { lines: [5, 7], text: 'Old pages often come from another program, and only some of them have this box.' },
        { lines: [8, 8], text: 'It takes the place of `ReactDOM.render(…, box)`. A page may have several roots, one for each box.' },
        { lines: [9, 9], text: 'Two roots do not share a context, so each needs its own provider.' },
      ],
    },
  ],

  mistakes: [
    { title: 'UNSAFE_ as a repair', kind: 'assumption', wrong: 'mistake-unsafe-wrong.tsx', right: 'mistake-unsafe-right.tsx', why: 'The new name stops the warning, and even the lint rule proposes it. But the method does what it always did: each time the page renders, the typed note is gone. The prefix is a mark for “look at this again”. Strict Mode still reports it.' },
    { title: 'A new root for each update', kind: 'implementation', wrong: 'mistake-root-wrong.tsx', right: 'mistake-root-right.tsx', why: 'Old code called `ReactDOM.render` again to update a page. If you only change the name, each call makes a second root in the same box. React reports it, and what the visitor typed is lost. Make the root once, keep it, and call its `render` again.' },
    { title: 'Trusting a check that never runs', kind: 'assumption', wrong: 'mistake-check-wrong.tsx', right: 'mistake-check-right.tsx', why: 'The comment was true once. Now nothing complains, and the invoice says €123. TypeScript cannot help either, because `as never` silenced it. Check data where it enters the app, and turn it into what the components expect.' },
  ],

  assessment: [
    { id: 'tags', kind: 'predict', objective: 0, prompt: 'Both components of this lesson have `defaultProps` with €. What does React 19 show?', sample: 'question-tags.tsx', options: [
      { text: 'Now 12, at the auction €30', correct: true, because: '`PriceTag` is a function, so its `defaultProps` are ignored. `AuctionPrice` is a class, where they still work.' },
      { text: 'Now €12, at the auction €30', correct: false, because: 'That was so before React 19. For functions, the default has to stand in the parameters now.' },
      { text: 'Now 12, at the auction 30', correct: false, because: 'On a class, `defaultProps` still work.' },
      { text: 'Nothing, because React throws an error', correct: false, because: 'There is not even a warning. That is why this change is dangerous.' },
    ] },
    { id: 'silent', kind: 'identify', objective: 0, prompt: 'A page uses these four. After the move to React 19, for which one do you get no message at all?', options: [
      { text: '`propTypes` on a function', correct: true, because: 'React no longer calls them, and does not say so.' },
      { text: '`ReactDOM.render`', correct: false, because: 'It is gone, so the call throws an error.' },
      { text: 'A string as a ref', correct: false, because: 'React throws: “Expected ref to be a function”.' },
      { text: '`componentWillMount`', correct: false, because: 'It still runs, with a warning in the console.' },
    ] },
    { id: 'postage', kind: 'spot-bug', objective: 0, prompt: 'Since the move, the page says “Postage: €NaN”. Which line no longer does anything?', sample: 'question-spot.tsx', line: 8, because: 'The default never arrives, so `perGram` is `undefined`, and a number times `undefined` is `NaN`. Write `perGram = 0.1` in the parameters.' },
    { id: 'unsafe', kind: 'boolean', objective: 1, prompt: 'If you rename `componentWillReceiveProps` to `UNSAFE_componentWillReceiveProps`, its faults are repaired.', answer: false, because: 'Only the warning is gone. The method runs at the same moments, and does the same as before.' },
    { id: 'context', kind: 'single', objective: 1, prompt: 'A class of 600 lines reads the language through `contextTypes`, and has to work in React 19 tomorrow. What is the smallest repair?', options: [
      { text: 'Make a context with `createContext`, provide it above, and name it in `static contextType`', correct: true, because: 'The class stays, and only the way in changes.' },
      { text: 'Write the class as a function, and call `use`', correct: false, because: 'It would work, but 600 lines by tomorrow is a risk that nobody has to take.' },
      { text: 'Call `useContext` in the `render` of the class', correct: false, because: 'A class cannot call hooks. React throws: “Invalid hook call”.' },
      { text: 'Nothing: classes still work', correct: false, because: 'The class does, but the old context is gone. The language would be missing.' },
    ] },
    { id: 'root', kind: 'single', objective: 1, prompt: 'An old page calls `ReactDOM.render(<Basket count={n} />, box)` after each click. What do you write?', options: [
      { text: 'One `createRoot(box)` at the start, and `root.render(…)` after each click', correct: true, because: 'The root stays, so React updates the page, and keeps what is typed in it.' },
      { text: '`createRoot(box).render(…)` after each click', correct: false, because: 'Each call makes another root in the same box. React reports it, and the state is lost.' },
      { text: '`hydrateRoot(box, …)` after each click', correct: false, because: 'That is for HTML which a server has rendered, and also once only.' },
      { text: '`box.innerHTML = \'\'`, and then a new root', correct: false, because: 'The old root would still exist, and the state would be gone each time.' },
    ] },
    { id: 'first', kind: 'scenario', objective: 2, prompt: 'The dealer’s shop has 300 components, and is still on React 18. What do you do first?', options: [
      { text: 'Search for `defaultProps` on functions and for `propTypes`, and repair them now', correct: true, because: 'The repairs work in both versions, so they can go out before the move. After it, nobody would tell you about them.' },
      { text: 'Turn all classes into functions', correct: false, because: 'React 19 runs classes. This is a lot of work, and can bring new faults.' },
      { text: 'Move to React 19, and wait for errors', correct: false, because: 'The silent changes give no errors. The customers would find them.' },
      { text: 'Take out every `forwardRef`', correct: false, because: 'It still works, without a warning. It can wait.' },
    ] },
    { id: 'leave', kind: 'scenario', objective: 2, prompt: 'After the move, all tests pass. A colleague wants to rewrite the 40 class components that are left. What do you say?', options: [
      { text: 'Leave them, and change one when you have to work on it', correct: true, because: 'They work. A rewrite costs time, and each one can go wrong.' },
      { text: 'Yes, because React 19 warns about classes', correct: false, because: 'It does not. A class without old methods runs without a word.' },
      { text: 'Yes, because hooks do not work in the same app as classes', correct: false, because: 'They do. A function with hooks can stand above or below a class.' },
      { text: 'Put `UNSAFE_` in front of their names', correct: false, because: 'The prefix is for three old methods, and not for components.' },
    ] },
  ],

  references: [
    { title: 'React 19 upgrade guide', url: 'https://react.dev/blog/2024/04/25/react-19-upgrade-guide' },
    { title: 'React: Component, the class', url: 'https://react.dev/reference/react/Component' },
    { title: 'React: createRoot', url: 'https://react.dev/reference/react-dom/client/createRoot' },
    { title: 'React (old documentation): Mixins considered harmful', url: 'https://legacy.reactjs.org/blog/2016/07/13/mixins-considered-harmful.html' },
    { title: 'react-codemod', url: 'https://github.com/reactjs/react-codemod' },
  ],
}
