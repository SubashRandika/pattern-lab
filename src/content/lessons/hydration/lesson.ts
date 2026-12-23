import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'hydration',
  cast: { frame: ['TonightPage'], square: ['Countdown'], circle: ['BookingForm'], triangle: ['SkyMap'], bar: ['Suspense'], ring: ['HTML'] },

  recap: {
    idea: 'React takes over the `HTML` of the server and expects its own first render to say the same. Show the same first, and what only the browser knows right after.',
    sample: 'recap.tsx',
    use: ['A page made on the server shows the time, the time zone or something saved in the browser', 'React reports that the HTML did not match'],
    avoid: ['The server knows the value. Then pass it as a prop', 'The page is made in the browser only. There is nothing to hydrate'],
    remember: [
      'When text differs, React makes the page again, up to the nearest `Suspense`. Typed text is lost.',
      '`typeof window` in a render is a difference too.',
      '`suppressHydrationWarning` keeps the old text. It repairs nothing.',
    ],
  },

  discover: [
    { type: 'prose', text: 'An observatory on an island opens at night. Its page says “Opens in 3 hours”, and has a form to book seats. The page is made on the server, so that it can be read at once. But it was made six hours ago, and the server has kept it since.' },
    { type: 'evolution', steps: [
      { label: '1. Count the hours', note: 'The server wrote “Opens in 9 hours”. The browser runs the same component and gets 3. React sees that the two do not agree, throws the page away and makes a new one. **What the visitor had typed into the form is gone.**', sample: 'countdown-1.tsx', marks: [4, 5] },
      { label: '2. Ask where we are', note: 'So the server says “Opens tonight”, and only the browser counts. It looks like the answer, but the first render in the browser says “Opens in 3 hours” where the server said something else. **It is the same error.**', sample: 'countdown-2.tsx', marks: [4, 4] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**Your own computer hides it.** There, the server and the browser have the same clock, language and time zone.',
      '**One word costs the whole page.** The part that differs is small. What React makes again is not.',
      '**It hits those who are quick.** The slower the connection, the more a visitor has typed before React arrives.',
    ] },
    { type: 'prose', text: 'How can the browser show what only it knows, without disagreeing with the server?' },
  ],

  concept: [
    { type: 'prose', text: 'The server sends `HTML`. It can be read, but it is only a picture of the page: no button has a handler, and no component has state. **Hydration** is the step in which React runs the components in the browser, finds the element for each in the `HTML`, and connects the two. The elements stay the same ones.' },
    { type: 'code', sample: 'hydrate.tsx', marks: [6, 8] },
    { type: 'heading', text: 'What React expects' },
    { type: 'prose', text: 'React trusts that the first render in the browser describes the page that the server sent. This is what happens when it does not:' },
    { type: 'table', head: ['What differs', 'What React does'], rows: [
      ['Text, or an element', 'Makes the page again in the browser, and reports an error'],
      ['A class or another attribute', 'Leaves the one from the server, and says so in development only'],
    ] },
    { type: 'prose', text: 'React goes up to the nearest `Suspense` and makes everything in it again. Without one, that is the whole page: new elements, empty fields, and a theme that a script had set is back to its default. Inside `Suspense`, the rest of the page is left alone.' },
    { type: 'heading', text: 'Where differences come from' },
    { type: 'list', items: [
      '**Time:** `Date.now()` and `new Date()` while rendering.',
      '**The visitor’s settings:** a date or a number written without a fixed language and time zone.',
      '**The browser itself:** `window`, `localStorage`, the width of the screen.',
      '**Chance:** `Math.random()`. For an id, `useId` gives the same on both sides.',
      '**HTML that is not allowed,** such as a list inside a `<p>`. The browser moves it, and React finds it in another place.',
    ] },
    { type: 'heading', text: 'The same first, your own afterwards' },
    { type: 'prose', text: 'First ask whether the server can decide. The opening hour in the time zone of the island is the same for everyone, so write it with that time zone, and nothing differs. For what only the browser knows, there are two ways:' },
    { type: 'list', items: [
      '**A value that changes,** as in `Countdown`: read it with `useSyncExternalStore`. Its third function gives the value for the server and for the first render. Right after, React shows the real one.',
      '**A part that only the browser can make:** call `use(browser())` in it, and put it in `Suspense`. The server stops there and sends the fallback. The browser makes the part, and React reports no error.',
    ] },
    { type: 'prose', text: 'In both cases, the visitor sees the text of the server for a moment. Choose one that is true, such as “Opens tonight”, and about as long as the real one, so that nothing jumps.' },
    { type: 'heading', text: 'Piece by piece' },
    { type: 'prose', text: 'A page does not have to be hydrated in one go. Each `Suspense` makes a piece of its own. React does the page around them first, and then one piece after another. If the visitor clicks in a piece that is waiting, React does that one next, and the click still counts. This is called **selective hydration.**' },
    { type: 'callout', title: 'Before the code has arrived', text: 'React can only save a click once it is running and has the code of that part. An earlier click on a button does nothing, and has to be made again. Text typed that early stays in its field, but the state does not know about it. A form with a Server Function works from the start.' },
    { type: 'heading', text: 'When a difference is wanted' },
    { type: 'prose', text: '`suppressHydrationWarning` tells React to accept what is on the page, for one element and its own text. It is right when something else has changed the `HTML` on purpose, such as a script that sets the theme before the page is painted. React then leaves it as it is.' },
    { type: 'heading', text: 'What it costs' },
    { type: 'list', items: [
      '**Every Client Component runs twice:** on the server, and in the browser. Parts that stay on the server need no hydration.',
      '**A second look.** What only the browser knows appears a little later than the rest.',
      '**You have to look for it.** Try a page with another time zone and language in the browser, and read the console.',
    ] },
    { type: 'callout', title: 'React or Next.js?', text: '`hydrateRoot`, `browser` and `suppressHydrationWarning` are from React DOM, and `Suspense`, `use` and `useSyncExternalStore` from React. `browser` is new in React 19.3. Next.js calls `hydrateRoot` for you. “Partial hydration” is a name that other frameworks use for leaving parts without JavaScript. In React, Server Components do that.' },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Rendering Strategies** decides when the `HTML` is made, and so how old it is.',
      '**External Stores** explains `useSyncExternalStore`.',
      '**Persisting State** reads something saved in the browser without a difference.',
      '**Server and Client Components** keeps parts out of the browser, so they need no hydration.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'A value that changes', sample: 'countdown.tsx',
      notes: [
        { lines: [10, 11], text: 'The browser has a clock, given in whole minutes so that it stays the same while React renders. The server says “I do not know”.' },
        { lines: [14, 15], text: 'On the server and in the first render, `Countdown` shows the same words.' },
        { lines: [17, 18], text: 'Right after, and then every minute, it counts with the time of the visitor.' },
      ],
    },
    {
      stage: 'improved', title: 'A part for the browser only', sample: 'your-time.tsx',
      notes: [
        { lines: [7, 7], text: 'On the server, React stops here. Nothing below this line runs there.' },
        { lines: [8, 8], text: 'So the language and the time zone of the visitor cannot disagree with anything.' },
        { lines: [14, 14], text: 'The server sends the fallback. It is useful by itself, and not only “Loading…”.' },
      ],
    },
    {
      stage: 'recommended', title: 'A page in pieces', sample: 'tonight-page.tsx',
      notes: [
        { lines: [9, 10], text: 'These are hydrated together, before the rest.' },
        { lines: [11, 16], text: '`SkyMap` and `BookingForm` are pieces of their own. A mistake in one stays in that one, and a click brings its piece to the front.' },
      ],
    },
    {
      stage: 'real-world', title: 'A difference on purpose', sample: 'theme-layout.tsx',
      notes: [
        { lines: [4, 7], text: 'The browser runs this while it reads the page, before anything is painted. So nobody sees the wrong theme first.' },
        { lines: [11, 11], text: 'React finds another `data-theme` than it expects, and this tells it to accept that. It covers `<html>` only, and not what is inside.' },
      ],
    },
  ],

  mistakes: [
    { title: 'Silencing the message', kind: 'assumption', wrong: 'mistake-silence-wrong.tsx', right: 'mistake-silence-right.tsx', why: 'The error is gone, and so is the right answer. React accepts the text from the server and leaves it. **The page says “Opens in 9 hours”, three hours before the doors open.** Let both sides say “Opens tonight” first, and count afterwards.' },
    { title: 'A time without a time zone', kind: 'assumption', wrong: 'mistake-zone-wrong.tsx', right: 'mistake-zone-right.tsx', why: 'The server writes the time in its own language and time zone, and the browser in the visitor’s. On your computer they are the same, so you never see it. **For a visitor in Tokyo, the page is made again, and shows an hour that is not the island’s.** The doors open at one hour, wherever you look from. Name the zone and the language.' },
    { title: 'Leaving a whole part to the browser', kind: 'overengineering', wrong: 'mistake-off-wrong.tsx', right: 'mistake-off-right.tsx', why: 'Only the time depends on the visitor, but the server now sends “Loading…” instead of the talk. Without JavaScript, and until it arrives, nobody can read what the talk is about. Draw the line around the one line that differs.' },
    { title: 'A list inside a paragraph', kind: 'implementation', wrong: 'mistake-nesting-wrong.tsx', right: 'mistake-nesting-right.tsx', why: 'HTML does not allow a list in a `<p>`. The browser closes the paragraph before the list, so the page it builds is not the one that React describes. **React makes the whole page again, although no value differs.** In development, React names the two elements in the console.' },
  ],

  assessment: [
    { id: 'suppress', kind: 'predict', objective: 1, prompt: 'The server made this at noon, for an opening at 21:00. A visitor opens the page at 18:00. What does it say once React has taken over?', sample: 'mistake-silence-wrong.tsx', options: [
      { text: '“Opens in 9 hours”', correct: true, because: 'React keeps the text of the server, and says nothing about it.' },
      { text: '“Opens in 3 hours”, without an error', correct: false, because: 'The attribute does not correct the text. It accepts it.' },
      { text: '“Opens in 3 hours”, with an error in the console', correct: false, because: 'That is what happens without the attribute.' },
      { text: 'Nothing, because the text is taken away', correct: false, because: 'The text that is there stays there.' },
    ] },
    { id: 'class', kind: 'boolean', objective: 0, prompt: 'The server sends `class="day"`, and the first render in the browser says `night`. React corrects the class.', answer: false, because: 'React leaves attributes as the server sent them. The text would be corrected, by making the page again. The class stays wrong.' },
    { id: 'line', kind: 'spot-bug', objective: 1, prompt: 'On a wide screen, React makes the page again. Which line brings in something that the server cannot know?', sample: 'question-line.tsx', line: 5, because: 'The server has no window, so it counts with 0. Let CSS decide what a wide screen shows, or read the width after the first render.' },
    { id: 'window', kind: 'single', objective: 0, prompt: 'Why does `if (typeof window === \'undefined\')` in a component not prevent a hydration error?', options: [
      { text: 'The first render in the browser takes the other branch, and differs from the server', correct: true, because: 'React compares exactly that render. Both sides have to say the same in it.' },
      { text: 'The server has a `window` too, so both take the same branch', correct: false, because: 'It has none. That is why the branches differ.' },
      { text: 'React does not allow `typeof` in a component', correct: false, because: 'It does. The trouble is the different result.' },
      { text: 'It does prevent it, if the effect runs early enough', correct: false, because: 'There is no effect here. The difference is in the render.' },
    ] },
    { id: 'limit', kind: 'scenario', objective: 2, prompt: 'A comment box is on the same page as a list of dates from another team. Their dates sometimes differ, and visitors lose what they typed. You cannot change the list today. What helps?', options: [
      { text: 'Put the list inside a `Suspense` of its own', correct: true, because: 'React then makes only the list again. The box keeps its element and its text. The list still has to be repaired.' },
      { text: 'Put `suppressHydrationWarning` on the page’s `<main>`', correct: false, because: 'It covers one element and its own text, and not the dates deep inside.' },
      { text: 'Load the comment box later', correct: false, because: 'Visitors would wait longer for it, and the page would still be made again.' },
      { text: 'Make the text in the box part of the state', correct: false, because: 'The state is new as well when the page is made again.' },
    ] },
    { id: 'click', kind: 'single', objective: 2, prompt: 'React is running, and four pieces inside `Suspense` wait to be hydrated. The code of all is there. The visitor clicks a button in the last. What happens?', options: [
      { text: 'React hydrates that piece at once, and the click counts', correct: true, because: 'A click says what matters now. The other three follow.' },
      { text: 'The click is lost, because its turn has not come', correct: false, because: 'That happens only when React or the code of the piece has not arrived.' },
      { text: 'The click waits until all four are done', correct: false, because: 'React does not keep the order of the page for this.' },
      { text: 'React hydrates the whole page again from the top', correct: false, because: 'What is done stays done.' },
    ] },
    { id: 'which', kind: 'identify', objective: 1, prompt: 'Which of these gives the same first render on the server and in every browser?', options: [
      { text: 'A price written with `new Intl.NumberFormat(\'en-GB\', …)`', correct: true, because: 'The language is named, so nobody’s settings change it.' },
      { text: '`new Date(starts).toLocaleString()`', correct: false, because: 'It follows the language and the time zone of whoever runs it.' },
      { text: '`localStorage.getItem(\'name\') ?? \'guest\'`', correct: false, because: 'The server has no `localStorage`, and the browser may have a name.' },
      { text: '`Math.random() > 0.5 ? \'Mars\' : \'Venus\'`', correct: false, because: 'Each side throws its own coin.' },
    ] },
  ],

  references: [
    { title: 'React DOM: hydrateRoot', url: 'https://react.dev/reference/react-dom/client/hydrateRoot' },
    { title: 'Next.js: Text content does not match server-rendered HTML', url: 'https://nextjs.org/docs/messages/react-hydration-error' },
    { title: 'Next.js: Preventing Flash', url: 'https://nextjs.org/docs/app/guides/preventing-flash-before-hydration' },
    { title: 'React: useSyncExternalStore', url: 'https://react.dev/reference/react/useSyncExternalStore' },
  ],
}
