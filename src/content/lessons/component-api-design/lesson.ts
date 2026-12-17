import type { Lesson } from '@/content/schema'

export const lesson: Lesson = {
  id: 'component-api-design',
  cast: { frame: ['TripPage'], square: ['MoneyField'], circle: ['value'], triangle: ['onValueChange'], bar: ['rest'] },

  recap: {
    idea: 'The API of a component is everything that a page can see and depend on. Write the page first, promise as little as you can, and pass on what belongs to the element.',
    sample: 'recap.tsx',
    use: ['Other teams, or many pages, use the component', 'You are about to add, rename or remove a prop'],
    avoid: ['One page uses it, and you own that page. Change both when you need to', 'You are guessing what pages may want one day. Wait until one asks'],
    remember: [
      'Use names that people know: `value`, `disabled`, `onValueChange`.',
      'Hand out values, not the browser’s events.',
      'Send `rest` and `ref` to the element that people mean.',
      'Opening a component later is easy. Closing it breaks pages.',
    ],
  },

  discover: [
    { type: 'prose', text: 'You work on an app for travel expenses. Amounts are everywhere, so you write a `MoneyField`. It works, and three teams start to use it. None of them reads its code, and none of them asks you anything. They use what they see.' },
    { type: 'evolution', steps: [
      { label: '1. Names to look up', note: 'A colleague writes `value` and `required`, as on every other field, and gets errors. The names are `val`, `setVal`, `txt` and `isReq`. **Everyone has to open the file before they can use it.**', sample: 'page-1.tsx', marks: [6, 6] },
      { label: '2. A field that cannot be reached', note: 'This page wants to move the keyboard to the field with the mistake. `MoneyField` does not take a `ref`, so the page searches for `.money > label > input`. Now **your markup is part of their code**, and you do not know it.', sample: 'page-2.tsx', marks: [6, 7] },
      { label: '3. Only the inside has changed', note: 'Version 2 writes 1,200 instead of 1200. Its props are the same, and TypeScript is happy. But the page reads the text out of your event. **A hotel for 12,000 is no longer saved as a number.** It becomes `NaN`. You never promised that the text was a number. They used it anyway.', sample: 'page-3.tsx', marks: [8, 9] },
    ] },
    { type: 'heading', text: 'Look inside' },
    { type: 'prose', text: 'This is the first `MoneyField`. It is short, and nothing in it is wrong. But every name in line 3 is a word that only its author knows, and `setVal` hands out the browser’s event with everything in it.' },
    { type: 'code', sample: 'money-1.tsx', marks: [3, 5] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**Whatever can be seen will be used.** Not only the props: also the elements, the event and the order in which things happen.',
      '**You do not see the pages.** With one page, a mistake is quickly repaired. With many, it needs a release and a message to every team.',
      '**Adding is easy, and removing is not.** Each prop stays for years, because you cannot know who needs it.',
    ] },
    { type: 'prose', text: 'None of these are mistakes in how `MoneyField` works. They are mistakes in what it shows.' },
  ],

  concept: [
    { type: 'prose', text: 'The **API** of a component is everything that a page can use or depend on: its props and their names, what it calls and when, which element a `ref` gives, and how it behaves. The rest is the inside, and you can change that whenever you like. Good design makes the first part small and clear, and the second part large.' },
    { type: 'heading', text: 'Write the page first' },
    { type: 'prose', text: 'Before the component exists, write two or three pages that use it, as you would like them to look. Show them to someone who has never heard of it. What they have to ask about is what you should change.' },
    { type: 'code', sample: 'wish.tsx', marks: [10, 11] },
    { type: 'heading', text: 'What you promise' },
    { type: 'table', head: ['Promise', 'Keep to yourself'], rows: [
      ['The amount, as a number or `null`', 'The text in the field, and the browser’s event'],
      ['`ref` gives the `<input>`', 'The elements around it, and their classes'],
      ['The field is marked when there is an `error`', 'How: colour, icon and place'],
      ['`onValueChange` is called when the user changes the amount', 'How often the component runs'],
    ] },
    { type: 'prose', text: 'Write the promises down where people look: in the types. A comment on a prop appears in the editor, at the moment when someone needs it.' },
    { type: 'heading', text: 'Names that need no explanation' },
    { type: 'table', head: ['Name', 'Why'], rows: [
      ['`value`, `defaultValue`, `disabled`, `required`', 'HTML and React use them, so people know what they do'],
      ['`onValueChange`, `onOpenChange`', '`on`, and then what has happened. It receives the new value'],
      ['`currency`, and not `cur`', 'It is read much more often than it is written'],
      ['`round`, and not `disableRounding`', 'Say what is, and not what is not. `disableRounding={false}` takes a moment to read'],
      ['The same word in every component', 'If one says `error`, no other should say `isInvalid`'],
    ] },
    { type: 'heading', text: 'Pass on what is not yours' },
    { type: 'prose', text: 'An `<input>` has many props that `MoneyField` does not care about: `name`, `placeholder`, `onFocus`, `data-testid`. Do not list them. Take the props of the element as your type, remove what you look after yourself, and send the others on as `rest`. This is called **delegation**. Send them to the element that people mean. For a field, that is the `<input>`, and not the box around it.' },
    { type: 'heading', text: 'How much may the page decide?' },
    { type: 'prose', text: 'These patterns open a component, each a little further than the one before. Each step gives the page more freedom, and takes away a guarantee. Start at the top, and go down only when a real page needs it.' },
    { type: 'table', head: ['You offer', 'The page decides', 'See'], rows: [
      ['A value, such as `size="large"`', 'Which of your choices', '**Composition over Configuration**'],
      ['`children`, or a named place', 'What is inside', '**Slot Pattern**'],
      ['Parts', 'Their order, and what stands between them', '**Compound Components**'],
      ['An `as` prop', 'Which element it is', '**Polymorphic Components**'],
      ['Behaviour without looks', 'Everything that can be seen', '**Headless Components**'],
      ['A function that checks each change', 'What may happen', '**State Reducer**'],
    ] },
    { type: 'callout', title: 'Is this a pattern?', text: 'No. It is **architecture**: a way to decide what a component shows and what it hides. The patterns in the table are the tools. This lesson is about which one to take, and when to take none.' },
    { type: 'heading', text: 'Changing it later' },
    { type: 'table', head: ['Change', 'For the pages'], rows: [
      ['A new prop that can be left out', 'Safe'],
      ['Anything inside that no page can see', 'Safe'],
      ['A new prop that is required, or a new name', 'An error from TypeScript. Annoying, but easy to find'],
      ['A new default, or another meaning of the same prop', '**No error, and another result.** This is the worst kind'],
      ['Other elements or classes', 'No error. It breaks pages and tests that look for them'],
    ] },
    { type: 'prose', text: 'When a change has to break something, let the old and the new way work side by side for a while. Mark the old one with `@deprecated`, say until when it will work, and remove it with the next large version.' },
    { type: 'heading', text: 'When is this worth it?' },
    { type: 'table', head: ['Take your time', 'Just write it'], rows: [
      ['Other teams use it, or it is published as a package', 'One page uses it, in the same folder'],
      ['You cannot change all pages yourself', 'You can find and change every use yourself'],
      ['It will be copied: a first example of many', 'It is a first try, and may be gone next week'],
    ] },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['Freedom to change the inside', 'Quick favours: “just add a prop for us”'],
      ['Pages that read like a description', 'Some time before the first line of code'],
      ['Fewer questions, and fewer surprises', 'Short names'],
    ] },
  ],

  implementation: [
    {
      stage: 'improved', title: 'The page, before the component', sample: 'wish.tsx',
      notes: [
        { lines: [10, 10], text: 'What a page wants to say: a label, an amount, what to do with a new one, and what is wrong. `setHotel` fits as it is, because the field hands out a value and not an event.' },
        { lines: [11, 11], text: '`name` and `required` belong to every field, so nobody should have to ask whether they work here.' },
        { lines: [12, 12], text: 'The page has the `<input>`, through `ref`. It needs to know nothing about the markup.' },
      ],
    },
    {
      stage: 'recommended', title: 'The component that fits it', sample: 'money-field.tsx',
      notes: [
        { lines: [4, 4], text: 'All props of an `<input>`, without those that would disturb this one. A page that tries to set a `type` gets an error. It is not ignored in silence.' },
        { lines: [7, 10], text: 'Three props are required. A field without a label cannot be written.' },
        { lines: [14, 14], text: 'A sentence, and not `true`. Whoever marks the field also has to say why.' },
        { lines: [30, 30], text: '`rest` goes to the `<input>`, with `ref`, `name` and the others. What the component needs for itself comes after it.' },
        { lines: [32, 32], text: 'The text “12,000” stays inside, and 12000 goes out. How the field writes numbers can change again tomorrow.' },
        { lines: [33, 33], text: 'This component needs `onBlur` too, so it calls the one of the page as well.' },
      ],
    },
    {
      stage: 'real-world', title: 'Rename a prop without breaking a page', sample: 'rename.tsx',
      notes: [
        { lines: [5, 6], text: 'Many editors draw a line through a `@deprecated` prop, and show this text. It says what to use, and how long the old name will work.' },
        { lines: [10, 10], text: 'Both names work. When a page gives both, the new one wins.' },
        { lines: [11, 11], text: 'Only this thin layer knows the old name. In version 4 it goes away, and `MoneyField` itself does not change.' },
      ],
    },
  ],

  mistakes: [
    { title: 'Passing the rest to the wrong element', kind: 'implementation', wrong: 'mistake-rest-wrong.tsx', right: 'mistake-rest-right.tsx', why: 'The types accept `name` and `required`, and both end up on a `<div>`, where they mean nothing. The form is sent without the field. `rest` should go to the element that people think of when they read the name of the component. Say in a comment what goes elsewhere.' },
    { title: 'A new default is a small change', kind: 'assumption', wrong: 'mistake-default-wrong.tsx', right: 'mistake-default-right.tsx', why: 'The hotel cost 240 euros, and the page now says $240.00. Nobody changed that page, and no tool complains. A default is part of what you promised to everyone who left the prop out. Keep it, and let new pages say what they need.' },
    { title: 'Props that say no', kind: 'maintainability', wrong: 'mistake-no-wrong.tsx', right: 'mistake-no-right.tsx', why: '`noCurrency={false}` means that there is a currency. With two of these, a reader has to stop and think. Name what is there, and choose the default so that most pages can leave the prop out.' },
    { title: 'An error that is only a colour', kind: 'accessibility', wrong: 'mistake-error-wrong.tsx', right: 'mistake-error-right.tsx', why: '`hasError` can do no more than paint the field red. A screen reader says nothing, and nobody learns what to change. The shape of the prop made this mistake for every page. When `error` takes a sentence, each page has to write one, and the component connects it to the field.' },
    { title: 'A prop for every wish that may come', kind: 'overengineering', wrong: 'mistake-early-wrong.tsx', right: 'mistake-early-right.tsx', why: 'Six props were added just in case, and the two pages need one of them, for a `name`. Each is a promise, and each makes a change inside harder. Pass on `rest`, and add a prop when a page has asked for it.' },
  ],

  assessment: [
    { id: 'first', kind: 'single', objective: 0, prompt: 'You are going to write a date field for five teams. What should come first?', options: [
      { text: 'The code of a few pages that use it', correct: true, because: 'It shows which names and props are needed, before anything depends on them.' },
      { text: 'A list of everything that a date field could do', correct: false, because: 'Most of it will never be needed, and each item would become a promise.' },
      { text: 'The markup and the styles', correct: false, because: 'They are the inside. They can change later without anyone noticing.' },
      { text: 'A prop for each team’s special wish', correct: false, because: 'Special wishes often have one thing in common. Look at the pages first, and you can see what it is.' },
    ] },
    { id: 'names', kind: 'identify', objective: 0, prompt: 'Which of these can a new colleague use without opening the file?', options: [
      { text: '`<Rating value={4} onValueChange={setStars} disabled />`', correct: true, because: 'These names mean the same in HTML, in React and in many libraries.' },
      { text: '`<Rating stars={4} update={setStars} locked />`', correct: false, because: 'Each name makes sense once you know it. Nobody would guess all three.' },
      { text: '`<Rating val={4} cb={setStars} dis />`', correct: false, because: 'Short to write, and hard to read.' },
      { text: '`<Rating value={4} onValueChange={setStars} notEnabled />`', correct: false, because: '`disabled` is the word that people know. `notEnabled={false}` has to be worked out.' },
    ] },
    { id: 'dinner', kind: 'predict', objective: 0, prompt: 'What does `Dinner` show?', sample: 'question-no.tsx', options: [
      { text: '“Total 80, plus a tip”', correct: true, because: '`hideTax` is left out, and its default hides the tax. `noTip={false}` means that there is a tip. With `tax` and `tip`, nobody would have to work this out.' },
      { text: '“Total 80”', correct: false, because: '`noTip={false}` says no twice, so the tip is there.' },
      { text: '“Total 80, with tax, plus a tip”', correct: false, because: 'The default of `hideTax` is `true`, so the tax is hidden.' },
      { text: '“Total 80, with tax”', correct: false, because: 'It is the other way round, for both.' },
    ] },
    { id: 'switch', kind: 'spot-bug', objective: 1, prompt: '`Receipts` is `disabled`, but it can still be switched. Which line is the reason?', sample: 'question-rest.tsx', line: 7, because: '`rest` goes to the `<label>`, and a label cannot be disabled. The `<input>` is the element that people mean, so it should get the rest.' },
    { id: 'event', kind: 'single', objective: 1, prompt: 'Why should `MoneyField` call `onValueChange(12000)`, instead of passing on the browser’s event?', options: [
      { text: 'Then no page depends on the text and the element inside, and both can change', correct: true, because: 'The event shows the inside to everyone. A value shows only what was promised.' },
      { text: 'Because React does not allow a component to pass on an event', correct: false, because: 'It is allowed, and often seen. It only promises more than you may want.' },
      { text: 'Because a number is faster than an event', correct: false, because: 'Speed has nothing to do with it.' },
      { text: 'Because TypeScript cannot describe an event', correct: false, because: 'It can: `ChangeEvent<HTMLInputElement>`. And that type names the element inside.' },
    ] },
    { id: 'worst', kind: 'single', objective: 2, prompt: 'Which change is the most dangerous for pages that you cannot see?', options: [
      { text: 'Another default for a prop that most pages leave out', correct: true, because: 'Nothing reports it. The pages simply show something else.' },
      { text: 'A prop with a new name', correct: false, because: 'TypeScript finds every page that uses the old one. Annoying, but not silent.' },
      { text: 'A new prop that can be left out', correct: false, because: 'Pages that do not know it go on as before.' },
      { text: 'Another way to work out the same result inside', correct: false, because: 'No page can see it. This is what the small API was for.' },
    ] },
    { id: 'icon', kind: 'scenario', objective: 2, prompt: 'One page wants a small link behind the label of `MoneyField`: “What can I claim?” How far do you open the component?', options: [
      { text: 'One named place next to the label, which a page can fill', correct: true, because: 'It is the smallest step that does it, and it also serves the next page that wants something there.' },
      { text: 'A prop `claimLink` for the address', correct: false, because: 'It fits one page. The next one wants a button, and needs another prop.' },
      { text: 'Split it into parts that each page arranges', correct: false, because: 'This gives up the fixed layout for one link. All other pages would have more to write.' },
      { text: 'Give away only the behaviour, and let the page draw the field', correct: false, because: 'The page wants to add something, and not to draw everything again.' },
    ] },
    { id: 'old', kind: 'boolean', objective: 2, prompt: '30 apps use your library. To rename a prop, it is best to accept both names for a while, and to mark the old one as `@deprecated`.', answer: true, because: 'Nothing breaks on the day of the release. Each team sees the mark in its editor, and changes its pages when it has time.' },
  ],

  references: [
    { title: 'React: Passing props to a component', url: 'https://react.dev/learn/passing-props-to-a-component' },
    { title: 'React DOM: Common props', url: 'https://react.dev/reference/react-dom/components/common' },
    { title: 'TypeScript: JSDoc reference', url: 'https://www.typescriptlang.org/docs/handbook/jsdoc-supported-types.html' },
    { title: 'Semantic Versioning', url: 'https://semver.org/' },
  ],
}
