import type { Lesson } from '@/content/schema'

export const lesson: Lesson = {
  id: 'provider-composition',
  cast: { frame: ['RootLayout'], square: ['AppProviders'], circle: ['LearnerProvider'], triangle: ['LanguageProvider'], bar: ['NoticeProvider'] },

  recap: {
    idea: 'Write the providers of the app into one component, with each one inside those it reads. A provider that only some pages need stands around those pages.',
    sample: 'recap.tsx',
    use: ['An app has several providers, and some of them read others', 'State has to stay, or start again, when pages change'],
    avoid: ['Only one part reads the value. Hand it over as a prop'],
    remember: [
      'A provider that reads another one stands inside it.',
      'Keep a provider in place, and let it hold null for “nobody yet”.',
      'A provider keeps its state for as long as it stays in its place.',
      'A new key starts a provider, and all that is below it, again.',
      'Without a default, a missing provider is an error that you see.',
    ],
  },

  discover: [
    { type: 'prose', text: 'A driving school has an app to book lessons. Several things are needed on many pages: who the learner is, which language they read, and a place for short notices. Each of them has a provider, and the providers stand around the whole app.' },
    { type: 'evolution', steps: [
      { label: '1. The booking is emptied', note: 'Mila types a meeting place, and then sees the button to sign in. One click later **the field is empty**. `LearnerProvider` puts the context around the page only when there is a learner. For React, the page is now in another place, so it starts again.', sample: 'learner-1.tsx', marks: [19, 19] },
      { label: '2. The notice is in English', note: 'Mila reads German, and the page is in German. The notice says “Your lesson is booked.” `NoticeProvider` asks for the language, but it stands **outside** `LanguageProvider`. It gets the default of the context, and nobody sees an error.', sample: 'providers-1.tsx', marks: [11, 13] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**The list grows.** Each new feature adds a provider, and somebody puts it wherever there is room.',
      '**The order has a meaning that nobody wrote down.** Swap two lines to tidy up, and a text changes its language.',
      '**What is at the top stays.** A booking that was given up last week can still be there.',
    ] },
    { type: 'prose', text: 'Each provider works by itself. What goes wrong is how they stand together. Where should each one be?' },
  ],

  concept: [
    { type: 'prose', text: 'Provider composition is the decision **which provider stands inside which, and around what**. Three questions settle it for each provider: What does it read? Who needs it? When should its state start again?' },
    { type: 'heading', text: 'What does it read?' },
    { type: 'prose', text: 'A component finds a context only **above** itself. So a provider that reads another one stands inside it. The language comes from the learner, and the notices are written in that language:' },
    { type: 'code', sample: 'providers.tsx', marks: [11, 15] },
    { type: 'prose', text: 'Two providers that do not read each other can stand in any order. Say in a comment why the others cannot.' },
    { type: 'heading', text: 'Who needs it?' },
    { type: 'table', head: ['Needed by', 'Where it stands', 'Its state lasts'], rows: [
      ['Every page', '`AppProviders`, in the root layout', 'Until the document loads again'],
      ['The booking pages', 'The layout of the booking', 'Until you leave these pages'],
      ['One page', 'That page', 'Until you leave the page'],
    ] },
    { type: 'prose', text: 'We tried this in a Next.js build, with Cache Components switched off. The meeting place was still there after going from one booking page to the next and back. After a visit to the prices, it was gone, and the learner was still signed in. For a half-finished booking, this is what you want: **the place of a provider decides how long its state lives**.' },
    { type: 'heading', text: 'When should it start again?' },
    { type: 'prose', text: 'React keeps the state of everything below a provider while the provider stays in the same place. So do not add or remove one while the app runs. Let `LearnerProvider` always be there, and let it hold `null` while nobody is signed in.' },
    { type: 'prose', text: 'Sometimes you do want a fresh start. The practice hours of one learner must not be shown to the next. Then give the provider a `key` that changes with the learner. **Everything below it starts again too**, so put the key around as little as possible. Around the booking it would empty the field at the sign-in, like the first version did.' },
    { type: 'heading', text: 'One file, and pages on the server' },
    { type: 'prose', text: '`AppProviders` is a Client Component, because its providers have state. It takes the pages as `children`, so the pages can still be Server Components. `RootLayout` stays on the server as well, and has one line for all providers.' },
    { type: 'prose', text: 'A test can use `AppProviders` too. Then a component is tested in the same order that it has in the app.' },
    { type: 'heading', text: 'Are many providers slow?' },
    { type: 'prose', text: 'Hardly. A change below them does not run them. We put thirty providers around a button and changed it 500 times. In a development build that took 48 ms, and 37 ms without them. What can be slow is a value that changes often and has many readers. That is a question of the value, not of the number of providers.' },
    { type: 'heading', text: 'A helper that joins them' },
    { type: 'prose', text: 'Some apps have a helper, so that `join(LearnerProvider, LanguageProvider)` takes the place of the nested lines. It removes some indentation. In exchange, you can no longer give one provider a prop, and the order is harder to read. **Written out, the nesting shows what stands inside what.** Leave it that way until it truly bothers you.' },
    { type: 'heading', text: 'What it costs' },
    { type: 'list', items: [
      '**A component no longer shows what it needs.** It works in the app, and fails alone in a test.',
      '**Everybody edits one file.** Keep the state of each provider in a file of its own, and only the order here.',
      '**A provider at the top loads on every page**, with all the code it imports.',
    ] },
    { type: 'callout', title: 'Pattern or API?', text: 'Provider composition is an **architecture approach**. `createContext`, `use` and `key` are React APIs. That state is lost when a component changes its place is how React works, with or without a context.' },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Context Provider** builds a single provider, with its hook.',
      '**Efficient Context** is about values that change often.',
      '**Composing State Management** asks whether a value needs a provider at all.',
      '**Routes and App Shell** explains which layouts stay.',
    ] },
  ],

  implementation: [
    {
      stage: 'basic', title: 'Always there', sample: 'learner.tsx',
      notes: [
        { lines: [6, 6], text: 'The type says that there may be no learner, so TypeScript reminds every reader of it.' },
        { lines: [12, 12], text: 'The context is there before and after the sign-in. Only its value changes.' },
        { lines: [16, 16], text: 'The page keeps its place, and with it everything that was typed.' },
      ],
    },
    {
      stage: 'improved', title: 'One order', sample: 'providers.tsx',
      notes: [
        { lines: [8, 8], text: 'The reason for the order. Without it, the next person has to open three files to find out.' },
        { lines: [11, 15], text: 'From the outside to the inside: nothing read, learner read, language read.' },
      ],
    },
    {
      stage: 'recommended', title: 'Around some pages', sample: 'booking-layout.tsx',
      notes: [
        { lines: [5, 7], text: 'Only the booking pages have this provider. The layout stays between them, and so does the booking.' },
        { lines: [6, 6], text: 'It stands inside `AppProviders`, so the booking can show notices.' },
      ],
    },
    {
      stage: 'real-world', title: 'Start again on purpose', sample: 'practice-log.tsx',
      notes: [
        { lines: [9, 13], text: 'The hours are plain state. This provider knows nothing about learners.' },
        { lines: [17, 17], text: 'Another learner is another `key`, so the hours start at zero. No effect has to reset them.' },
        { lines: [20, 24], text: 'The context has no default. A part outside of `PracticeLog` gets an error with a clear text.' },
      ],
    },
  ],

  mistakes: [
    { title: 'A default that hides a missing provider', kind: 'implementation', wrong: 'mistake-default-wrong.tsx', right: 'mistake-default-right.tsx', why: 'With `en` as the default, a part outside the provider gets English, and so does a provider in the wrong order. Nothing fails, and it is found by somebody who reads German. Start with `null` and let the hook complain. A default is right when the app makes sense without the provider.' },
    { title: 'Providers joined while rendering', kind: 'implementation', wrong: 'mistake-join-wrong.tsx', right: 'mistake-join-right.tsx', why: '`join` makes a new component at every render. React sees another type in the same place, and starts everything below it again. Here, opening the menu emptied a field on the page. The rule `react-hooks/static-components` finds this. Write the providers out, or call the helper once, outside the component.' },
    { title: 'The same provider twice', kind: 'assumption', wrong: 'mistake-twice-wrong.tsx', right: 'mistake-twice-right.tsx', why: 'The page wanted to be sure that there is a learner, so it brought its own `LearnerProvider`. That one has its own state. Mila signs in at the top, and the profile still says “Hello” to nobody, because a reader gets the **nearest** provider. Read from the one that is there.' },
  ],

  assessment: [
    { id: 'order', kind: 'predict', objective: 0, prompt: 'A manual lesson costs €48, and an automatic one €55. What does this page show?', sample: 'question-order.tsx', options: [
      { text: 'manual: €55', correct: true, because: '`Lesson` is inside both. `PriceProvider` is outside `Car`, so it reads the default, which is automatic.' },
      { text: 'manual: €48', correct: false, because: 'For that, `PriceProvider` would have to stand inside `Car`.' },
      { text: 'automatic: €55', correct: false, because: '`Lesson` stands inside `Car`, so it does read “manual”.' },
      { text: 'An error, because a provider is missing', correct: false, because: 'The context has a default. That is why nobody notices the wrong order.' },
    ] },
    { id: 'outermost', kind: 'identify', objective: 0, prompt: 'The price list reads the language. The language is a setting of the account. The basket reads the price list. Which provider is the outermost?', options: [
      { text: 'The account', correct: true, because: 'It reads none of the others, and the language needs it.' },
      { text: 'The language', correct: false, because: 'It reads the account, so it has to stand inside it.' },
      { text: 'The basket, because every page shows it', correct: false, because: 'It reads the price list, so it is the innermost. How often it is shown does not matter for the order.' },
      { text: 'Any of them, because a context reaches the whole app', correct: false, because: 'A context reaches only what is below its provider.' },
    ] },
    { id: 'draft', kind: 'scenario', objective: 1, prompt: 'A booking takes three pages. What was entered should stay between them, and be gone when the learner leaves for another part of the app. Where does its provider stand?', options: [
      { text: 'In the layout around the three pages', correct: true, because: 'The layout stays between its pages, and goes away with them.' },
      { text: 'In `AppProviders`, with the others', correct: false, because: 'There it stays while the app is open. The next booking would begin with the old one.' },
      { text: 'In each of the three pages', correct: false, because: 'Those are three providers with three states. The second page would know nothing of the first.' },
      { text: 'In `AppProviders`, with an effect that empties it', correct: false, because: 'It can work, but you have to find every way out of the booking. The layout does it without any code.' },
    ] },
    { id: 'lost', kind: 'spot-bug', objective: 1, prompt: 'When a learner chooses a teacher, everything they typed below this provider is lost. Which line causes it?', sample: 'question-spot.tsx', line: 8, because: 'Without a teacher, the page stands there alone. With one, it stands inside the context. For React that is another place. Always return the context, and let it hold `null`.' },
    { id: 'slow', kind: 'boolean', objective: 2, prompt: 'An app with twelve providers is slow because each change on a page has to run all twelve.', answer: false, because: 'A change below a provider does not run the provider. Look for a value that changes often and has many readers.' },
    { id: 'key', kind: 'single', objective: 1, prompt: 'A provider gets the name of the learner as its `key`. What happens when another learner signs in?', options: [
      { text: 'The provider and everything below it start again', correct: true, because: 'With another key, React sees another component. The state of the old one is gone, and that of its children too.' },
      { text: 'Only the state of the provider starts again', correct: false, because: 'The children stand inside it, so they start again as well. Keep the part below a key small.' },
      { text: 'The provider renders again and keeps its state', correct: false, because: 'That is what a changed prop does. A changed key is a new start.' },
      { text: 'Nothing, because a key is only for lists', correct: false, because: 'A key works on every component. In a list you just need it more often.' },
    ] },
    { id: 'helper', kind: 'scenario', objective: 2, prompt: 'Five providers are nested in `AppProviders`. A colleague wants a helper that takes them as a list, “to get rid of the staircase”. What is the best answer?', options: [
      { text: 'Leave them nested, since the nesting shows the order', correct: true, because: 'Five lines in one file are easy to read, and each provider can still get a prop.' },
      { text: 'Use the helper, since fewer levels are faster', correct: false, because: 'The helper makes the same levels. Only the code looks flatter.' },
      { text: 'Use the helper inside the component, so that it is up to date', correct: false, because: 'It would make a new component at every render, and the pages would lose their state.' },
      { text: 'Put all five values into one context', correct: false, because: 'Then every reader renders again for each of the five values, and five subjects share one file.' },
    ] },
    { id: 'server', kind: 'boolean', objective: 2, prompt: 'If AppProviders is a Client Component around every page, no page can be a Server Component.', answer: false, because: 'It gets the pages as `children`, and does not import them. They are made on the server and handed in.' },
  ],

  references: [
    { title: 'React: Passing Data Deeply with Context', url: 'https://react.dev/learn/passing-data-deeply-with-context' },
    { title: 'React: Preserving and Resetting State', url: 'https://react.dev/learn/preserving-and-resetting-state' },
    { title: 'Next.js: Context providers', url: 'https://nextjs.org/docs/app/getting-started/server-and-client-components#context-providers' },
  ],
}
