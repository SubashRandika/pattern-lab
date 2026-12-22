import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'multi-step-forms',
  cast: { frame: ['AdoptionForm'], ring: ['answers'], square: ['stepsFor'], bar: ['whatApplies'], circle: ['HomeFields'], triangle: ['StepForm'] },

  recap: {
    idea: 'Keep every answer above the steps, and make each step a form of its own. Work out the steps and the questions from the answers, keep the current step by its name, and send only what applies. Move the focus to the heading of each new step.',
    sample: 'recap.tsx',
    use: ['Long forms that people fill in over several screens', 'Questions that depend on earlier answers', 'Groups that repeat, such as pets or passengers'],
    avoid: ['A few fields: one form is quicker to fill in', 'Steps kept on the page with `hidden`'],
    remember: [
      'One form for each step: the browser checks only its fields.',
      'The same rules decide what is asked, checked and sent.',
      'Back above the heading, Next at the end, and a key for each step.',
    ],
  },

  discover: [
    { type: 'prose', text: 'A dog rescue takes applications online. It asks about you, about your home, and about the pets you have already. For a house, it asks whether there is a garden, and for a garden, how high the fence is. A long page put people off, so the form is split into steps.' },
    { type: 'evolution', steps: [
      { label: '1. Steps hidden in one form', note: 'Every step stays on the page with `hidden`, so its answers are kept. But Next checks nothing, and **when a field in a hidden step is empty, Send does nothing at all**. The browser cannot show the field, and only writes to the console.', sample: 'adoption-1.tsx', marks: [16, 34] },
      { label: '2. One step at a time, by number', note: 'Now one step is on the page, and its fields are checked. But **the step is a number**: change your home from the check page, untick “I have other pets”, and Next leads to a step that is no longer there. The page is empty. And every answer is sent, also the fence of a house that became a flat.', sample: 'adoption-2.tsx', marks: [8, 17] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**The steps depend on the answers.** A step comes or goes when an answer changes.',
      '**Answers outlive their questions.** The fence stays in state after the house has become a flat.',
      '**The page changes under the person.** A screen reader and the keyboard must know where they are, and a quick double click must not undo itself.',
    ] },
    { type: 'prose', text: 'How do you split a form into steps that check, move and send correctly?' },
  ],

  concept: [
    { type: 'prose', text: 'The `answers` live in `AdoptionForm`, above the steps, as Where State Lives teaches. Only the current step is on the page, and each step is a **form of its own**, made by `StepForm`. The browser checks only the fields of that form, Enter in a field means Next, and nothing else on the page can stop it.' },
    { type: 'code', sample: 'step-form.tsx', marks: [12, 19] },
    { type: 'heading', text: 'Steps and questions that follow from the answers' },
    { type: 'prose', text: '`stepsFor` works the steps out from the `answers` at every render, and the current step is kept **by its name**. When a step comes or goes, the name still points at the same step. The same rules decide what `HomeFields` asks and what `whatApplies` sends: the fence of a flat stays in the answers, in case the person changes back, and is never sent.' },
    { type: 'code', sample: 'rescue.ts', marks: [17, 35] },
    { type: 'heading', text: 'Moving between steps' },
    { type: 'list', items: [
      '**A key for each step.** A new step is a new form, so React reuses nothing. Without it, the button that had the focus stays, now saying Back, and a second Enter goes back.',
      '**Back above the heading, Next at the end.** If Back appears where Next was, a double click goes forward and straight back.',
      '**The focus on the new heading.** A ref and an effect give it, as Keyboard and Focus shows. `autoFocus` on a heading does nothing.',
      '**Groups that repeat** get an id when an item is added, as Keys and Identity shows.',
    ] },
    { type: 'heading', text: 'The check page' },
    { type: 'prose', text: 'The last step shows what applies, with a button to change each part. After a change, Next goes back to the check, unless a step that is new comes first, such as the pets after “I have other pets”.' },
    { type: 'callout', title: 'Pattern or API?', text: 'Splitting a form into steps is a **component pattern**, built from React state and the browser’s forms, which React DOM passes on. Form libraries keep the answers of each step for you, but the rules here stay yours: what is asked, checked and sent.' },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['Short screens, each with one subject', 'A page that shows everything at once'],
      ['Questions only when they apply', 'Rules that must be kept in one place'],
      ['The browser’s checks for each step', 'Care with the focus and the buttons'],
    ] },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Form Validation** checks the whole application again on the server.',
      '**Keyboard and Focus** decides where the focus goes when the page changes.',
      '**State Machines** suits steps whose rules grow: which events each step takes.',
      '**Persisting State** saves a long application, so that a reload does not lose it.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'One form for each step', sample: 'step-form.tsx',
      notes: [
        { lines: [13, 13], text: 'The form is sent only when its fields are right. Enter in a field sends it too.' },
        { lines: [14, 15], text: 'Back comes before the heading, so it never takes the place of Next.' },
        { lines: [8, 10], text: 'The heading takes the focus when the step appears, if the person has moved.' },
      ],
    },
    {
      stage: 'improved', title: 'Rules that follow from the answers', sample: 'rescue.ts',
      notes: [
        { lines: [18, 20], text: 'The steps are worked out, never kept.' },
        { lines: [23, 24], text: 'One rule for each question that depends on another.' },
        { lines: [26, 35], text: 'What is sent uses the same rules. A flat sends no garden and no fence.' },
      ],
    },
    {
      stage: 'recommended', title: 'The whole form', sample: 'adoption-form.tsx',
      notes: [
        { lines: [13, 14], text: 'The current step is a name. Its place is found again at every render.' },
        { lines: [20, 24], text: 'After a change from the check, Next goes back to it, unless a step that is new comes first.' },
        { lines: [29, 29], text: 'A key for each step: a new step is a new form.' },
      ],
    },
    {
      stage: 'typescript', title: 'A group that repeats', sample: 'fields.tsx',
      notes: [
        { lines: [41, 41], text: 'Each pet has an id from the moment it is added.' },
        { lines: [37, 37], text: 'A change finds its pet by id, and makes a new list.' },
      ],
    },
    {
      stage: 'real-world', title: 'Questions as data', sample: 'form-from-data.tsx',
      notes: [
        { lines: [11, 16], text: 'The rescue’s staff change the questions. A rule says when each one applies.' },
        { lines: [20, 21], text: 'What is sent follows the same rules as what is shown.' },
      ],
    },
  ],

  playground: {
    files: ['app.tsx', 'adoption-form.tsx', 'step-form.tsx', 'fields.tsx', 'rescue.ts'], entry: 'app.tsx', component: 'AdoptionPage',
    tryThis: [
      'Choose a house with a garden, type a fence, then choose a flat. Send, and read what the rescue received.',
      'In `AdoptionForm`, remove `key={current}`. Go through two steps with the keyboard. Where is the focus after the second Next?',
      'Tick “I have other pets”, go on to the check, and use “Change your home” to untick it.',
    ],
  },

  applications: [
    { title: 'Sign-ups and applications', why: 'Insurance, rentals, jobs and grants ask many questions, and some only for some people.' },
    { title: 'Checkouts', why: 'Address, delivery and payment, with a check page that can change each part.' },
    { title: 'Settings that grow', why: 'A form built from data, where an administrator adds a question without a release.' },
  ],

  mistakes: [
    { title: 'Back where Next was', kind: 'accessibility', wrong: 'mistake-back-wrong.tsx', right: 'mistake-back-right.tsx', why: 'On the second step, Back appears where Next was. A double click on Next goes forward, and its second click presses Back. Put Back above the heading and Next at the end, and give each step a key.' },
    { title: 'autoFocus on a heading', kind: 'assumption', wrong: 'mistake-focus-wrong.tsx', right: 'mistake-focus-right.tsx', why: 'React gives `autoFocus` to fields and buttons, not to a heading, so the focus stays where it was. Move it with a ref and an effect when the step changes.' },
    { title: 'Answers that no longer apply', kind: 'implementation', wrong: 'mistake-sent-wrong.ts', right: 'mistake-sent-right.ts', why: 'The person said house, garden and 120 cm, then chose a flat. The answers still have the fence, and the rescue receives it. Send what the rules say applies.' },
  ],

  assessment: [
    { id: 'hidden', kind: 'predict', objective: 0, prompt: 'Step 2 is on the page, and the fence in step 1 is empty. What happens when Send is pressed?', sample: 'question-hidden.tsx', options: [
      { text: 'Nothing is sent, and the page says nothing', correct: true, because: 'The browser checks every field of the form, finds the fence empty, and cannot show it. It only writes to the console.' },
      { text: 'It is sent without the fence', correct: false, because: 'A required field that is empty stops the form, hidden or not.' },
      { text: 'The page goes back to step 1', correct: false, because: 'The browser does not know about steps.' },
      { text: 'React shows an error', correct: false, because: 'React is not asked. The browser stops the form before `onSubmit`.' },
    ] },
    { id: 'number', kind: 'spot-bug', objective: 1, prompt: 'Change your home from the check page, untick “I have other pets”, and Next leads to an empty page. Which line keeps the wrong thing?', sample: 'question-bug.tsx', line: 11, because: 'The step to return to is kept as a number. When the pets step has gone, the check moves from 3 to 2, and 3 points past the end. Keep the step by its name.' },
    { id: 'autofocus', kind: 'boolean', objective: 2, prompt: '`autoFocus` on the heading of a new step gives it the focus.', answer: false, because: 'React gives `autoFocus` to fields and buttons only. Move the focus with a ref and an effect.' },
    { id: 'form', kind: 'single', objective: 0, prompt: 'Why is each step a form of its own?', options: [
      { text: 'The browser checks only the fields of that step, and Enter means Next', correct: true, because: 'A form is checked and sent as a whole. One form for each step makes a step the whole.' },
      { text: 'React needs a form for each state', correct: false, because: 'React does not need forms at all.' },
      { text: 'So that the answers are kept', correct: false, because: 'The answers are kept in state above the steps.' },
      { text: 'Because one page may have only one form', correct: false, because: 'A page may have many forms.' },
    ] },
    { id: 'flat', kind: 'scenario', objective: 1, prompt: 'Someone says house, garden, 120 cm, and then changes to a flat. What does the rescue receive about the home?', options: [
      { text: 'A flat, and nothing about a garden or a fence', correct: true, because: 'The rules that hide those questions also leave them out of what is sent.' },
      { text: 'A flat, a garden and a fence of 120 cm', correct: false, because: 'Those answers no longer apply. Sending them confuses the rescue.' },
      { text: 'A flat, and a fence of 0', correct: false, because: 'There is no fence to send at all.' },
      { text: 'An error, because the garden was not unticked', correct: false, because: 'The person did nothing wrong. The form decides what applies.' },
    ] },
    { id: 'buttons', kind: 'identify', objective: 2, prompt: 'Which layout lets a double click on Next go forward once, and stay there?', options: [
      { text: 'Back above the heading, Next at the end of the step', correct: true, because: 'Nothing new appears where Next was.' },
      { text: 'Back and then Next, side by side, at the end', correct: false, because: 'On the second step, Back appears where Next was on the first.' },
      { text: 'Next replaced by Back on the second step', correct: false, because: 'The second click presses Back.' },
      { text: 'The same buttons, without a key for each step', correct: false, because: 'React reuses the button, which keeps the focus while it says something else.' },
    ] },
  ],

  challenge: {
    title: 'An application that moves well', kind: 'fix', objective: 1,
    brief: 'The rescue’s form keeps every step on the page with `hidden`, in one form, with the step as a number. Next checks nothing, Send does nothing when a hidden field is empty, the focus stays where it was, a change from the check page goes astray, and every answer is sent. Make each step work on its own.',
    instructions: [
      'Keep `AdoptionForm` and its `send`, the headings, the labels and the buttons of the starter.',
      'Next checks only the fields of its step, and Enter in a field means Next.',
      'Back keeps the answers.',
      'The fence is asked only for a house with a garden.',
      'After Change your details or Change your home, Next goes back to the check, also when the pets step has gone.',
      'The focus goes to the heading of each new step, and not when the form opens.',
      'Send gives `send` only what applies: no garden or fence for a flat, and no pets without other pets.',
    ],
    hints: [
      'Keep the answers in state in `AdoptionForm`, and render only the current step.',
      'Make each step its own `<form>` with a submit button for Next. Back is a `type="button"` above the heading.',
      'Keep the current step as a name, such as `home`, and work the list of steps out from the answers. Remember that the person came from the check.',
      'Give the heading `tabIndex={-1}` and a ref, and focus it in an effect when the step changes.',
      'Write one function that says which answers apply, and send what it returns.',
    ],
    starter: ['challenge/starter/adoption-form.tsx', 'challenge/starter/app.tsx'],
    solution: ['challenge/solution/adoption-form.tsx'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'The answers live above the steps, and each step is a form, so the browser checks only its fields. The steps are worked out from the answers, the current step is a name, and the same rules choose what is sent. A key for each step and Back above the heading keep a double click in place, and an effect gives the focus to the new heading.' },
      { type: 'code', sample: 'challenge/solution/adoption-form.tsx', marks: [44, 68] },
    ],
  },

  references: [
    { title: 'React: Sharing state between components', url: 'https://react.dev/learn/sharing-state-between-components' },
    { title: 'React: Preserving and resetting state', url: 'https://react.dev/learn/preserving-and-resetting-state' },
    { title: 'MDN: Client-side form validation', url: 'https://developer.mozilla.org/en-US/docs/Learn/Forms/Form_validation' },
    { title: 'GOV.UK Design System: Question pages', url: 'https://design-system.service.gov.uk/patterns/question-pages/' },
    { title: 'GOV.UK Design System: Check answers', url: 'https://design-system.service.gov.uk/patterns/check-answers/' },
  ],
}
