import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'form-actions',
  cast: { frame: ['ProposalForm'], square: ['send'], circle: ['SendButton'], triangle: ['save'], bar: ['DraftButton'], ring: ['draft'] },

  recap: {
    idea: 'Give a form a function in `action`, and a second button its own in `formAction`. A button inside the form learns from `useFormStatus` that the form is busy. After each action, React puts every field back to its default, so say what that default is.',
    sample: 'recap.tsx',
    use: ['Forms that send data and wait for an answer', 'A second button that does something else with the same fields', 'Buttons and status lines shared by many forms'],
    avoid: ['`useFormStatus` in the part that renders the form', 'A radio, a checkbox or a `<select>` kept in state', '`requestFormReset` outside a transition'],
    remember: [
      'React runs the action again for a second click. Prevent the click while the form is pending.',
      'Text goes back to its `defaultValue`, a radio or checkbox to its `defaultChecked`.',
      'Text kept in state is not emptied. Empty it in the action.',
    ],
  },

  discover: [
    { type: 'prose', text: 'A small conference asks for talks. Its form has a title, an abstract, a level that decides how long the talk is, and two buttons: Submit the proposal, and Save draft for people who are not ready yet. The server takes a second to answer.' },
    { type: 'evolution', steps: [
      { label: '1. One action and a flag', note: 'Both buttons run `handle`, which looks at `intent` to know what to do. **The button never says “Sending…”**, although `pending` is right there, so people click again and the proposal is sent twice. Worse, **saving a draft empties the form**.', sample: 'proposal-1.tsx', marks: [5, 10] },
      { label: '2. Everything in state', note: 'The fields are kept in state, so the text of a draft stays. But the level jumps back to Intermediate, while the state still says Advanced: **the talk is then sent at the wrong level**. And the text also stays when it should go, after the proposal is sent.', sample: 'proposal-2.tsx', marks: [22, 24] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**Who knows?** The form is busy, and the button has to say so. Passing that down by hand reaches into every button of every form.',
      '**Two buttons, one form.** Each new button adds a flag and a branch to the same function.',
      '**A reset you did not ask for.** React empties a form after its action. That is right for a proposal and wrong for a draft.',
      '**Page and state can disagree.** The reset changes the page, and does not tell the state.',
    ] },
    { type: 'prose', text: 'How does a button know what its form is doing, and who decides what is left in the fields afterwards?' },
  ],

  concept: [
    { type: 'prose', text: 'When a form’s `action` is a function, React DOM does three things: it calls the function with the form’s data, it tells the parts inside the form that it is **pending**, and when the function has ended it **resets** the form. Actions covers the function itself and its answer. This lesson is about the form around it.' },
    { type: 'heading', text: 'A button that knows' },
    { type: 'prose', text: '`useFormStatus` tells a part about the form **around it**: whether it is `pending`, the `data` being sent, and which `action` is running. The part has to be inside the form. In the part that renders the form, there is no form around it, and `pending` is always false.' },
    { type: 'code', sample: 'send-button.tsx', marks: [5, 10] },
    { type: 'prose', text: 'React does not stop a second click. It runs the action again at once, beside the first, unlike `useActionState`, which runs one call after another. So the button prevents the click while the form is pending. It uses `aria-disabled` and not `disabled`, so it keeps the focus.' },
    { type: 'heading', text: 'Two buttons, two actions' },
    { type: 'prose', text: 'A submit button can have an action of its own in `formAction`. It runs **instead of** the form’s, with the same fields. No flag is needed: `ProposalForm` has `send` for one button and `save` for the other. Pressing Enter in a field uses the first submit button of the form.' },
    { type: 'code', sample: 'buttons.tsx', marks: [9, 28] },
    { type: 'prose', text: 'Both buttons are told that the form is pending. The `name` and `value` of the button that was pressed are in the `data`, so `SendButton` knows when it was the one. `DraftButton` has no name, because React keeps the name of a button whose `formAction` is a function for itself, and says so in the console if you give one.' },
    { type: 'heading', text: 'What the reset puts back' },
    { type: 'prose', text: 'After the action, React puts every field back to its **default**. A text field that you did not give one is emptied.' },
    { type: 'table', head: ['The field', 'After the reset'], rows: [
      ['Text with `defaultValue`', 'Its `defaultValue`, as last rendered'],
      ['A radio or checkbox with `defaultChecked`', 'Its `defaultChecked`, as last rendered'],
      ['A `<select>` with `defaultValue`', 'The `defaultValue` it was first given'],
      ['Text with `value` from state', 'Its value: the text stays'],
      ['A radio or checkbox with `checked` from state', 'What it was when the form appeared. **The state is not told**'],
      ['A `<select>` with `value` from state', 'Its first option. **The state is not told**'],
    ] },
    { type: 'prose', text: 'So you decide what stays by choosing the defaults. `ProposalForm` keeps the last saved `draft`, and gives it to the title and the abstract: after `save`, the reset brings back the same text. `send` forgets the `draft`, so the next reset empties them. The level is needed in state, for the length of the talk, and is also the default of the radios, so the two always agree.' },
    { type: 'heading', text: 'A reset when you want one' },
    { type: 'prose', text: '`requestFormReset` from React DOM asks for the same reset without an action. Call it in `startTransition`: React then changes the state first, and puts the fields back to the new defaults. Outside a transition it also resets, and React writes an error in the console.' },
    { type: 'code', sample: 'proposal-form.tsx', marks: [11, 29] },
    { type: 'callout', title: 'Pattern or API?', text: '`useFormStatus`, `requestFormReset` and functions in `action` and `formAction` are **React DOM APIs**, new in React 19. The reset itself, and the defaults it goes back to, come from the browser.' },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['Buttons that know their form, with no props passed down', 'A part of its own for each such button'],
      ['One function for each button, without flags', 'A name on the second button'],
      ['A form that empties itself', 'A choice of default for each field that should stay'],
    ] },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Building Forms** covers fields, names and `FormData`.',
      '**Actions** keeps the answer of an action with `useActionState`.',
      '**Optimistic Updates** shows the result before the server has answered.',
      '**Form Validation** says what is wrong before anything is sent.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'A button inside the form', sample: 'send-button.tsx',
      notes: [
        { lines: [5, 5], text: '`useFormStatus` reads the form around this part. It takes no arguments.' },
        { lines: [7, 8], text: 'While the form is pending, a click is prevented and the text says why.' },
      ],
    },
    {
      stage: 'improved', title: 'Two buttons that know which was pressed', sample: 'buttons.tsx',
      notes: [
        { lines: [11, 13], text: 'The `name` and `value` of the pressed button are in the data, so only this button says “Sending…”.' },
        { lines: [22, 24], text: '`formAction` runs `save` instead of the form’s action. When the data has no `send` in it, this button was the one.' },
      ],
    },
    {
      stage: 'recommended', title: 'The proposal form', sample: 'proposal-form.tsx',
      notes: [
        { lines: [11, 20], text: 'One action for each button. `send` forgets the draft, and `save` keeps the server’s answer in it.' },
        { lines: [24, 28], text: 'In a transition, the draft goes first, and the fields then go back to their new default: empty.' },
        { lines: [33, 34], text: 'The saved draft is the default of the text.' },
        { lines: [38, 38], text: 'The level chosen is the default of the radios. With `checked` instead, the page and the state would disagree after the reset.' },
      ],
    },
    {
      stage: 'typescript', title: 'A typed server', sample: 'proposals.ts',
      notes: [
        { lines: [1, 9], text: '`Record<Level, string>` asks for a length for every level.' },
        { lines: [14, 16], text: '`FormData` holds text or files, so one function turns it into a `Proposal`. A real server checks it too.' },
      ],
    },
    {
      stage: 'real-world', title: 'A status line for every form', sample: 'form-status.tsx',
      notes: [
        { lines: [5, 5], text: 'The part asks the form around it, so it works in any form of the product, with nothing passed down but the words.' },
        { lines: [6, 6], text: 'It reads what is being sent from `data`, and `role="status"` has it read out.' },
      ],
    },
  ],

  playground: {
    files: ['proposal-form.tsx', 'buttons.tsx', 'proposals.ts'], entry: 'proposal-form.tsx', component: 'ProposalForm',
    tryThis: [
      'Type a title, choose Advanced and press Save draft. What does each button say, and what stays? Then submit it.',
      'Change `defaultChecked` to `checked`, choose Advanced and submit. Do the level and its length agree?',
      'Call `requestFormReset` outside `startTransition`, and press Start again. What does the console say?',
    ],
  },

  applications: [
    { title: 'Editors with drafts', why: 'Publish and Save draft send the same fields to two places. Each button has its own action, and a saved draft stays on the page.' },
    { title: 'Comment boxes', why: 'The box is empty as soon as the comment is sent, ready for the next one, with no state for its text.' },
    { title: 'Tables with a form in each row', why: 'Approve and Reject are two buttons of a small form. `useFormStatus` marks only the row that is busy.' },
    { title: 'Buttons in a design system', why: 'One submit button that reads its form works in every form of the product, and nobody can forget to pass it a flag.' },
  ],

  mistakes: [
    { title: 'Asking from outside the form', kind: 'implementation', wrong: 'mistake-status-wrong.tsx', right: 'mistake-status-right.tsx', why: '`TitleForm` renders the form, so there is no form around it. `pending` stays false, and the button never says “Sending…”. Nothing warns you. Move the button into a part of its own, inside the form.' },
    { title: 'Trusting React to stop a second click', kind: 'assumption', wrong: 'mistake-twice-wrong.tsx', right: 'mistake-twice-right.tsx', why: 'The button says “Sending…”, and a second click still runs the action again, before the first has ended. The server receives the proposal twice. Prevent the click while the form is pending.' },
    { title: 'A choice kept in state', kind: 'assumption', wrong: 'mistake-choice-wrong.tsx', right: 'mistake-choice-right.tsx', why: 'After the reset, the `<select>` shows its first option, Beginner, and the state still says Advanced. The page shows the length of an advanced talk, and the next proposal is sent as Beginner. Let the form keep the choice, with a default, and put the state back to the same default in the action.' },
    { title: 'Expecting the reset to empty the state', kind: 'maintainability', wrong: 'mistake-state-wrong.tsx', right: 'mistake-state-right.tsx', why: 'The abstract is in state, to count its words. After sending, the title is empty and the old abstract is still there, ready to be sent with the next talk. Empty the state in the action.' },
  ],

  assessment: [
    { id: 'kept', kind: 'predict', objective: 2, prompt: 'The speaker types the title “Hooks in depth” and presses Save draft. What does the title show once the draft is saved?', sample: 'proposal-form.tsx', options: [
      { text: '“Hooks in depth”', correct: true, because: '`save` keeps the draft, which is the `defaultValue` of the title. The reset puts the title back to it.' },
      { text: 'Nothing', correct: false, because: 'That would happen without a `defaultValue`. Here the saved draft is the default.' },
      { text: 'The title of the draft before this one', correct: false, because: 'React renders the new default first, and resets the field after that.' },
      { text: 'An error, because the title is not kept in state', correct: false, because: 'The form keeps the text itself. That is what `defaultValue` is for.' },
    ] },
    { id: 'twice', kind: 'boolean', objective: 1, prompt: 'While the `action` of a form is running, React ignores further clicks on its submit button.', answer: false, because: 'React runs the action again for each click, beside the first. The button has to prevent the click itself.' },
    { id: 'around', kind: 'identify', objective: 0, prompt: 'Which part learns from `useFormStatus` that a form is pending?', options: [
      { text: 'A button component rendered inside the form', correct: true, because: 'It has the form around it.' },
      { text: 'The component whose JSX contains the `<form>`', correct: false, because: 'The form is inside that component, and not around it.' },
      { text: 'A status line next to the form', correct: false, because: 'It has no form around it. Move it inside.' },
      { text: 'Every component of the page', correct: false, because: 'Only those inside the form that is being sent.' },
    ] },
    { id: 'type', kind: 'spot-bug', objective: 1, prompt: 'Save draft does nothing at all: no error, and no draft. Which line causes it?', sample: 'question-type.tsx', line: 8, because: 'With `type="button"`, line 8 is not a submit button, so its `formAction` never runs. Leave the type out.' },
    { id: 'outside', kind: 'single', objective: 2, prompt: 'A click handler calls `requestFormReset(form)`, and not in a transition. What happens?', options: [
      { text: 'The form is reset, and React writes an error in the console', correct: true, because: 'React asks for a transition, so that the reset waits for the new defaults.' },
      { text: 'Nothing: the form keeps its text', correct: false, because: 'The reset still happens.' },
      { text: 'The form is sent, and then reset', correct: false, because: 'It only resets. Nothing is sent.' },
      { text: 'The state of the component is emptied too', correct: false, because: 'A reset never touches state.' },
    ] },
    { id: 'priority', kind: 'scenario', objective: 2, prompt: 'A support form has a `<select>` for the priority, kept in state to show a hint. After sending, the hint says “Urgent” and the `<select>` shows “Low”. What should you do?', options: [
      { text: 'Give the `<select>` a `defaultValue`, and set the state to the same value in the action', correct: true, because: 'The form keeps the choice, the state follows it, and after the reset both show the default.' },
      { text: 'Set the state to “Low” whenever the component renders', correct: false, because: 'Then the hint could never say anything else.' },
      { text: 'Call `requestFormReset` after the action', correct: false, because: 'React has already reset the form. A second reset gives the same result.' },
      { text: 'Send the priority from the state instead', correct: false, because: 'The page would still show “Low” to the person who sends it.' },
    ] },
    { id: 'pressed', kind: 'single', objective: 0, prompt: 'Both buttons of a form are told that it is pending. How does Submit know that it was the one pressed?', options: [
      { text: 'Its `name` and `value` are in the `data` of `useFormStatus`', correct: true, because: 'The form’s data holds the name and value of the button that sent it.' },
      { text: '`pending` is true only in the button that was pressed', correct: false, because: 'Every part inside the form gets the same `pending`.' },
      { text: 'It cannot know, so both should say “Sending…”', correct: false, because: 'The data tells, and a draft that says “Sending…” would worry people.' },
      { text: 'It has the focus', correct: false, because: 'When someone presses Enter in a field, the field has the focus.' },
    ] },
  ],

  challenge: {
    title: 'A proposal form that keeps its word', kind: 'fix', objective: 2,
    brief: 'The conference’s form never says that it is sending, and sends a proposal twice when someone clicks twice. Saving a draft empties the text. After a proposal is sent, the level goes back to Intermediate while the page still shows the length of an advanced talk. And Start again writes an error in the console. Fix it.',
    instructions: [
      'While a proposal is being sent, its button says “Sending…”, and another click sends nothing.',
      'Save draft runs an action of its own. While a draft is being saved, its button says “Saving…”, and the other keeps its text.',
      'After a draft is saved, its text stays in the form. After a proposal is sent, the title and the abstract are empty, also when a draft was saved before.',
      'After a proposal is sent, the level that was chosen stays, and agrees with the length below it.',
      'Start again empties the text, with no error in the console.',
      'Keep `ProposalForm({ submitProposal, saveDraft })`, the radios, the labels and the texts. The checks give it a server of their own.',
    ],
    hints: [
      '`useFormStatus` works only inside the form. Make a component for each button, and prevent the click while `pending` is true.',
      'Use `formAction` for Save draft. The `data` of `useFormStatus` holds the `name` and `value` of the other button when that one was pressed.',
      'React puts every field back to its default after an action. Keep the saved draft in state, and use it as the `defaultValue` of the text. Forget it when the proposal is sent.',
      'A radio goes back to its `defaultChecked`. Use the level in state for that, instead of `checked`. Put the changes of Start again in `startTransition`.',
    ],
    starter: ['challenge/starter/proposal-form.tsx', 'challenge/starter/app.tsx'],
    solution: ['challenge/solution/proposal-form.tsx'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'Each button is a part inside the form, so it knows when the form is pending, and from the data whether it was the one pressed.' },
      { type: 'code', sample: 'challenge/solution/proposal-form.tsx', marks: [16, 34] },
      { type: 'prose', text: 'The defaults decide what the reset leaves: the saved draft, nothing once the proposal is sent, and always the level that was chosen.' },
      { type: 'code', sample: 'challenge/solution/proposal-form.tsx', marks: [40, 66] },
    ],
  },

  references: [
    { title: 'React DOM: useFormStatus', url: 'https://react.dev/reference/react-dom/hooks/useFormStatus' },
    { title: 'React DOM: <form>', url: 'https://react.dev/reference/react-dom/components/form' },
    { title: 'React DOM: requestFormReset', url: 'https://react.dev/reference/react-dom/requestFormReset' },
    { title: 'React 19', url: 'https://react.dev/blog/2024/12/05/react-19' },
    { title: 'MDN: HTMLFormElement reset()', url: 'https://developer.mozilla.org/en-US/docs/Web/API/HTMLFormElement/reset' },
  ],
}
