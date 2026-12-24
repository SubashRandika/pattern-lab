import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'component-variants',
  cast: { frame: ['LaundryPage'], square: ['Button'], circle: ['tone'], triangle: ['size'], ring: ['looks'], bar: ['buttonClass'] },

  recap: {
    idea: 'A component offers a few named looks. Each prop asks one question, and a table turns each answer into a class.',
    sample: 'recap.tsx',
    use: ['The same component appears in a few looks', 'Its yes-or-no props begin to contradict each other'],
    avoid: ['Only one page needs it. Let the page place it or add a class', 'It behaves differently. Make another component'],
    remember: [
      'Name an answer after its meaning, such as `danger`, and not after its colour.',
      'Take the choices out of the props, so that they stay out of the HTML.',
      'Add the page’s `className`. Do not let it replace yours.',
      'The order in `className` changes nothing. The order in the CSS does.',
      'Colour alone is not enough. Say it in words too.',
    ],
  },

  discover: [
    { type: 'prose', text: 'A self-service laundry has an app. You see which machine is free, start it, and stop it. Everything runs through one `Button`, and it began with two props that were easy to like.' },
    { type: 'evolution', steps: [
      { label: '1. Two props that get along', note: 'A button can be primary, and it can be small. One is about importance and the other about space, so every mix makes sense. Nothing is wrong here.', sample: 'button-1.tsx', marks: [3, 3] },
      { label: '2. Four props that do not', note: 'Then came a button that stops a machine, and one that should not draw attention. Now **a button can be primary and dangerous at once**. The last line asks for that. The conditions decide, and here the last one wins: the button that stops somebody’s washing looks like any other.', sample: 'button-2.tsx', marks: [16, 16] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**Four yes-or-no props allow sixteen mixes.** Perhaps six of them mean something, and nobody has written down which.',
      '**The order of the conditions decides.** The page cannot see it. Whoever adds a look has to think through all the others.',
      '**Each new look is a new prop**, and a new chance to contradict an old one.',
    ] },
    { type: 'prose', text: 'Primary, dangerous and quiet are not three questions. They are three answers to **one** question.' },
  ],

  concept: [
    { type: 'prose', text: 'A **variant** is a look that a component offers under a name. The page chooses the name, and the component knows what belongs to it.' },
    { type: 'heading', text: 'One prop for each question' },
    { type: 'prose', text: 'What does the button do to the machine? That is `tone`: plain, main or danger. How much space is there? That is `size`: medium or small. A button has exactly one tone, so it cannot be main and dangerous any more. **What makes no sense cannot be written down.**' },
    { type: 'prose', text: 'To find the questions, take two props and ask whether both can be true. If they can, as with small and dangerous, they are two questions. If not, they are answers to the same one.' },
    { type: 'heading', text: 'A table instead of conditions' },
    { type: 'prose', text: 'Every answer has its class, and `looks` holds them all. There is no order in which something wins. A new tone is one more word in the table, and the types come from the table too, so the editor knows it at once:' },
    { type: 'code', sample: 'button-class.ts', marks: [1, 4] },
    { type: 'heading', text: 'What happens without an answer' },
    { type: 'prose', text: 'Most pages want the usual button, and should not have to say so. A default takes care of it. It stands in when the prop is missing or `undefined`. **It does not stand in for `null`**, which is an answer of its own, and one the table does not know.' },
    { type: 'heading', text: 'When two answers meet' },
    { type: 'prose', text: 'Sometimes a mix needs something extra. A small button is easy to hit by mistake. If it also stops a machine, it should stand apart from its neighbours. That is one condition, next to the table. If you have many of them, the questions are probably cut in the wrong place.' },
    { type: 'heading', text: 'The class of the page' },
    { type: 'prose', text: 'The page may add a class. It is there for the **place**: a gap above, the full width of a column. The look belongs to the component. Do not count on a page’s class to win against yours. When two rules are equally strong, the browser takes the one that comes later in the CSS. The order in `className` means nothing.' },
    { type: 'heading', text: 'Does it need a new answer?' },
    { type: 'table', head: ['The wish', 'What to do'], rows: [
      ['Several pages need it, and it has a meaning', 'A new answer in the table'],
      ['One page needs it, and it is about the place', 'A class of the page, or an element around it'],
      ['It asks for something else, such as a question before it deletes', 'Another component, which uses this one'],
      ['A link should look like a button', 'The same function for the class, on a link'],
    ] },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['Mixes that contradict each other cannot be written', 'A page cannot invent a look on its own'],
      ['All looks are in one place, and can be shown on one page', 'Somebody has to decide what gets a name'],
      ['A new look changes one file', 'Changing a look changes it on every page'],
    ] },
    { type: 'callout', title: 'Pattern or API?', text: 'Variants are a **component pattern**. React knows nothing about them: for React, `tone` is a prop like any other, and the result is a `className`. There are libraries that build the function from a table. You do not need one to begin.' },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Composition over Configuration** is for props that decide what is inside, and not how it looks.',
      '**Polymorphic Components** lets the caller choose the element, such as a link.',
      '**Component API Design** is about good names and types for all the other props.',
      '**Headless Components** give you the behaviour and leave the whole look to you.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'One question', sample: 'button-tone.tsx',
      notes: [
        { lines: [3, 3], text: 'The table is outside of the component, so it is made once.' },
        { lines: [5, 5], text: 'Three names, and no other. A misspelt one is an error in the editor.' },
        { lines: [8, 8], text: '`tone` is taken out of the props, so `rest` no longer has it. Still missing: a class of the page replaces this one, because `rest` comes last.' },
      ],
    },
    {
      stage: 'improved', title: 'Two questions, and a function', sample: 'button-class.ts',
      notes: [
        { lines: [7, 8], text: 'The types are read from the table. A new answer needs no second change.' },
        { lines: [12, 12], text: 'Both defaults are here, so a link that uses this function has them too.' },
        { lines: [13, 13], text: 'The rule for one mix. If it does not fit, the result is `false`.' },
        { lines: [15, 15], text: 'Takes out what is `false` or `undefined`. Without it, those words would end up as classes.' },
      ],
    },
    {
      stage: 'recommended', title: 'The button', sample: 'button.tsx',
      notes: [
        { lines: [6, 6], text: 'The choices and the class are taken out. Everything else goes on to the element, a `ref` too.' },
        { lines: [8, 8], text: 'The page may change the `type`, which comes before `rest`. It cannot replace the look, which comes after.' },
      ],
    },
    {
      stage: 'typescript', title: 'A mix that is not allowed', sample: 'button-typed.tsx',
      notes: [
        { lines: [6, 6], text: 'With text inside, a label is not needed. `never` means that it may not be given.' },
        { lines: [7, 7], text: 'A button with only a symbol has no name for a screen reader. So here the label is required, and the editor asks for it.' },
        { lines: [16, 16], text: 'Without `label`, this line is an error.' },
      ],
    },
    {
      stage: 'real-world', title: 'A link with the same look', sample: 'price-link.tsx',
      notes: [
        { lines: [8, 9], text: 'It leads to another page, so it is a link. The function gives it the look, and `Button` does not have to know about links.' },
      ],
    },
  ],

  playground: {
    files: ['laundry-page.tsx', 'button-class.ts', 'button.tsx', 'styles.ts'], entry: 'laundry-page.tsx', component: 'LaundryPage',
    tryThis: [
      'Give the stop button `tone="dangr"`. What is left of its look, and does anything complain?',
      'Add a tone `quiet`, without a border, and use it for the start button. Which files did you change?',
      'Give the start button the class `tone-danger`. Which look wins? Now move that line in `styles` above `tone-main`.',
    ],
  },

  applications: [
    { title: 'Notices', why: 'The tone of a notice decides more than its colour. It also brings a word, and tells a screen reader how urgent it is.', sample: 'notice.tsx' },
    { title: 'Headings', why: 'The level is about the structure of the page, and the size is about the look. They are two questions, so a small heading can still be on level 2.', sample: 'heading.tsx' },
    { title: 'Links that look like buttons', why: 'A price list is another page, and so it is a link. It takes its look from the same table.', sample: 'price-link.tsx' },
    { title: 'Tables and lists', why: 'Office staff want many rows on the screen, and customers want space. One prop with two answers changes the whole table.' },
    { title: 'Design systems', why: 'The designers and the developers use the same names. When a drawing says “danger, small”, everybody knows the code.' },
  ],

  mistakes: [
    { title: 'A class that should win, and does not', kind: 'assumption', wrong: 'mistake-order-wrong.tsx', right: 'mistake-order-right.tsx', why: '`round` is the last word in `className`, and the corners stay almost square. Both rules are equally strong, so the later one in the CSS wins, and that is the button’s. In a large app, nobody knows which file comes last. Put the rules of your components into a layer: rules outside of a layer win against it. If several pages want round buttons, make it an answer.' },
    { title: 'A class put together from pieces', kind: 'implementation', wrong: 'mistake-pieces-wrong.tsx', right: 'mistake-pieces-right.tsx', why: 'A machine that is blocked gets the class `tone-blocked`, and no such rule exists. **Nothing complains, and the tag has no look.** The states of a machine and the looks of a tag are two lists that only seem to be the same. A table joins them, and `Record` makes TypeScript complain when a state is missing.' },
    { title: 'A choice that ends up in the HTML', kind: 'implementation', wrong: 'mistake-html-wrong.tsx', right: 'mistake-html-right.tsx', why: 'The component reads its choices from `props`, and then hands all of `props` to the element. So the HTML has `tone="danger"`, and React says nothing about it. It does warn about `isWide`, because of the capital letter. Take the choices out first, and hand on the rest.' },
    { title: 'An answer for every page', kind: 'overengineering', wrong: 'mistake-every-page-wrong.tsx', right: 'mistake-every-page-right.tsx', why: 'These names say where a button is, and not what it means. Soon there are twenty, and nobody dares to change one. The checkout needs a main button in a certain place. The tone is there already, and the place is the job of the page.' },
    { title: 'Only the colour says it', kind: 'accessibility', wrong: 'mistake-colour-wrong.tsx', right: 'mistake-colour-right.tsx', why: 'Both tags read “Machine 4”. Someone who cannot tell green from red, or who listens to the page, does not learn that it is out of order. Keep the word in the same table as the class, and no tag can forget it.' },
  ],

  assessment: [
    { id: 'questions', kind: 'identify', objective: 0, prompt: 'Which pair of props should become **one** prop with named answers?', options: [
      { text: '`isWarning` and `isSuccess`', correct: true, because: 'A notice cannot be both. They are two answers to the same question.' },
      { text: '`isSmall` and `isWarning`', correct: false, because: 'Both can be true at once. One is about space, and one about meaning.' },
      { text: '`disabled` and `isSmall`', correct: false, because: 'A small button can be disabled. And `disabled` is about behaviour, which the browser knows.' },
      { text: '`title` and `isWarning`', correct: false, because: 'A title is a text of its own, and goes with any look.' },
    ] },
    { id: 'order', kind: 'predict', objective: 1, prompt: 'Which colours do the two lines have?', sample: 'question-order.tsx', options: [
      { text: 'Both are red', correct: true, because: 'Both rules are equally strong, and `loud` comes later in the CSS. The order in `className` changes nothing.' },
      { text: 'Machine 1 is red, and Machine 2 is blue', correct: false, because: 'That would be so if the last word in `className` won. The browser looks at the order of the rules.' },
      { text: 'Machine 1 is blue, and Machine 2 is red', correct: false, because: 'The first word does not win either.' },
      { text: 'Both are blue', correct: false, because: 'Of two equal rules, the later one wins, and not the earlier one.' },
    ] },
    { id: 'missing', kind: 'predict', objective: 1, prompt: '`Button` is the one from this lesson. Which classes does the button on `Page` have?', sample: 'question-default.tsx', options: [
      { text: '`button tone-plain size-medium`', correct: true, because: 'The machine has no tone, so the prop is `undefined`. Then the default stands in.' },
      { text: '`button size-medium`', correct: false, because: 'That happens with `null`, which no default replaces.' },
      { text: '`button undefined size-medium`', correct: false, because: 'The default is used before the table is read. And `filter` would remove it.' },
      { text: '`button tone-main size-medium`', correct: false, because: 'Nobody has asked for the main tone.' },
    ] },
    { id: 'spot', kind: 'spot-bug', objective: 0, prompt: 'The machine is ready. The tag says so, but it still has the look of a washing one. Which line causes it?', sample: 'question-spot.tsx', line: 9, because: '`useState` uses its argument at the first render only. Read the table while rendering: `looks[state]`.' },
    { id: 'delete', kind: 'scenario', objective: 2, prompt: 'Some buttons should ask “Are you sure?” before they do anything. What do you do?', options: [
      { text: 'Write another component, which uses `Button`', correct: true, because: 'It has a state and a dialog of its own. That is behaviour, and not a look.' },
      { text: 'Add the tone `confirm`', correct: false, because: 'A tone is a look. Then every plain button carries the code of a dialog.' },
      { text: 'Let `tone="danger"` always ask', correct: false, because: 'Then nobody can use the look without the question, and a look has a surprise in it.' },
      { text: 'Add `isConfirm`, `confirmText` and `onConfirm`', correct: false, because: 'Three props that mean nothing on most buttons. It is another component.' },
    ] },
    { id: 'place', kind: 'scenario', objective: 2, prompt: 'On one page, the button should stand 24 pixels lower. What fits best?', options: [
      { text: 'A class of the page, or an element around the button', correct: true, because: 'It is about the place, and only this page needs it.' },
      { text: 'A new size, `lower`', correct: false, because: 'It is not a size, and no other page will understand it.' },
      { text: 'A new prop, `marginTop`', correct: false, because: 'Then the next page needs `marginLeft`, and the button repeats what CSS can do.' },
      { text: 'A second button component', correct: false, because: 'It would be the same button. Only its place is different.' },
    ] },
    { id: 'joined', kind: 'single', objective: 0, prompt: 'A button has one prop, `variant`, with answers such as `danger-small` and `main-medium`. Now a third size comes. What happens?', options: [
      { text: 'Every tone needs one more answer', correct: true, because: 'Two questions share one prop, so each mix has to be listed. With `tone` and `size`, it is one more word.' },
      { text: 'One more answer is enough', correct: false, because: 'That is so with two props. Here each answer is a mix.' },
      { text: 'Nothing changes', correct: false, because: 'The new size has to be asked for somehow, in every tone.' },
      { text: 'The types no longer work', correct: false, because: 'They work. The list only grows with every mix.' },
    ] },
    { id: 'silent', kind: 'boolean', objective: 1, prompt: 'If an answer that the table does not know arrives from a server, React shows an error.', answer: false, because: 'The table gives `undefined`, and the button simply has no such class. TypeScript checks your code, and not what a server sends.' },
  ],

  challenge: {
    title: 'The machine that is broken and washing', kind: 'refactor', objective: 1,
    brief: 'In the laundry, every machine has a tag. `MachineTag` has a prop for each state, and **machine 3 is broken, but looks as if it were washing**. Give the tag one prop for its state and one for its size, and let it join the classes.',
    instructions: [
      '`state` is `free`, `washing` or `broken`. The tag has the class `tag`, and `state-free`, `state-washing` or `state-broken`.',
      'The tag also says it in words, after the name: “Machine 3: out of order”. The other words are “free” and “washing”.',
      '`size` is `medium` or `small`, with the class `size-medium` or `size-small`.',
      'Without a choice, the tag is free and medium.',
      'A tag that is broken and small also has the class `stands-out`. No other tag has it.',
      'The class of the page is added. Every other prop goes to the element, but `state` and `size` do not.',
      'Then let the page in `app.tsx` use the new props. This part is not checked, but you will see it.',
    ],
    hints: [
      'Which of the three yes-or-no props can be true together? Those that cannot are answers to one question.',
      'Make a table for the states. Each entry can hold two things: the class and the word.',
      'Take `state`, `size`, `className` and `children` out of the props, and give the first two a default. What is left goes to the element.',
      'Put all the classes into a list, take out what is empty with `filter(Boolean)`, and join them with a space.',
    ],
    starter: ['challenge/starter/machine-tag.tsx', 'challenge/starter/app.tsx', 'challenge/starter/styles.ts'],
    solution: ['challenge/solution/machine-tag.tsx'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'A machine has one state, so the tag has one prop for it. A machine that is broken and washing can no longer be written down:' },
      { type: 'code', sample: 'challenge/solution/machine-tag.tsx', marks: [15, 20] },
      { type: 'prose', text: 'The class and the word stand side by side in the table, so a new state cannot have one without the other. The list holds the look, the rule for the mix and the class of the page, and `filter(Boolean)` takes out what is not there. `rest` holds neither `state` nor `size`, so both stay out of the HTML.' },
    ],
  },

  references: [
    { title: 'React: Passing Props to a Component', url: 'https://react.dev/learn/passing-props-to-a-component' },
    { title: 'React: Applying CSS styles', url: 'https://react.dev/reference/react-dom/components/common#applying-css-styles' },
    { title: 'MDN: Introduction to the CSS cascade', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_cascade/Cascade' },
    { title: 'MDN: @layer', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/@layer' },
  ],
}
