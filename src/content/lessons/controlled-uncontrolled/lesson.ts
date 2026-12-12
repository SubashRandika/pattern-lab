import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'controlled-uncontrolled',
  cast: { frame: ['App'], square: ['Rating'], circle: ['value'], triangle: ['onChange'], ring: ['own'], bar: ['defaultValue'] },

  recap: {
    idea: 'Give a component a `value`, and the page decides what it shows. Give it only a `defaultValue`, and it looks after itself.',
    sample: 'recap.tsx',
    use: ['Controlled: the page needs the value now, or must clear, limit or change it', 'Uncontrolled: the page needs the value only later, such as when a form is sent'],
    avoid: ['Controlled: no other part of the page uses the value', 'Uncontrolled: another part of the page has to agree with it. Do not keep a copy in both'],
    remember: [
      'With `value`, a click is only a request. Nothing changes until the page gives a new value.',
      '`defaultValue` is read once. Changing it later does nothing.',
      'An empty text and 0 are values too. Only `undefined` means that the page gives none.',
      'Do not switch between the two ways while the component is on the page.',
    ],
  },

  discover: [
    { type: 'prose', text: 'You run a shop, and customers can review what they bought. You build a small `Rating` with three stars. It remembers how many are lit, so it works wherever you put it.' },
    { type: 'prose', text: 'Then the review form around it starts to need things.' },
    { type: 'evolution', steps: [
      { label: '1. On its own', note: '`Rating` keeps the stars in its own state. After Send, the form should be empty for the next product. But the page **cannot reach the stars**, so they stay lit.', sample: 'form-1.tsx', marks: [4, 5] },
      { label: '2. Telling the page', note: 'Now `Rating` reports each choice, and the page keeps it in `score`. Send sets `score` to 0. The text says 0, and **the stars still show the old score**.', sample: 'form-2.tsx', marks: [4, 5] },
      { label: '3. Keeping them equal', note: 'An effect copies `score` into the stars whenever it changes. Then a new rule arrives: only people who bought the product may rate. The page refuses the click, `score` stays 0, the effect has nothing to do, and **the stars light up anyway**.', sample: 'form-3.tsx', marks: [5, 6] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**The same fact is stored twice.** The stars have one number and the page has another. Every new rule is a new way for them to differ.',
      '**The wrong one is on the screen.** Users believe the stars, and the shop receives `score`.',
      '**Each repair adds code to both sides.** The effect did not remove the second copy. It only tries to keep up with it.',
      '**The simple case suffers too.** A page that just wants some stars must now pass a score and a function.',
    ] },
    { type: 'prose', text: 'All three versions avoid one question: **who decides what the stars show**, the component or the page?' },
  ],

  concept: [
    { type: 'prose', text: 'A component is **controlled** when the page gives it the `value` to show. It is **uncontrolled** when it keeps the value itself. Both are fine. What matters is that for each value, **one place decides**.' },
    { type: 'heading', text: 'Controlled' },
    { type: 'code', sample: 'rating-controlled.tsx', marks: [5, 11] },
    { type: 'prose', text: 'This `Rating` has no state at all. It shows `value`. When the user clicks, it calls `onChange`, which is a request: “the user would like a 3”. The page may accept it, change it or ignore it.' },
    { type: 'heading', text: 'Uncontrolled' },
    { type: 'prose', text: 'Here `Rating` keeps the number in `own`. The page can say where to start, with `defaultValue`, and after that it stays out of it. It is less code for the page, and less power.' },
    { type: 'code', sample: 'rating-own.tsx', marks: [3, 4] },
    { type: 'heading', text: 'You know this from form fields' },
    { type: 'prose', text: 'React’s own `<input>`, `<select>` and `<textarea>` work in both ways, with the same names. For a checkbox the names are `checked` and `defaultChecked`.' },
    { type: 'table', head: ['Question', 'Controlled', 'Uncontrolled'], rows: [
      ['What you pass', '`value` and `onChange`', 'Nothing, or `defaultValue`'],
      ['Where the value is', 'In the state of the page', 'In the field itself'],
      ['How the page reads it', 'It already has it', 'When the form is sent, or through a ref'],
      ['How the page changes it', 'By setting its state', 'It cannot, except by starting again with a new key'],
    ] },
    { type: 'callout', title: 'Pattern or API?', text: '`value` and `defaultValue` on an `<input>` are part of React DOM. Offering the same choice in your own components is a **component pattern**. React does nothing special for it.' },
    { type: 'heading', text: 'Which one to choose' },
    { type: 'prose', text: 'Ask whether anything **outside** the component needs the value while the user is still busy.' },
    { type: 'table', head: ['The page needs to', 'Choose'], rows: [
      ['Show the value somewhere else as it changes', 'Controlled'],
      ['Clear it, limit it, or set it from a button', 'Controlled'],
      ['Turn a button on or off because of it', 'Controlled'],
      ['Read it once, when the form is sent', 'Uncontrolled'],
      ['Nothing. Nobody else cares', 'Uncontrolled'],
    ] },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['Choice', 'You gain', 'You give up'], rows: [
      ['Controlled', 'Every rule is in one place, and everything on the page agrees', 'More code for the page, which runs again at every change'],
      ['Uncontrolled', 'The component works with no setup', 'The page cannot step in'],
      ['Both in one component', 'Each page can choose', 'More code in the component, and more to test'],
    ] },
    { type: 'heading', text: 'Related patterns' },
    { type: 'list', items: [
      '**Compound Components**, such as tabs, often offer both ways: start on this tab, or show exactly this tab.',
      '**State Reducer** lies in between. The component keeps the state, and the page has a say in each change.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'The component decides', sample: 'rating-own.tsx',
      notes: [
        { lines: [4, 4], text: 'The value lives here. `defaultValue` is used for the first render only.' },
        { lines: [7, 7], text: '`aria-pressed` tells screen readers which number is chosen.' },
        { lines: [13, 13], text: 'One line for the page. It will not be told what the user picks.' },
      ],
    },
    {
      stage: 'improved', title: 'The page decides', sample: 'rating-controlled.tsx',
      notes: [
        { lines: [3, 3], text: 'Both props are required. One without the other would give a rating that never changes.' },
        { lines: [8, 8], text: 'It shows `value`, and reports clicks. No state, and no effect to keep things equal.' },
        { lines: [14, 19], text: 'The problem from the start is gone. There is one score, so clearing it clears the rating.' },
      ],
    },
    {
      stage: 'recommended', title: 'Let each page choose', sample: 'rating.tsx',
      notes: [
        { lines: [7, 7], text: 'If the page gives a `value`, that is what counts. The test is for `undefined`, because 0 is a value too.' },
        { lines: [9, 9], text: 'Only an uncontrolled rating stores the choice itself.' },
        { lines: [10, 10], text: 'It reports the choice in both cases. A page may want to know without taking over.' },
        { lines: [23, 24], text: 'The same component, used in both ways. This is worth it for shared components. If one page uses it, pick one way.' },
      ],
    },
    {
      stage: 'typescript', title: 'Let the types refuse a mix', sample: 'rating-typed.tsx',
      notes: [
        { lines: [3, 4], text: 'Two allowed sets of props. `never` means that a prop may not be given at all.' },
        { lines: [3, 3], text: 'With a `value`, `onChange` is required and `defaultValue` is forbidden.' },
        { lines: [17, 18], text: 'A `value` without `onChange` is now an error in the editor, not a bug report.' },
      ],
    },
    {
      stage: 'real-world', title: 'Filters above a list', sample: 'filters.tsx',
      notes: [
        { lines: [7, 7], text: 'One state holds every filter, because the list needs all of them at each change.' },
        { lines: [11, 14], text: 'Both fields are controlled. They show what is in `filter`, and ask to change it.' },
        { lines: [20, 20], text: 'Clearing all filters is one line. With uncontrolled fields, this button could not do it so simply.' },
      ],
    },
  ],

  playground: {
    files: ['rating.tsx'], entry: 'rating.tsx', component: 'App',
    tryThis: [
      'Pick 3 in both, then click Clear. Which one listens, and why?',
      'Remove `onChange` from the second `Rating`. What happens when you click it?',
      'Let `App` refuse a 1: call `setScore` only when the number is larger.',
      'Change line 7 to `value || own`. Pick 2 in the second rating and click Clear. Then give it `defaultValue={3}` as well, and do it again.',
    ],
  },

  applications: [
    { title: 'Filters and search', why: 'The list changes while the user types, and one button clears everything. The page needs each value at once, so it controls the fields.' },
    { title: 'Simple forms', why: 'An address form needs the values once, when it is sent. The fields can keep them until then. Since React 19, a form’s `action` receives them all.', sample: 'address-form.tsx' },
    { title: 'Tabs, menus and dialogs', why: 'Most pages just want a menu that opens. Some must open it from elsewhere. Component libraries such as Radix UI offer both, with pairs of props such as `open` and `defaultOpen`.' },
    { title: 'Fields that correct the user', why: 'A phone number with spaces in the right places, or an amount that has a highest value. The page must see each change and answer it, so the field is controlled.' },
  ],

  mistakes: [
    { title: 'A value that nobody can change', kind: 'implementation', wrong: 'mistake-frozen-wrong.tsx', right: 'mistake-frozen-right.tsx', why: 'You can type in the field, but nothing happens. With `value`, React keeps showing what the page gave, and the page gives the same thing every time. React warns about it in the console. If you only want to fill in a starting text, use `defaultValue`.' },
    { title: 'Switching from one way to the other', kind: 'implementation', wrong: 'mistake-switch-wrong.tsx', right: 'mistake-switch-right.tsx', why: 'Clear does not clear anything. `undefined` does not mean empty. It means that the page gives no value, so the field becomes uncontrolled and keeps its text. React warns about this too. Start with an empty text, and go back to an empty text.' },
    { title: 'Copying the value into state', kind: 'assumption', wrong: 'mistake-copy-wrong.tsx', right: 'mistake-copy-right.tsx', why: 'After Mute, it still says 5. `useState` uses its starting value once, and ignores it on every later render. If the page decides, show what the page gives, and keep no copy.' },
    { title: 'Expecting defaultValue to follow', kind: 'assumption', wrong: 'mistake-default-wrong.tsx', right: 'mistake-default-right.tsx', why: 'Choose another user, and the field still shows the previous name. Save now, and **one person gets the name of another**. `defaultValue` counts only when the field first appears. A `key` with the user’s id gives each user a new field.' },
    { title: 'Refusing without saying why', kind: 'accessibility', wrong: 'mistake-refuse-wrong.tsx', right: 'mistake-refuse-right.tsx', why: 'The field ignores letters, so the user presses a key and nothing happens. Someone with a screen reader cannot tell whether the keyboard is broken. Let them type, and say what is wrong.' },
    { title: 'Controlling everything', kind: 'overengineering', wrong: 'mistake-all-wrong.tsx', right: 'mistake-all-right.tsx', why: 'Nothing on this page uses the name or the email until the form is sent. Each field still costs a state, and the whole form runs again for each letter. Let the fields keep their own text, and read them from the form.' },
  ],

  assessment: [
    { id: 'who', kind: 'single', objective: 0, prompt: 'A `Rating` gets `value={2}`. The user clicks 3. When does it show 3?', options: [
      { text: 'When the page gives it `value={3}`', correct: true, because: 'The page decides. The click only called `onChange`.' },
      { text: 'Straight away', correct: false, because: 'That is how an uncontrolled rating behaves. This one shows what it is given.' },
      { text: 'When `onChange` returns `true`', correct: false, because: 'What `onChange` returns is not used. The page answers by passing a new `value`.' },
      { text: 'Never. A `value` is fixed', correct: false, because: 'The page can pass a different `value` at any time.' },
    ] },
    { id: 'default', kind: 'boolean', objective: 0, prompt: 'A field is on the page with `defaultValue="Ada"`. The page renders again with `defaultValue="Grace"`. The field now shows Grace.', answer: false, because: '`defaultValue` is only a starting point. It counts when the field first appears, and later changes are ignored.' },
    { id: 'clear', kind: 'predict', objective: 0, prompt: 'The user picks 3 in both ratings, then clicks Clear. What do the two ratings show?', sample: 'rating.tsx', options: [
      { text: 'The first shows 3, and the second shows nothing', correct: true, because: 'Clear sets the score in `App`. Only the second rating shows that score.' },
      { text: 'Both show nothing', correct: false, because: '`App` cannot change the number that the first rating keeps for itself.' },
      { text: 'The first shows 2, and the second shows nothing', correct: false, because: 'The first rating does run again, but `defaultValue` is not read a second time.' },
      { text: 'Both show 3', correct: false, because: 'The second one shows `value`, which is now 0.' },
    ] },
    { id: 'which', kind: 'identify', objective: 0, prompt: 'Which of these fields is uncontrolled?', options: [
      { text: '`<input name="city" defaultValue="Colombo" />`', correct: true, because: 'The page gives a starting text only. After that, the field keeps its own.' },
      { text: '`<input value={city} onChange={change} />`', correct: false, because: 'The text comes from the page at every render.' },
      { text: '`<input type="checkbox" checked={agreed} onChange={change} />`', correct: false, because: 'For a checkbox, `checked` does the job of `value`. The page decides.' },
      { text: '`<select value={size} onChange={change}>…</select>`', correct: false, because: 'A select with a `value` shows what the page says.' },
    ] },
    { id: 'zero', kind: 'spot-bug', objective: 2, prompt: 'A page mutes the sound with `value={0}`, and the button says “Volume: 5”. Which line causes it?', sample: 'question-zero.tsx', line: 7, because: '0 counts as false, so `||` goes on to `own`. The component has to ask whether `value` is `undefined`.' },
    { id: 'filter', kind: 'scenario', objective: 1, prompt: 'A search field stands above a list, and the list changes with every letter. Next to it is a button that empties the field. How should the field work?', options: [
      { text: 'Controlled, with the text in the state of the page', correct: true, because: 'The list needs the text at once, and the button must be able to change it.' },
      { text: 'Uncontrolled, and read when the form is sent', correct: false, because: 'The list would not change until then.' },
      { text: 'Uncontrolled, with a copy of the text in the page', correct: false, because: 'Then there are two texts. The button empties the copy, and the field keeps its own.' },
      { text: 'Controlled, with a new `defaultValue` from the button', correct: false, because: 'A change of `defaultValue` is ignored.' },
    ] },
    { id: 'profile', kind: 'scenario', objective: 1, prompt: 'A form has eight fields. They start with the saved values, and nothing uses them until the user clicks Save. What is simplest?', options: [
      { text: 'Give each field a `defaultValue`, and read them all when the form is sent', correct: true, because: 'No other part of the page needs the values earlier, so the fields can keep them.' },
      { text: 'One state and one `onChange` for each field', correct: false, because: 'It works, but that is sixteen extra pieces that nothing on the page uses.' },
      { text: 'Give each field a `value`, without `onChange`', correct: false, because: 'Then nobody can type in them.' },
      { text: 'An effect that copies each field into state', correct: false, because: 'That stores everything twice, and you have to keep the two equal.' },
    ] },
    { id: 'both', kind: 'boolean', objective: 2, prompt: 'A component that works in both ways should call `onChange` also when it is uncontrolled.', answer: true, because: 'A page may want to know about a choice without deciding what is shown, for example to save it.' },
  ],

  challenge: {
    title: 'Let the page take over', kind: 'refactor', objective: 2,
    brief: 'The shop’s `SizePicker` keeps the chosen size to itself. That suits most pages. The product page has a Clear button, and some sizes sell out, so it needs to decide. Make the picker work in both ways.',
    instructions: [
      'Without `value`, it works as it does now: it starts with `defaultValue` and remembers each choice.',
      'With `value`, it shows that size and nothing else. It follows when the page changes it.',
      'With `value`, a click does not change what is shown, unless the page gives a new value.',
      'An empty text is a value. It means that nothing is chosen.',
      'Call `onChange` with the size, once for each click, in both ways.',
      'Pass `size` to the picker in `App`, and try the Clear button.',
    ],
    hints: [
      'Start with a question: how can the picker tell which way it is being used? Look at what it receives.',
      'Work out what to show from two things: the `value` from the page, and the state inside. You do not need an effect, and you do not need to copy one into the other.',
      'An empty text counts as false in JavaScript. Compare with `undefined` instead of testing whether there is “something” in `value`.',
      'Write `const controlled = value !== undefined` and `const chosen = controlled ? value : own`. On a click, set `own` only when it is not controlled, and call `onChange` every time.',
    ],
    starter: ['challenge/starter/size-picker.tsx', 'challenge/starter/app.tsx'],
    solution: ['challenge/solution/size-picker.tsx'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'The picker asks one question, **did the page give a value?** The answer decides what is shown, and whether a click is stored.' },
      { type: 'prose', text: 'Nothing is copied. With an effect that copies `value` into state, the picker would pass the first checks. It would still show a size that the page has refused, because then `value` does not change and the effect does not run.' },
      { type: 'code', sample: 'challenge/solution/size-picker.tsx', marks: [7, 12] },
    ],
  },

  references: [
    { title: 'React: Sharing state between components', url: 'https://react.dev/learn/sharing-state-between-components' },
    { title: 'React DOM: input', url: 'https://react.dev/reference/react-dom/components/input' },
    { title: 'React DOM: form', url: 'https://react.dev/reference/react-dom/components/form' },
  ],
}
