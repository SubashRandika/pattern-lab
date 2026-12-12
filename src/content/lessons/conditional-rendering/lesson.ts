import type { Lesson } from '@/content/schema'

export const lesson: Lesson = {
  id: 'conditional-rendering',
  cast: { square: ['Inbox'], ring: ['status'], circle: ['MessageList'], triangle: ['NoMessages'], bar: ['Loading'] },

  recap: {
    idea: 'A component can return something different each time. Decide with ordinary JavaScript: `if`, `? :` and `&&`.',
    sample: 'recap.tsx',
    use: ['The page depends on a value: loading, empty, logged in', 'One part is only sometimes there'],
    avoid: ['The part has to keep what the user typed in it. Hide it instead', 'The condition is three levels deep. Use `if`, or a component of its own'],
    remember: [
      '`0 && …` shows a 0. Compare: `count > 0 && …`.',
      'Ask about loading and failure first, and about “empty” after that.',
      'What is left out is gone, with its state and the focus.',
      'Two elements of the same kind in the same place are one element for React. Give them keys.',
    ],
  },

  discover: [
    { type: 'prose', text: 'You are building an `Inbox`. Most of the time it shows messages. But sometimes there are none, sometimes they are still on their way, and sometimes they never arrive.' },
    { type: 'prose', text: 'Each case is easy on its own. Together they go wrong in ways you only see when you are not looking.' },
    { type: 'evolution', steps: [
      { label: '1. How many are new', note: 'With three messages, the page says “3 new”. With none, the line should be gone. Instead there is **a lonely 0** on the page.', sample: 'inbox-zero.tsx', marks: [5, 5] },
      { label: '2. Waiting and failing', note: 'You add loading and failure, one condition inside the other. While the messages are on their way, the list is still empty, so the page says **“No messages”** to someone who has twenty.', sample: 'inbox-nested.tsx', marks: [7, 13] },
      { label: '3. A search field', note: 'An early return makes it readable. But a new search loads new messages, and while it loads, **the search field is gone**. It comes back without the focus, and the next letters go nowhere.', sample: 'inbox-early.tsx', marks: [5, 5] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**You test the normal case.** The other ones last half a second, or happen on a bad connection.',
      '**Cases multiply.** Loading, failed, empty and full, each with and without a search: somebody will forget one.',
      '**The wrong message does harm.** A person who reads “No messages” stops waiting.',
    ] },
    { type: 'prose', text: 'What does React do with the result of a condition? And how do you write several cases so that **exactly one of them** is true?' },
  ],

  concept: [
    { type: 'prose', text: 'React has no special syntax for conditions. A component is a function, so it can return one thing or another. And JSX is a value, so you can choose it like any value.' },
    { type: 'heading', text: 'Three ways to write it' },
    { type: 'table', head: ['You want', 'Write', 'Good for'], rows: [
      ['A completely different result', '`if (…) return …`', 'Loading, failure, nothing to show'],
      ['One thing or another', '`a ? b : c`', 'Two versions of a small part'],
      ['Something or nothing', '`a && b`', 'A part that is only sometimes there'],
    ] },
    { type: 'prose', text: 'When it becomes hard to read, give the part a name. Put it in a variable before the `return`, or in a component of its own with a few early returns. That is nearly always clearer than one condition inside another.' },
    { type: 'heading', text: 'What shows nothing' },
    { type: 'prose', text: '`a && b` gives you `a` when `a` counts as false. React then shows that value, and for most of them it shows nothing. Not for all.' },
    { type: 'table', head: ['Value', 'On the page'], rows: [
      ['`false`, `true`, `null`, `undefined`', 'Nothing'],
      ['An empty text', 'Nothing'],
      ['`0` and `NaN`', 'The text 0 or NaN'],
    ] },
    { type: 'prose', text: 'So put something on the left that is really true or false. `messages.length > 0` is. `messages.length` is a number.' },
    { type: 'heading', text: 'The order of the cases' },
    { type: 'prose', text: 'An empty list can mean three things: not loaded yet, failed, or really empty. Ask for the `status` first. Only when the messages are there does “empty” mean empty.' },
    { type: 'code', sample: 'inbox.tsx', marks: [9, 14] },
    { type: 'heading', text: 'Left out is not hidden' },
    { type: 'prose', text: 'When a condition leaves something out, React takes it off the page. Its state, the typed text and the focus go with it. So keep the parts that people are using **outside** the condition, and put only the changing part inside.' },
    { type: 'callout', title: 'Same place, same element', text: 'The reverse happens too. If both sides of `? :` are an `<input>`, React sees an input in the same place and **keeps it**, with the text in it. If they are meant to be two fields, give each its own `key`.' },
    { type: 'callout', title: 'Pattern or API?', text: 'Neither. These are ordinary JavaScript conditions. Using them to control what is on the page is a **rendering technique**.' },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['Nothing new to learn: it is JavaScript', 'A warning when you forget a case. TypeScript can give you that'],
      ['Parts that are not needed do not run', 'The state of a part that leaves'],
    ] },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**How React Renders** explains what it means to come and go.',
      '**State Basics** is about the values that these conditions ask for.',
      '**Children Composition** shows why a component that gets content cannot stop the page from making it.',
    ] },
  ],

  implementation: [
    {
      stage: 'basic', title: 'One thing or the other', sample: 'greeting.tsx',
      notes: [
        { lines: [2, 2], text: 'An early return handles the special case, and the rest of the component can forget about it.' },
        { lines: [3, 3], text: 'After line 2, TypeScript knows that there is a name.' },
      ],
    },
    {
      stage: 'improved', title: 'Small differences inside', sample: 'message.tsx',
      notes: [
        { lines: [6, 6], text: 'Two versions of the same part. Short enough to read at a glance. The word “unread” is there because bold text alone says nothing to a screen reader.' },
        { lines: [7, 7], text: 'A comparison on the left, so without files nothing is shown, and no 0.' },
      ],
    },
    {
      stage: 'recommended', title: 'One component for the cases', sample: 'inbox.tsx',
      notes: [
        { lines: [3, 3], text: 'One `status` with three values. It cannot be loading and failed at once.' },
        { lines: [10, 13], text: 'One line for each case, in the right order. A new case is a new line.' },
        { lines: [21, 23], text: 'The heading stays in every case, because it is outside.' },
      ],
    },
    {
      stage: 'typescript', title: 'Let TypeScript count the cases', sample: 'inbox-typed.tsx',
      notes: [
        { lines: [1, 4], text: 'Each case carries what belongs to it. There are no messages while loading, so nobody can ask for them by mistake.' },
        { lines: [11, 11], text: 'If someone adds a case to the type and forgets it here, this line becomes an error.' },
      ],
    },
    {
      stage: 'real-world', title: 'Search while it loads', sample: 'inbox-search.tsx',
      notes: [
        { lines: [9, 9], text: 'The field is outside every condition. It stays on the page, with the text and the focus.' },
        { lines: [10, 12], text: 'Only the part below it changes. The three conditions cannot be true together.' },
      ],
    },
  ],

  playground: {
    files: ['inbox.tsx'], entry: 'inbox.tsx', component: 'App',
    tryThis: [
      'Click through all the buttons, and find every case.',
      'In `App`, remove `> 0` from the condition. What appears when there are no messages?',
      'In `Inbox`, move the line with `NoMessages` to the top. What does the page say while it loads?',
      'Add a case: with more than three messages, show “Time to clean up!” above the list.',
    ],
  },

  mistakes: [
    { title: 'Treating 0 as nothing', kind: 'assumption', wrong: 'mistake-truthy-wrong.tsx', right: 'mistake-truthy-right.tsx', why: 'On a cold day it is 0 degrees, and the page says “Not measured”. For JavaScript, 0 and an empty text count as false. Ask exactly what you want to know: is it `null`?' },
    { title: 'Two fields that are one', kind: 'implementation', wrong: 'mistake-place-wrong.tsx', right: 'mistake-place-right.tsx', why: 'Type a birthday and change to a company, and the **birthday is in the tax number**. React finds an input in the same place as before, so it keeps the element and changes only its label. With different keys, it makes a new one.' },
    { title: 'Several switches for one situation', kind: 'maintainability', wrong: 'mistake-flags-wrong.tsx', right: 'mistake-flags-right.tsx', why: 'After a failure the page says “Sending…” **and** “It did not work”. Someone forgot to turn one switch off. With a single value there is only one answer, and nothing to forget.' },
    { title: 'State for something you can see', kind: 'overengineering', wrong: 'mistake-effect-wrong.tsx', right: 'mistake-effect-right.tsx', why: 'Whether the list is empty follows from the list. The effect runs after the first commit, so the page first says “0 files”, and then corrects itself. Ask the question while rendering.' },
    { title: 'Invisible, but still there', kind: 'accessibility', wrong: 'mistake-invisible-wrong.tsx', right: 'mistake-invisible-right.tsx', why: 'The menu cannot be seen, and Tab still goes to the link in it. Keyboard users lose sight of where they are, and screen readers read the menu aloud. Leave it out. If it has to stay for its state, use `hidden`.' },
  ],

  assessment: [
    { id: 'zero', kind: 'predict', objective: 0, prompt: 'The basket is empty. What does the page say?', sample: 'question-basket.tsx', options: [
      { text: 'Basket: 0', correct: true, because: 'The first condition gives the number 0, and React shows numbers. The second gives `false`, which shows nothing.' },
      { text: 'Basket:', correct: false, because: 'That would be right for `false`, but the first condition gives a number.' },
      { text: 'Basket: 0false', correct: false, because: 'React shows 0, but never `false`.' },
      { text: 'Basket: full!', correct: false, because: 'Both conditions are about the length, which is 0.' },
    ] },
    { id: 'nothing', kind: 'identify', objective: 0, prompt: '`count` is 0. Which of these shows nothing at all?', options: [
      { text: '`{count > 0 && <Badge />}`', correct: true, because: 'The comparison gives `false`, and React shows nothing for it.' },
      { text: '`{count && <Badge />}`', correct: false, because: 'This gives 0, and React shows the 0.' },
      { text: '`{count ? <Badge /> : count}`', correct: false, because: 'The second part is the count itself, so there is a 0 on the page.' },
      { text: '`{count ?? <Badge />}`', correct: false, because: '`??` asks for `null` and `undefined` only. 0 is neither, so it is shown.' },
    ] },
    { id: 'order', kind: 'spot-bug', objective: 1, prompt: 'While the orders are loading, customers read that they have none. Which line asks its question too early?', sample: 'question-order.tsx', line: 2, because: 'Before the orders arrive, the list is always empty. Ask whether it is still loading first.' },
    { id: 'gone', kind: 'boolean', objective: 2, prompt: 'A form is shown with `{open && <Form />}`. The user types something, closes it, and opens it again. The text is still there.', answer: false, because: 'While `open` is false, the form is not on the page, and React forgets its state. Hide it if the text should stay.' },
    { id: 'cases', kind: 'scenario', objective: 1, prompt: 'A page can be loading, failed, empty or full. You want exactly one of them on the screen. What do you keep in state?', options: [
      { text: 'One status with a value for each situation, and the items', correct: true, because: 'A status has one value at a time. “Empty” follows from the items.' },
      { text: 'A switch for each: `isLoading`, `isFailed`, `isEmpty`, `isFull`', correct: false, because: 'Four switches have sixteen combinations, and only four of them make sense.' },
      { text: 'Only the items', correct: false, because: 'An empty list looks the same when it is loading, when it has failed, and when there is nothing.' },
      { text: 'The text to show', correct: false, because: 'Then you keep the result, and not the reason. Nothing else can ask whether it failed.' },
    ] },
    { id: 'focus', kind: 'scenario', objective: 2, prompt: 'Every search shows “Loading…” in place of the page, and the search field loses the focus. What do you change?', options: [
      { text: 'Keep the field outside the condition, and replace only the results', correct: true, because: 'The field then stays on the page the whole time, so the focus stays too.' },
      { text: 'Give the field the focus again when the results arrive', correct: false, because: 'Letters typed while it loads would still be lost, and it would pull people back who have moved on.' },
      { text: 'Remove “Loading…”', correct: false, because: 'Then nobody knows whether the results are old or new.' },
      { text: 'Give the field a key', correct: false, because: 'The field is taken off the page. A key does not change that.' },
    ] },
    { id: 'if', kind: 'single', objective: 1, prompt: 'A part of a page has five cases, and the condition has become hard to read. What is the clearest way to write it?', options: [
      { text: 'A component of its own, with one early return for each case', correct: true, because: 'Each case has its own line, and the order is easy to see.' },
      { text: 'Five conditions with `? :`, one inside the other', correct: false, because: 'The reader has to keep all of them in mind at once.' },
      { text: 'Five parts on the page, and CSS that hides four', correct: false, because: 'All five run, and they may still be read aloud.' },
      { text: 'An effect that stores the right part in state', correct: false, because: 'What to show follows from the values. Nothing has to be stored.' },
    ] },
  ],

  references: [
    { title: 'React: Conditional rendering', url: 'https://react.dev/learn/conditional-rendering' },
    { title: 'React: Preserving and resetting state', url: 'https://react.dev/learn/preserving-and-resetting-state' },
  ],
}
