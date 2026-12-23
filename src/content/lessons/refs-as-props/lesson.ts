import type { Lesson } from '@/content/schema'

export const lesson: Lesson = {
  id: 'refs-as-props',
  cast: { frame: ['Practice'], circle: ['field'], bar: ['AnswerField'], square: ['TextField'], triangle: ['own'], ring: ['<input>'] },

  recap: {
    idea: 'Since React 19, `ref` is a prop. Every component between the page and the element hands it on, and a component that needs the element too fills both refs from one callback.',
    sample: 'recap.tsx',
    use: ['A page must focus, scroll to or measure an element inside another component', 'A component and the page around it both need the same element'],
    avoid: ['The page wants the value, or wants to change what is shown. Give the component props for that'],
    remember: [
      'React says nothing when a component drops a ref. The ref stays `null`.',
      'An element has one `ref`. The later attribute wins.',
      'A ref callback that returns a cleanup is never called with `null`.',
      'Make a merged callback once for each ref, with `useMemo`.',
      '`forwardRef` is for older code. String refs and `findDOMNode` are gone.',
    ],
  },

  discover: [
    { type: 'prose', text: 'You are building a language-learning app. Its practice page asks for a word in Spanish. After a wrong answer, the cursor should go back into the answer field, so that the learner can try again at once.' },
    { type: 'prose', text: 'The field is the app’s `AnswerField`. `Practice` cannot reach into it, so it hands it a ref, `field`, and calls `field.current?.focus()` after Check.' },
    { type: 'evolution', steps: [
      { label: '1. A ref for AnswerField', note: 'Type a wrong answer and press Check. **The cursor stays on Check.** `field.current` is `null`: `AnswerField` takes three props and leaves the rest, the ref too. The console says nothing. TypeScript says nothing either, because the props of an input include `ref`.', sample: 'practice-1.tsx', marks: [5, 6] },
      { label: '2. Hand it on', note: '`AnswerField` now names `ref` and hands it to the design system’s `TextField`. Then version 2 of `TextField` arrives, with a Clear button that keeps the cursor in the field. Clear works. **Check is broken again**: `TextField` gives the `<input>` a ref of its own after the spread, and an element has only one.', sample: 'practice-2.tsx', marks: [10, 10] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**A ref goes only as far as it is handed.** Each component on the way must name it and give it on, or spread it.',
      '**Nothing says where it stopped.** A dropped ref is `null`, just as it is before the element appears.',
      '**Two parts can need the same element.** The page wants it after Check, the field after Clear, and the element takes one `ref`.',
    ] },
    { type: 'prose', text: 'You need to know how a ref travels through components, and how to give one element to two refs.' },
  ],

  concept: [
    { type: 'prose', text: 'Since React 19, a function component receives `ref` with its other props. On the way down it is not special: a component hands it on, or it does not. React fills it only when it reaches an element, or a class component.' },
    { type: 'code', sample: 'hand-on.tsx', marks: [5, 18] },
    { type: 'prose', text: 'React does not complain about `Dropped`, and the page’s ref stays `null`. When a component’s props have no `ref` at all, TypeScript refuses `ref={field}`, which is one reason to type them exactly.' },
    { type: 'heading', text: 'One element, two refs' },
    { type: 'prose', text: 'An element has one `ref`. In `<input {...rest} ref={own} />` the later one wins. Give the element one ref callback that fills both, and make it once for each ref. The implementation shows `mergeRefs`, which does that.' },
    { type: 'heading', text: 'What React calls, and when' },
    { type: 'table', head: ['The ref', 'When the element appears', 'When it leaves'], rows: [
      ['An object, from `useRef`', '`current` is the element', '`current` is `null`'],
      ['A callback', 'Called with the element', 'Called with `null`'],
      ['A callback that returns a function', 'Called with the element', 'The function runs. No `null`'],
    ] },
    { type: 'prose', text: 'A callback written in the JSX is a new function at every render. React then runs the old cleanup and the new callback after each render, which is harmless for filling a box, and wasteful for anything more.' },
    { type: 'heading', text: 'What a ref gives you' },
    { type: 'table', head: ['Put the ref on', 'It gets'], rows: [
      ['An element, such as `<input>`', 'The element'],
      ['Your function component', 'Whatever the component hands it to, or nothing'],
      ['A class component', 'The instance, with its methods'],
    ] },
    { type: 'heading', text: 'Older code' },
    { type: 'prose', text: 'Before React 19, a function component could take a ref only inside `forwardRef`, which takes the ref out of the props and hands it over as a second argument. It still works in React 19.3.1, without a warning. The announcement of React 19 says that it will be deprecated in a later version. To move out of it, take `ref` from the props, and remove the wrapper.' },
    { type: 'callout', title: 'Removed in React 19', text: 'A string ref, such as `ref="answer"` with `this.refs.answer`, throws: “Expected ref to be a function, an object returned by React.createRef(), or undefined/null.” React DOM no longer has `findDOMNode`. Reading `element.ref` still works, with a warning: the ref is in `element.props.ref`.' },
    { type: 'heading', text: 'When to hand an element on' },
    { type: 'list', items: [
      '**Yes:** the page must do to an element what only the browser can do: focus it, scroll to it, measure it, select its text.',
      '**No:** the page wants the value, or wants the field to look different. Give the component props for that, and it stays in charge of its element.',
    ] },
    { type: 'callout', title: 'Pattern or API?', text: '`ref` as a prop is a **React API**, from React 19. Handing a ref through components used to be called ref forwarding, after `forwardRef`.' },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Refs** explains what a ref is, and what to do with an element.',
      '**Keyboard and Focus** decides where the cursor should go.',
      '**Component API Design** decides what a shared component offers, a ref included.',
    ] },
  ],

  implementation: [
    {
      stage: 'basic', title: 'Hand it on', sample: 'answer-field.tsx',
      notes: [
        { lines: [8, 8], text: 'The ref is one of the props. Its type says which element it will hold.' },
        { lines: [12, 12], text: 'Name it with the other props.' },
        { lines: [16, 16], text: 'Hand it to the next component. `AnswerField` does nothing else with it.' },
      ],
    },
    {
      stage: 'improved', title: 'Two refs, one element', sample: 'text-field.tsx',
      notes: [
        { lines: [7, 7], text: '`ref` comes from the page, through `AnswerField`. Naming it takes it out of `rest`.' },
        { lines: [8, 9], text: 'The field keeps a ref of its own, and makes one callback that fills both. `useMemo` makes it again only when the page hands over a different ref.' },
        { lines: [11, 14], text: 'Clear needs the element itself, whatever the page does with its ref.' },
        { lines: [18, 18], text: 'The `<input>` gets the one callback. `rest` has no `ref` left that could replace it.' },
      ],
    },
    {
      stage: 'typescript', title: 'Every kind of ref', sample: 'merge-refs.ts',
      notes: [
        { lines: [4, 4], text: '`Ref<T>` is an object, a callback or `null`. A prop that may be missing is also `undefined`.' },
        { lines: [6, 9], text: 'Give each ref the element: call a callback and keep what it returns, or fill an object. `useRef<HTMLInputElement>(null)` makes a `RefObject<HTMLInputElement | null>`, so `current` can be set.' },
        { lines: [11, 11], text: 'React calls this cleanup when the element leaves. A cleanup must return nothing: TypeScript refuses `() => list.delete(node)`, because `delete` returns a boolean. Write `() => { list.delete(node) }`.' },
        { lines: [12, 17], text: 'A callback that returned a cleanup gets it run. A callback without one is called with `null`, as before. An object is emptied.' },
      ],
    },
    {
      stage: 'real-world', title: 'A field from before React 19', sample: 'old-text-field.tsx',
      notes: [
        { lines: [3, 3], text: '`ComponentPropsWithoutRef`, because `forwardRef` takes the ref out of the props.' },
        { lines: [6, 6], text: '`forwardRef` hands the ref over as the second argument. Its types name the element first, then the props. To move it to React 19, take `ref` from the props and remove `forwardRef`.' },
        { lines: [10, 10], text: 'An arrow function has no name of its own, so older code gave it one, for the developer tools and for warnings.' },
      ],
    },
  ],

  playground: {
    files: ['practice.tsx', 'answer-field.tsx', 'text-field.tsx', 'merge-refs.ts'], entry: 'practice.tsx', component: 'Practice',
    tryThis: [
      'Answer wrongly and press Check: the cursor is back. Now take `ref` out of the props of `AnswerField`. What changes, and does the console say anything?',
      'In `TextField`, give the `<input>` `ref={own}` in place of `ref={both}`. Which still brings the cursor back, Check or Clear?',
      'In `Practice`, hand over `ref={(node) => console.log(\'field\', node)}` in place of `field`. What is logged while you type, and why?',
    ],
  },

  mistakes: [
    { title: 'A merged ref made at every render', kind: 'performance', wrong: 'mistake-render-wrong.tsx', right: 'mistake-render-right.tsx', why: 'Type four letters, and the page scrolls back to the field five times. `mergeRefs(own, ref)` in the JSX is a new callback at every render, so React runs the old cleanup and the new callback each time, and the page’s `showField` with them. Make it once for each `ref`, with `useMemo`.' },
    { title: 'A cleanup that forgets the page', kind: 'assumption', wrong: 'mistake-tell-wrong.tsx', right: 'mistake-tell-right.tsx', why: 'A ref callback that returns a cleanup is never called with `null`. This one empties only its own ref. After Show the answer the field is gone, but the page’s ref still holds it, so the page’s shortcut thinks there is a field to jump to, and swallows every / typed into the notes. Empty every ref that you filled.' },
    { title: 'Half out of forwardRef', kind: 'maintainability', wrong: 'mistake-half-wrong.tsx', right: 'mistake-half-right.tsx', why: 'The props that `forwardRef` hands over have no `ref`: it takes the ref out, and gives it as the second argument. So the spread hands nothing on, and Start does nothing. React warns: “forwardRef render functions accept exactly two parameters: props and ref.” Remove `forwardRef` too, and the ref arrives with the props.' },
  ],

  assessment: [
    { id: 'null', kind: 'predict', objective: 0, prompt: 'The learner clicks Say it. What is logged?', sample: 'question-null.tsx', options: [
      { text: '`null`', correct: true, because: '`Hint` takes only `text`. The ref stops there, and React says nothing about it.' },
      { text: 'The `<p>` element', correct: false, because: 'Only if `Hint` handed `ref` to the `<p>`. A ref travels only as far as each component hands it on.' },
      { text: '`undefined`', correct: false, because: '`useRef` started it with `null`, and nothing changed it.' },
      { text: 'Nothing, because React throws when a component has no use for a ref', correct: false, because: 'React 19 treats `ref` as an ordinary prop. A component may leave it unused, as it may any prop.' },
    ] },
    { id: 'hands', kind: 'identify', objective: 0, prompt: 'Which field hands the page’s ref to its `<input>`?', options: [
      { text: '`function Field(props: ComponentProps<\'input\'>) { return <input {...props} /> }`', correct: true, because: 'The ref is among the props, and the spread hands all of them on.' },
      { text: '`function Field({ value }: ComponentProps<\'input\'>) { return <input value={value} readOnly /> }`', correct: false, because: 'It takes `value` and nothing else. The ref stops here.' },
      { text: '`forwardRef<HTMLInputElement, Props>(function Field(props) { return <input {...props} /> })`', correct: false, because: '`forwardRef` took the ref out of `props`, and this function never takes the second argument.' },
      { text: '`function Field({ ref, ...rest }: ComponentProps<\'input\'>) { return <input {...rest} /> }`', correct: false, because: 'Naming `ref` takes it out of `rest`, and then nobody gets it.' },
    ] },
    { id: 'spot', kind: 'spot-bug', objective: 1, prompt: 'The page’s shortcut puts the cursor in the search, but Clear no longer does. Which line takes the element away from `own`?', sample: 'question-spot.tsx', line: 14, because: '`props` holds the page’s `ref`, and the spread comes after `ref={own}`, so the page’s ref wins. Take `ref` out of the props, and give the element one callback that fills both.' },
    { id: 'warn', kind: 'boolean', objective: 0, prompt: 'React writes a warning when a component does nothing with the ref it is given.', answer: false, because: 'Since React 19, `ref` is an ordinary prop, and a component may leave a prop unused. The page’s ref simply stays `null`.' },
    { id: 'forward', kind: 'boolean', objective: 2, prompt: 'In React 19, a function component must be wrapped in `forwardRef` to receive a ref.', answer: false, because: 'It receives `ref` with its other props. `forwardRef` still works, for older code.' },
    { id: 'class', kind: 'single', objective: 2, prompt: 'An older part of the app passes a ref to a class component, `Timer`. What is in `current`?', options: [
      { text: 'The `Timer` instance, with its methods', correct: true, because: 'The ref of a class component is the instance.' },
      { text: 'The first element that `Timer` renders', correct: false, because: 'That is what `findDOMNode` used to find, and React DOM 19 no longer has it.' },
      { text: '`null`, because class components cannot take a ref', correct: false, because: 'They always could. Their ref is the instance.' },
      { text: 'The props of `Timer`', correct: false, because: 'A ref gives you something to talk to, not the props.' },
    ] },
    { id: 'string', kind: 'scenario', objective: 2, prompt: 'After the move to React 19, a page of the app no longer opens. An old class component writes `ref="answer"` and reads `this.refs.answer`. What do you do?', options: [
      { text: 'Use `createRef` in the class, and read `current`', correct: true, because: 'React 19 has no string refs any more, and throws when it meets one.' },
      { text: 'Wrap the class in `forwardRef`', correct: false, because: '`forwardRef` takes a function, and the string ref would still be there.' },
      { text: 'Find the element with `findDOMNode(this)`', correct: false, because: 'React DOM 19 no longer has it either.' },
      { text: 'Rename the attribute to `inputRef`', correct: false, because: 'React hands `inputRef` on as an ordinary prop. Nothing would fill it.' },
    ] },
    { id: 'clone', kind: 'scenario', objective: 2, prompt: 'A library’s `Tooltip` clones its child, and reads `child.ref` to combine it with its own. Since React 19, the console warns. What changed?', options: [
      { text: '`ref` is a prop now, so it is in `child.props.ref`', correct: true, because: 'React 19 keeps the ref with the props. Reading `element.ref` still gives it, with the warning “Accessing element.ref was removed in React 19.”' },
      { text: 'The tooltip must now use `forwardRef`', correct: false, because: 'The warning is about reading the child’s ref, not about the tooltip’s own.' },
      { text: 'A child can no longer have a ref', correct: false, because: 'It can. Its ref is in its props.' },
      { text: 'Cloning is no longer allowed', correct: false, because: '`cloneElement` still works. Only the place of the ref has moved.' },
    ] },
  ],

  references: [
    { title: 'React DOM: The ref callback function', url: 'https://react.dev/reference/react-dom/components/common#ref-callback' },
    { title: 'React: Manipulating the DOM with refs', url: 'https://react.dev/learn/manipulating-the-dom-with-refs' },
    { title: 'React: forwardRef', url: 'https://react.dev/reference/react/forwardRef' },
    { title: 'React 19', url: 'https://react.dev/blog/2024/12/05/react-19' },
    { title: 'React 19 Upgrade Guide', url: 'https://react.dev/blog/2024/04/25/react-19-upgrade-guide' },
  ],
}
