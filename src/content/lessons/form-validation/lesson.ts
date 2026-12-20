import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'form-validation',
  cast: { frame: ['EntryForm'], square: ['checkEntry'], circle: ['Field'], ring: ['left'], triangle: ['submitEntry'] },

  recap: {
    idea: 'Check every field at every render with one set of rules that the server runs too. Show a message once its field has been left or the form sent, link it to the field, and let it go as soon as the field is right.',
    sample: 'recap.tsx',
    use: ['Rules across fields, or rules only the server can check', 'Messages in your own words, at the right moment', 'Long forms, where the first field to fix must be found'],
    avoid: ['Messages at the first letter typed', 'Errors shown only in red', 'Rules written twice, once on the page and once on the server'],
    remember: [
      'Wait until a field is left; then check it at every change.',
      'Link each message with `aria-describedby`, and mark the field with `aria-invalid`.',
      'On Send, put the focus on the first field to fix.',
      'The server checks everything again. Show its answer at its field.',
    ],
  },

  discover: [
    { type: 'prose', text: 'You are building the entry form of a city marathon: the name for the runner’s bib, an email address, the date of birth, the distance and a phone number for emergencies. Runners under 18 on race day may run the 10 km, but not the marathon. The server knows which bib names are taken.' },
    { type: 'evolution', steps: [
      { label: '1. Check at every key', note: 'The email field says “Enter your email address.” before the runner has typed anything, and **“Enter an email address such as name@example.com.” at the first letter**. The message is red, and only red.', sample: 'entry-1.tsx', marks: [6, 11] },
      { label: '2. Check when sent', note: 'Now the messages wait for Send. But **a message stays after its field is right**, until the next Send. Nobody is told that runners under 18 cannot run the marathon until the server says so, and when the server refuses a bib name, the form says **“Something went wrong.”**', sample: 'entry-2.tsx', marks: [11, 16] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**When to speak.** Too early is rude, too late is useless, and a message that outlives its mistake is wrong.',
      '**Rules across fields.** Whether the marathon is allowed depends on the date of birth. Where does that message go?',
      '**Two places.** The server must check everything again, because a request can come from anywhere. Two copies of the rules soon disagree.',
      '**Everyone must notice.** A red border says nothing to someone who cannot see it.',
    ] },
    { type: 'prose', text: 'When should a form check what was typed, where do the rules live, and how does every runner learn what to fix?' },
  ],

  concept: [
    { type: 'prose', text: 'Form validation decides **what** is wrong, **when** to say so, and **how** everyone notices. Keep the three apart: the rules in one module, the timing in the form, and the messages in each field.' },
    { type: 'heading', text: 'One set of rules' },
    { type: 'prose', text: '`checkEntry` takes an entry and returns a message for each field that is wrong. The page runs it to help the runner, and the server runs the same one, because only the server’s check protects the data. A rule across fields, such as age and distance, gives its message to the field the runner is most likely to change: here, the distance.' },
    { type: 'code', sample: 'rules.ts', marks: [30, 34] },
    { type: 'prose', text: 'Some rules only the server can check, such as a bib name that another runner has. It answers with the same shape, a message for each field, so the page shows them in the same places.' },
    { type: 'heading', text: 'When to check, and when to show' },
    { type: 'prose', text: 'Check at every render: the messages are derived from what was typed, so a message goes as soon as its field is right. **Show** a message only once the runner has left its field, or pressed Send. Before that, they are still typing.' },
    { type: 'table', head: ['Moment', 'What the runner sees'], rows: [
      ['Typing in a field for the first time', 'No message'],
      ['Leaving the field', 'Its message, if it is wrong'],
      ['Typing again in a field with a message', 'The message goes as soon as the field is right'],
      ['Send', 'Every message, nothing sent, and the focus on the first field to fix'],
      ['The server’s answer', 'Its messages at their fields, and everything typed still there'],
    ] },
    { type: 'code', sample: 'email-field.tsx', marks: [8, 10] },
    { type: 'heading', text: 'Messages everyone notices' },
    { type: 'prose', text: 'A message is text next to its field. The field points to it with `aria-describedby`, so a screen reader reads it with the field, and `aria-invalid` says that it is wrong. `useId` makes the ids, so a field can be used twice on a page. Colour can add to that, but never replace it.' },
    { type: 'code', sample: 'field.tsx', marks: [9, 15] },
    { type: 'heading', text: 'The browser’s own checks' },
    { type: 'prose', text: 'For a short form, `required` and `type="email"` are enough, and the browser speaks the reader’s language. When you need your own timing, rules across fields or the server’s answers, show your own messages and turn the browser’s off with `noValidate`. Keep the types: they still choose the keyboard on a phone. Keeping both at once means that Send never reaches your messages.' },
    { type: 'callout', title: 'Pattern or API?', text: 'Form validation is a **state technique**: the messages are derived from the state of the form. React has no validation API. Libraries such as Zod and React Hook Form help, and the ideas are the same.' },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['Messages at the right moment, in your words', 'The browser’s messages, in the reader’s language'],
      ['One set of rules on the page and on the server', 'A module that both can import'],
      ['Messages that everyone notices, and a focus that leads to them', 'An id, a description and a focus move for each field'],
    ] },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Building Forms** covers fields, labels and the browser’s own checks.',
      '**Derived State** works the messages out from the state, instead of storing them.',
      '**Actions** sends a form and keeps its answer.',
      '**Events** handles leaving a field, with `onBlur`.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'One field, at the right moment', sample: 'email-field.tsx',
      notes: [
        { lines: [6, 6], text: '`left` remembers that the runner has left the field once.' },
        { lines: [9, 10], text: 'The error is worked out at every render, and shown only once the field has been left.' },
      ],
    },
    {
      stage: 'improved', title: 'A field that everyone can read', sample: 'field.tsx',
      notes: [
        { lines: [9, 10], text: '`useId` makes an id for the control and one for its message.' },
        { lines: [14, 14], text: 'The control gets its id, `aria-invalid`, and `aria-describedby` pointing to the message.' },
        { lines: [15, 15], text: 'The message, as text, with the id that the control points to.' },
      ],
    },
    {
      stage: 'recommended', title: 'The entry form', sample: 'entry-form.tsx',
      notes: [
        { lines: [16, 18], text: 'The errors come from the rules and from the server’s last answer. A message shows once its field was left, or after Send.' },
        { lines: [20, 23], text: 'A change drops the server’s answer for that field, which was about the old value.' },
        { lines: [26, 30], text: 'Send shows every message, and puts the focus on the first field to fix instead of sending.' },
        { lines: [32, 37], text: 'The server’s answer goes to its fields, and the focus to the first of them. What was typed is state, so it stays.' },
      ],
    },
    {
      stage: 'typescript', title: 'Typed rules', sample: 'rules.ts',
      notes: [
        { lines: [3, 6], text: '`Errors` has an optional message for each field of the `Entry`, so a misspelled field name does not compile.' },
        { lines: [30, 34], text: 'The rule across fields gives its message to the distance.' },
        { lines: [41, 42], text: '`firstToFix` follows the order of the form, so the focus goes where the runner expects.' },
      ],
    },
    {
      stage: 'real-world', title: 'The same rules with Zod', sample: 'schema.ts',
      notes: [
        { lines: [5, 13], text: 'Each field and its messages, in a schema that the page and the server can both import.' },
        { lines: [14, 17], text: 'The rule across fields, with the field that gets its message.' },
        { lines: [22, 28], text: 'The issues become the same `Errors` as before, so the form does not change.' },
      ],
    },
  ],

  playground: {
    files: ['entry-form.tsx', 'field.tsx', 'rules.ts', 'server.ts'], entry: 'entry-form.tsx', component: 'EntryForm',
    tryThis: [
      'Type “ada” in Email, then press Tab. Type the rest. When does the message come, and when does it go?',
      'Fill everything in with the bib name “Ada”, and press Send. Where does the server’s answer go?',
      'In `rules.ts`, allow the marathon from 16. Which other part of the app now follows the new rule?',
    ],
  },

  applications: [
    { title: 'Sign-up forms', why: 'A user name that is taken, or a password that a leak list knows, can only be checked on the server. The answer goes to its field like any other message.' },
    { title: 'Checkout', why: 'An address and a card number have rules of their own, and the payment provider has the last word. The page helps, and never decides alone.' },
    { title: 'Long forms', why: 'Insurance and tax forms list their errors in a summary at the top, with links to the fields, and put the focus on the summary or on the first field to fix.' },
    { title: 'Forms in a design system', why: 'A `Field` with its label, its message and its ids, written once, makes every form of the product link its messages the same way.' },
  ],

  mistakes: [
    { title: 'The browser’s checks and your own', kind: 'assumption', wrong: 'mistake-browser-wrong.tsx', right: 'mistake-browser-right.tsx', why: 'The fields are `required`, and the form shows its own messages too. On Send, the browser stops the form at the first empty field with its own bubble, `onSubmit` never runs, and the form’s messages never appear. Choose one: here, `noValidate` and your own.' },
    { title: 'Only red', kind: 'accessibility', wrong: 'mistake-red-wrong.tsx', right: 'mistake-red-right.tsx', why: 'A red outline is the only sign. People who cannot tell red apart, or cannot see the screen, are not told anything, and a screen reader reads the field as fine. Write the message as text, point the field to it with `aria-describedby`, and set `aria-invalid`.' },
    { title: 'Rules written twice', kind: 'maintainability', wrong: 'mistake-rules-wrong.ts', right: 'mistake-rules-right.ts', why: 'When the printer changed, someone shortened the bib names on the server to 10 letters, and not on the page. The page accepts “Annabel Lee”, and the server refuses it with “Invalid entry.”. Keep the rules in one module that the page and the server both run.' },
  ],

  assessment: [
    { id: 'typing', kind: 'predict', objective: 0, prompt: 'The runner has typed “ada” in Email and has not left the field. What do they see?', sample: 'email-field.tsx', options: [
      { text: 'No message', correct: true, because: 'The error is worked out, but shown only once the field has been left.' },
      { text: '“Enter an email address such as name@example.com.”', correct: false, because: 'That shows only after they leave the field.' },
      { text: '“Enter your email address.”', correct: false, because: 'The field is not empty, and no message shows yet anyway.' },
      { text: 'The browser’s own bubble', correct: false, because: 'The browser checks only when the form is sent, and this field is not in a form.' },
    ] },
    { id: 'novalidate', kind: 'boolean', objective: 2, prompt: 'With `noValidate` on the form, the browser no longer stops Send because a `required` field is empty.', answer: true, because: '`noValidate` turns off the browser’s checks when the form is sent. The form must then check, and show its own messages.' },
    { id: 'where', kind: 'single', objective: 1, prompt: 'Where should the rule “at most 12 letters on a bib” live?', options: [
      { text: 'In one module of rules, which the page and the server both run', correct: true, because: 'A change is made once, and the page and the server never disagree.' },
      { text: 'Only on the page, where the runner types', correct: false, because: 'A request can come from anywhere. The server must check too.' },
      { text: 'Only on the server, which has the last word', correct: false, because: 'Then the runner learns about it only after sending, and waits for nothing.' },
      { text: 'In `maxLength` on the field, and in the server’s own code', correct: false, because: 'Two copies of the rule, which will one day disagree.' },
    ] },
    { id: 'link', kind: 'spot-bug', objective: 2, prompt: 'The message shows under the field, but a screen reader never reads it with the field. Which line causes it?', sample: 'question-link.tsx', line: 9, because: 'Line 9 gives the message the id `phone-error`, while the field points to `${id}-error`. Use the same id from `useId` for both.' },
    { id: 'taken', kind: 'scenario', objective: 1, prompt: 'Only the server knows that a bib name is taken. What should the form do?', options: [
      { text: 'Send the entry, and show the server’s answer at the bib name, with everything typed still there', correct: true, because: 'The answer has the same shape as the page’s own messages, so it goes to the same place.' },
      { text: 'Say “Something went wrong.” above the form', correct: false, because: 'The runner does not learn what to change, or where.' },
      { text: 'Empty the form, so the runner can start again', correct: false, because: 'Everything else was right. Keep it.' },
      { text: 'Check it in `checkEntry` with a list of names in the page', correct: false, because: 'The page cannot know every name taken. Only the server can.' },
    ] },
    { id: 'across', kind: 'identify', objective: 1, prompt: 'Which of these is a rule across fields?', options: [
      { text: 'Runners under 18 on race day cannot enter the marathon', correct: true, because: 'It depends on the date of birth and on the distance together.' },
      { text: 'The email address must contain an @', correct: false, because: 'It needs only the email.' },
      { text: 'The bib name can have at most 12 letters', correct: false, because: 'It needs only the bib name.' },
      { text: 'The bib name must not be taken', correct: false, because: 'It needs only the bib name, and the server.' },
    ] },
    { id: 'gone', kind: 'single', objective: 0, prompt: 'The runner fixes an email that had a message, and has not left the field. When should the message go?', options: [
      { text: 'As soon as the email is right', correct: true, because: 'Messages are derived at every render, so the fix shows at once.' },
      { text: 'When they leave the field', correct: false, because: 'The message would then say that a right email is wrong.' },
      { text: 'When they press Send again', correct: false, because: 'A message that outlives its mistake is wrong.' },
      { text: 'After a second without typing', correct: false, because: 'There is nothing to wait for: the rules know at once.' },
    ] },
  ],

  challenge: {
    title: 'An entry form that helps', kind: 'fix', objective: 0,
    brief: 'The marathon’s entry form checks only when it is sent. Its messages stand in a red list above the fields, they stay after the runner has fixed them, a runner under 18 can enter the marathon, the focus stays on the button, and when the server refuses a bib name the form says “Something went wrong.”. Make it help.',
    instructions: [
      'Say nothing while a field is typed in for the first time. Check a field when it is left, and every field when the form is sent.',
      'A message goes as soon as its field is right.',
      'A runner under 18 on race day (25 April 2027) cannot enter the marathon: “Runners under 18 on race day can enter the 10 km, not the marathon.”, at the distance.',
      'Each message is text that its field points to with `aria-describedby`, and the field has `aria-invalid="true"`.',
      'On Send, put the focus on the first field to fix, and send nothing. When the server answers with errors, show them at their fields and keep what was typed.',
      'Keep `EntryForm({ submitEntry })`, the labels, the messages of `checkEntry` and the text of the button. The checks give it a server of their own.',
    ],
    hints: [
      'Keep the fields that have been left in state, and a flag for Send. Work the errors out at every render, and show those of the fields that were left.',
      'The age rule needs the date of birth and the distance. Give its message to `distance`, and count the age on race day.',
      'A `Field` with `useId` can give its control an id, `aria-invalid` and `aria-describedby`, and its message the matching id.',
      'Keep a ref for each control. On Send, find the first field with an error, in the order of the form, and call `focus()` on it.',
    ],
    starter: ['challenge/starter/entry-form.tsx', 'challenge/starter/app.tsx'],
    solution: ['challenge/solution/entry-form.tsx'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'The errors are derived at every render. A message shows once its field was left, or after Send, so it appears at the right moment and goes as soon as the field is right.' },
      { type: 'code', sample: 'challenge/solution/entry-form.tsx', marks: [53, 61] },
      { type: 'prose', text: 'Send puts the focus on the first field to fix. The server’s answer goes into the same errors, so it shows at its field.' },
      { type: 'code', sample: 'challenge/solution/entry-form.tsx', marks: [63, 75] },
    ],
  },

  references: [
    { title: 'React: Reacting to input with state', url: 'https://react.dev/learn/reacting-to-input-with-state' },
    { title: 'React: useId', url: 'https://react.dev/reference/react/useId' },
    { title: 'MDN: Client-side form validation', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation' },
    { title: 'W3C: Error identification (WCAG 3.3.1)', url: 'https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html' },
    { title: 'Zod', url: 'https://zod.dev/' },
  ],
}
