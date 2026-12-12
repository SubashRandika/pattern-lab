import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'building-forms',
  cast: { square: ['Signup'], ring: ['status'], circle: ['save'], triangle: ['<input>'], bar: ['<button>'] },

  recap: {
    idea: 'Let the browser do what it can, with a real form, labels and names. You add the rest: one `status`, and an answer for every outcome.',
    sample: 'recap.tsx',
    use: ['People fill in something and send it', 'You want to know what a form needs before it is finished'],
    avoid: ['A single switch or filter that works at once. It needs no form', 'Rules between fields and many error messages. Form Validation goes into that'],
    remember: [
      'One `<form>` with `onSubmit`. Then Enter works too.',
      'A `<label>` for every field. A placeholder is not a label.',
      'Every field needs a `name`, or it is missing from the data.',
      'Empty the form after it has worked, never before.',
    ],
  },

  discover: [
    { type: 'prose', text: 'A small club wants people to sign up on its website. Two fields and a button. You have done this many times.' },
    { type: 'prose', text: 'It is finished in ten minutes. Then real people use it.' },
    { type: 'evolution', steps: [
      { label: '1. Fields and a button', note: 'Somebody types a name and presses Enter. **Nothing happens.** Somebody else is interrupted, comes back, and cannot tell which field is which, because the grey words disappeared as soon as they typed.', sample: 'signup-1.tsx', marks: [9, 11] },
      { label: '2. A real form', note: 'With a form, Enter works. But the server is slow today and the page shows nothing, so people click again. The club now has **three members called Ada**.', sample: 'signup-2.tsx', marks: [8, 8] },
      { label: '3. Some feedback', note: 'Now the fields are emptied at once, so nobody clicks twice. Then the connection breaks. “Something went wrong”, says the page, above **two empty fields**. Ada closes the tab.', sample: 'signup-3.tsx', marks: [8, 12] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**You test the good case.** A quick server, a mouse, no interruptions. Forms live in the other cases.',
      '**The browser knows more about forms than you think.** Without a form, you lose all of it: Enter, filling in addresses, the right keyboard on a phone.',
      '**There is time between sending and the answer.** In it, people click, doubt and leave.',
    ] },
    { type: 'prose', text: 'A form is more than its fields. It has a beginning, a time of waiting, and two possible ends. How do you build one that people **can trust**?' },
  ],

  concept: [
    { type: 'prose', text: 'A good form has two halves. One half belongs to the browser, and you get it for free if you use the right elements. The other half is yours: what happens after sending.' },
    { type: 'heading', text: 'The half of the browser' },
    { type: 'table', head: ['You write', 'You get'], rows: [
      ['`<form onSubmit>` and a `<button>`', 'Enter sends the form, also from a phone'],
      ['`<label>` around the field', 'A name that stays, that screen readers say, and that can be clicked'],
      ['`name` on every field', 'All values at once, in a `FormData`'],
      ['`type="email"`, `type="tel"`', 'The right keyboard on a phone'],
      ['`autoComplete="name"`', 'The browser fills in what it knows'],
      ['`required`, `min`, `max`', 'A check before sending, with a message in the language of the reader'],
    ] },
    { type: 'prose', text: 'One thing you do not want: when a form is sent, the browser loads a new page. So the first line of every `onSubmit` is `event.preventDefault()`.' },
    { type: 'heading', text: 'Where the values live' },
    { type: 'table', head: ['Question', 'In the fields', 'In your state'], rows: [
      ['How you read them', '`new FormData(form)`, when it is sent', 'You have them all the time'],
      ['How much code', 'Little', 'A `value` and an `onChange` for each field'],
      ['Choose it when', 'Nobody needs the values earlier', 'The page reacts while somebody types'],
    ] },
    { type: 'prose', text: 'The lesson on controlled components goes into this. For many forms, the fields can keep their values. You can also mix the two.' },
    { type: 'heading', text: 'Your half: the time after sending' },
    { type: 'code', sample: 'signup.tsx', marks: [14, 26] },
    { type: 'prose', text: 'The form is always in one situation, so one `status` is enough. Everything else follows from it: what the button says, whether a click counts, and which message is shown.' },
    { type: 'table', head: ['Status', 'What people see', 'What a click does'], rows: [
      ['Editing', 'The fields and the button', 'Sends the form'],
      ['Sending', 'The button says that it is working', 'Nothing. It is already on its way'],
      ['Done', 'A clear yes', 'There is nothing left to click, or a fresh form'],
      ['Failed', 'What went wrong, **and everything they typed**', 'Tries again'],
    ] },
    { type: 'callout', title: 'Why not simply disable the button?', text: 'You can. But a disabled button loses the focus, and in some browsers it disappears for people who use a keyboard. If the handler ignores the second click, the button can stay as it is and only change its text.' },
    { type: 'heading', text: 'Functions as actions' },
    { type: 'prose', text: 'Since React 19, a form also takes a function in `action`. React calls it with the data, prevents the page from loading, and empties the fields afterwards. It is the start of a larger family: `useActionState`, `useFormStatus` and Server Functions. Those have lessons of their own.' },
    { type: 'callout', title: 'Pattern or API?', text: 'The form and its events come from the browser, and reach you through **React DOM**. The way of thinking, one status and an answer for each outcome, is a **state technique**. Libraries such as React Hook Form help with large forms, and build on the same ideas.' },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['A form that works with a mouse, a keyboard, a phone and a screen reader', 'Ten minutes, for labels, names and the bad cases'],
      ['One place that says what is going on', 'Full control over the look of the browser’s own messages'],
    ] },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Controlled and Uncontrolled Components** is about who keeps the text of a field.',
      '**Events** explains `onSubmit`, and why some buttons send a form by accident.',
      '**Conditional Rendering** shows how to write one answer for each situation.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'Let the form keep the values', sample: 'newsletter.tsx',
      notes: [
        { lines: [4, 5], text: 'Stop the browser, then ask the form for its values. `get(\'email\')` finds the field by its `name`.' },
        { lines: [7, 7], text: 'A label, a name, a type and `required`. The browser refuses an empty field and a text that is no address.' },
        { lines: [8, 8], text: 'No `onClick`. A button in a form sends it.' },
      ],
    },
    {
      stage: 'improved', title: 'Many fields, one state', sample: 'address.tsx',
      notes: [
        { lines: [9, 10], text: 'One function for every field. `[event.target.name]` is the name of the field that changed, so the names have to match the state.' },
        { lines: [14, 22], text: 'A select works like an input: `value` and `onChange`.' },
        { lines: [23, 23], text: 'This line is the reason for the state. It changes while somebody types.' },
      ],
    },
    {
      stage: 'recommended', title: 'An answer for every outcome', sample: 'signup.tsx',
      notes: [
        { lines: [16, 16], text: 'A second click while it is on its way does nothing.' },
        { lines: [19, 25], text: 'Two ends. After a failure, the form is as it was, with the name in it and a reason next to it.' },
        { lines: [32, 33], text: 'The button says what is going on. `role="alert"` makes a screen reader say the problem as soon as it appears.' },
      ],
    },
    {
      stage: 'typescript', title: 'From texts to a booking', sample: 'typed.ts',
      notes: [
        { lines: [1, 1], text: 'What the rest of the application wants: a number, a yes or no, and one of two words.' },
        { lines: [8, 8], text: 'A form gives you texts, also from a number field. Turn them into what you need in one place.' },
        { lines: [9, 9], text: 'A checkbox that is not ticked is **missing** from the data. `get` returns `null` then.' },
      ],
    },
    {
      stage: 'real-world', title: 'All kinds of fields', sample: 'booking-form.tsx',
      notes: [
        { lines: [5, 5], text: 'The function from before does the reading. The component is about the fields.' },
        { lines: [9, 13], text: 'A `<fieldset>` with a `<legend>` puts a question over the two answers. They share a `name`, so only one can be chosen.' },
        { lines: [7, 12], text: 'Starting values are `defaultValue` and `defaultChecked`, because the fields keep their own values.' },
      ],
    },
  ],

  playground: {
    files: ['signup.tsx'], entry: 'signup.tsx', component: 'Signup',
    tryThis: [
      'Sign up as “Max”. What is still there afterwards?',
      'Click the button several times while it is sending. Then remove the line that begins with `if (status`, log something in `save`, and try again.',
      'Send the empty form. Who says that something is missing?',
      'Add a field for the email. Which lines change, and which do not?',
    ],
  },

  applications: [
    { title: 'Short forms', why: 'A newsletter, a contact form, a login. The fields keep their values, and you read them once.', sample: 'newsletter.tsx' },
    { title: 'Forms that answer while you type', why: 'An order that shows its price, a text with a limit of characters, an address that is checked against a map. The page needs the values all the time, so they are in state.', sample: 'address.tsx' },
    { title: 'Comments and messages', why: 'After sending, the field should be empty and ready for the next one. A function in `action` does that by itself. This one also keeps the text when sending has failed.', sample: 'action.tsx' },
    { title: 'Paying', why: 'Here a second click costs money. The form ignores it, and the server has to be prepared for it as well, because a connection can break after the payment.' },
  ],

  mistakes: [
    { title: 'Sending the same thing twice', kind: 'implementation', wrong: 'mistake-twice-wrong.tsx', right: 'mistake-twice-right.tsx', why: 'Nothing on the page shows that the payment is on its way, so people click again and **pay twice**. Remember that it is being sent, ignore further clicks, and say so on the button.' },
    { title: 'A placeholder in place of a label', kind: 'accessibility', wrong: 'mistake-label-wrong.tsx', right: 'mistake-label-right.tsx', why: 'The word disappears with the first letter, and it is often too pale to read. Many people then have to empty the field to find out what it was for. A label stays, and clicking on it goes to the field. Use a placeholder for an example.' },
    { title: 'A number in state while somebody types', kind: 'assumption', wrong: 'mistake-number-wrong.tsx', right: 'mistake-number-right.tsx', why: 'Delete the 2 to type a 5, and a 0 appears that nobody typed. An empty field is not a number, and `Number(\'\')` is 0. While somebody types, it is a text. Make it a number when you send it.' },
    { title: 'A field without a name', kind: 'implementation', wrong: 'mistake-name-wrong.tsx', right: 'mistake-name-right.tsx', why: 'The phone number never arrives, and there is no error. `FormData` contains only fields with a `name`. An `id` is something else: it connects a label to a field.' },
    { title: 'Losing the text after a failure', kind: 'maintainability', wrong: 'mistake-reset-wrong.tsx', right: 'mistake-reset-right.tsx', why: 'React empties a form when its `action` is finished, and it does not know that `post` has failed. Somebody has to write the whole review again. Keep the text in state, and empty it when it has worked.' },
    { title: 'Building what the browser has', kind: 'overengineering', wrong: 'mistake-own-wrong.tsx', right: 'mistake-own-right.tsx', why: 'Twenty lines for Enter, for an empty field and for a check that accepts “@”. A form, `type="email"` and `required` do it better, and in the language of the reader. Write your own rules when the browser’s are not enough.' },
  ],

  assessment: [
    { id: 'enter', kind: 'single', objective: 0, prompt: 'Somebody presses Enter in a text field, and nothing happens. What is most likely missing?', options: [
      { text: 'A `<form>` around the fields and the button', correct: true, because: 'The browser sends a form on Enter. Without a form, there is nothing to send.' },
      { text: 'An `onKeyDown` on every field', correct: false, because: 'You could build it that way, but the browser already does it for forms.' },
      { text: 'A `name` on the field', correct: false, because: 'Without a name, the value is missing from the data. Enter would still send the form.' },
      { text: '`event.preventDefault()`', correct: false, because: 'That keeps the browser from loading a new page. It does not make Enter work.' },
    ] },
    { id: 'data', kind: 'predict', objective: 1, prompt: 'The user changes nothing and clicks Order. What is logged?', sample: 'question-data.tsx', options: [
      { text: 'The text “3”, and then `null`', correct: true, because: 'A form gives texts, also for numbers. A checkbox that is not ticked is missing.' },
      { text: 'The number 3, and then `false`', correct: false, because: 'That is what you would like to have. You have to make it from the texts yourself.' },
      { text: 'The text “3”, and then “off”', correct: false, because: 'A ticked one says “on”, but there is no “off”. It is simply not there.' },
      { text: '`null`, and then `null`', correct: false, because: '`defaultValue` puts a 3 into the field, and the field has a name.' },
    ] },
    { id: 'name', kind: 'spot-bug', objective: 1, prompt: 'People fill in their phone number, but it never arrives. Which field is missing from the data?', sample: 'mistake-name-wrong.tsx', line: 5, because: 'It has an `id` and no `name`. `FormData` collects fields by their names.' },
    { id: 'placeholder', kind: 'boolean', objective: 0, prompt: 'A placeholder can replace the label, as long as it says clearly what belongs in the field.', answer: false, because: 'It disappears as soon as somebody types, and is often hard to read. The label has to stay.' },
    { id: 'failed', kind: 'scenario', objective: 2, prompt: 'Sending has failed. What should the form do?', options: [
      { text: 'Say what went wrong, keep everything that was typed, and let people try again', correct: true, because: 'The work is in the fields. Whoever has lost it once will not write it a second time.' },
      { text: 'Empty the fields and start again', correct: false, because: 'Then people pay for a mistake that was not theirs.' },
      { text: 'Send it again and again until it works', correct: false, because: 'Some failures stay, such as a name that is taken. And nobody would know what is going on.' },
      { text: 'Write the error to the console', correct: false, because: 'Only you read that. To everyone else, the form looks broken.' },
    ] },
    { id: 'state', kind: 'scenario', objective: 1, prompt: 'A form has eight fields, and nothing on the page depends on them before it is sent. What is the simplest good solution?', options: [
      { text: 'Give every field a `name`, and read them with `FormData` in `onSubmit`', correct: true, because: 'The fields keep their values, and you ask for them once.' },
      { text: 'Eight states with eight handlers', correct: false, because: 'It works, but the component runs at every letter for values that nobody looks at.' },
      { text: 'Eight refs', correct: false, because: 'You would be collecting by hand what the form collects for you.' },
      { text: 'Search the page for the fields when the button is clicked', correct: false, because: 'That breaks as soon as a second form is on the page.' },
    ] },
    { id: 'sending', kind: 'identify', objective: 2, prompt: 'Which of these keeps a form from being sent twice?', options: [
      { text: 'Remember that it is being sent, and return early from `onSubmit`', correct: true, because: 'It covers the button and the Enter key, because both arrive in the same place.' },
      { text: 'Empty the fields right after the click', correct: false, because: 'Then the second click sends an empty form, and after a failure everything is gone.' },
      { text: 'Wait one second before sending', correct: false, because: 'Two clicks would then be sent one second later.' },
      { text: 'Call `event.preventDefault()`', correct: false, because: 'That stops the browser from loading a page. Your own code still runs for each click.' },
    ] },
    { id: 'action', kind: 'boolean', objective: 2, prompt: 'React empties a form after the function in its `action` has finished, also if that function could not save the data.', answer: true, because: 'React knows only that the function has finished. To keep the text after a failure, you have to hold on to it yourself.' },
  ],

  challenge: {
    title: 'A table for Ada', kind: 'fix', objective: 2,
    brief: 'A restaurant takes bookings on its website, and the complaints are piling up. Enter does nothing. Guests arrive twice in the list. When no table is free, nobody is told, and the form is empty. Build a form that people can trust. `save` sends a booking, and throws an error if that fails.',
    instructions: [
      'The fields have the labels “Name” and “Guests”.',
      'The button and the Enter key both send the booking. The name has no spaces around it, and the guests are a number.',
      'While it is on its way, the button says “Sending…”, and further clicks send nothing.',
      'When it has worked, the page says “Your table is booked.” in an element with `role="status"`, and the form is empty again.',
      'When it has failed, a message appears in an element with `role="alert"`. Everything that was typed is still there, and the button tries again.',
    ],
    hints: [
      'Begin with the elements. A `<form>` with `onSubmit` and a `<label>` around each field already solve two of the complaints.',
      'Think of the situations: editing, sending, done and failed. The form is always in exactly one of them, so one state is enough.',
      'Make the handler `async`. Set the status to “sending”, then `await save(…)` inside `try`. What comes after it happens only if it has worked. `catch` is the other case.',
      'Empty the fields after `await save(…)`, and not before. At the top, `if (status === \'sending\') return` takes care of the second click.',
    ],
    starter: ['challenge/starter/booking.tsx', 'challenge/starter/app.tsx'],
    solution: ['challenge/solution/booking.tsx'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'The browser did the first half: a form and two labels. The second half is one `status`, and a handler that can be read like a story: send it, and then either this or that.' },
      { type: 'code', sample: 'challenge/solution/booking.tsx', marks: [11, 23] },
      { type: 'prose', text: 'The order of the lines decides what people keep. The fields are emptied **after** `await`, so a failure never gets there.' },
    ],
  },

  references: [
    { title: 'React DOM: form', url: 'https://react.dev/reference/react-dom/components/form' },
    { title: 'React: Reacting to input with state', url: 'https://react.dev/learn/reacting-to-input-with-state' },
    { title: 'MDN: FormData', url: 'https://developer.mozilla.org/en-US/docs/Web/API/FormData' },
    { title: 'W3C: Labeling controls', url: 'https://www.w3.org/WAI/tutorials/forms/labels/' },
  ],
}
