import type { Lesson } from '@/content/schema'

export const lesson: Lesson = {
  id: 'micro-frontends',
  cast: { frame: ['page'], square: ['Remote'], circle: ['restaurant'], triangle: ['excursions'], ring: ['mount'], bar: ['bank'] },

  recap: {
    idea: 'Parts of one page that are built and released apart, and meet in the browser. They agree on a few functions, not on React.',
    sample: 'recap.tsx',
    use: ['Teams wait for the release of others, and nothing simpler helped', 'A part has to run apart from your page'],
    avoid: ['One team', 'Teams wait for each other’s code, not for the release'],
    remember: [
      'First try modules in one app, then a link to another app.',
      'Never render a component that has another React. Call `mount`.',
      'Any part can be missing. Say so in its place, and keep the page.',
      'Old pages meet new parts. Only add to the contract.',
    ],
  },

  discover: [
    { type: 'prose', text: 'A cruise line shows each guest a page, “Your day at sea”, with the cabin, the `restaurant` and the `excursions`. Three teams work on it. Their folders and their borders are fine. Still, they are not happy.' },
    { type: 'evolution', steps: [
      { label: '1. One release for all', note: 'The restaurant has a new menu on Monday. The excursions find a mistake on Wednesday, so there is **no release on Thursday**. The menu waits for another week, and nobody at the restaurant can do anything about it.', sample: 'page-1.tsx', marks: [6, 13] },
      { label: '2. The restaurant goes alone', note: 'It builds its component into a file of its own, and the page loads it in the browser. The page appears, and is empty at once, with the cabin too: “Cannot read properties of null (reading ‘useState’)”. **There are two Reacts on the page now.**', sample: 'page-2.tsx', marks: [6, 12] },
      { label: '3. Friday evening', note: 'After a week, both use the same React, and it works. Then the server of the restaurant stops for ten minutes. **No guest can see the number of their cabin.** The page has one more way to break than before.', sample: 'page-2.tsx', marks: [19, 21] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**The parts meet for the first time in the browser of a guest.** No build has seen them together, and TypeScript stops at the address.',
      '**Each part can be missing, slow, or newer than the page.**',
      '**What was there once is there three times:** libraries, builds, servers, and people who look after them.',
    ] },
    { type: 'prose', text: 'How can a team release alone, without the guest paying for it?' },
  ],

  concept: [
    { type: 'prose', text: 'A **micro-frontend** is a part of a website that a team **builds and releases alone**. This is the whole difference to a module: a module has a border in the code, and a micro-frontend has one in the release as well. It is the most expensive border there is, so ask first what you need it for.' },
    { type: 'heading', text: 'What are the teams waiting for?' },
    { type: 'table', head: ['They wait for', 'What helps'], rows: [
      ['The code of others', 'Modules with clear borders'],
      ['Slow checks', 'Running only what a change affects'],
      ['A feature that is not ready', 'A switch that hides it, and a release every day'],
      ['The release of others', 'Micro-frontends'],
    ] },
    { type: 'heading', text: 'Three ways, from the simplest' },
    { type: 'table', head: ['Way', 'Good for', 'Price'], rows: [
      ['A link', 'Whole pages', 'The next page loads anew'],
      ['A part', 'Several teams on one page', 'A contract, and more to load'],
      ['A frame', 'Code that must stay apart', 'A fixed area, and only messages'],
    ] },
    { type: 'prose', text: 'A package from npm is not on this list. The restaurant can publish one alone, but the guest sees it only after the **page** has been built and released again.' },
    { type: 'heading', text: 'A link' },
    { type: 'prose', text: 'If the restaurant has pages of its own, let it be an app of its own. The visitor sees one address, and a rule sends everything below `/restaurant` to the other server. Next.js calls this **Multi-Zones**. Between the two, use a plain `<a>`. Nothing is shared, so nothing can break together. Many teams need no more than this.' },
    { type: 'heading', text: 'A part, and its contract' },
    { type: 'prose', text: 'Several teams on **one** page need more. The part gives the page no component. It gives it one function, `mount`, that takes an element and draws there:' },
    { type: 'code', sample: 'contract.ts', marks: [2, 13] },
    { type: 'prose', text: 'React does not appear in it, so each side can use the version that it likes, or none. New props go through `update`, and the part keeps its state. The page calls all of this in one component, `Remote`, which you find in the next section.' },
    { type: 'heading', text: 'One React or several?' },
    { type: 'table', head: ['Each part has its own', 'All share one'], rows: [
      ['A small part is 68 KB', 'It is 0.4 KB'],
      ['Each team updates when it likes', 'All update on the same day'],
      ['Only `mount` works', 'Components work too'],
    ] },
    { type: 'prose', text: 'The sizes are those of the restaurant in this lesson, compressed. Sharing makes parts small, and ties the teams together again, by the version of a library. **Module Federation** is a tool for bundlers that loads such parts and agrees on shared libraries while the page runs. The questions of this lesson stay the same with it.' },
    { type: 'heading', text: 'What does not go through' },
    { type: 'list', items: [
      '**Context.** The part has a root of its own, so it does not see the providers of the page, even with the same React. Hand over what it needs as props.',
      '**Errors.** An error boundary of the page does not catch what the part throws while it draws. The part has to tell, with `onError`.',
      '**Types.** They come from a package, and are true for the day when it was made. The part on the server may be another.',
      '**Styles go through, and should not.** A rule for `button` changes every button on the page. Start your class names with the name of the part, or draw into a shadow root, where the styles of the page do not arrive either.',
    ] },
    { type: 'heading', text: 'New parts meet old pages' },
    { type: 'prose', text: 'Some guest opened the page yesterday, and it loads the part of today. So the contract changes like the address of a server: **only add, and only what may be missing**. Give a new prop a default. Remove the old one when no page sends it any more. And let the browser ask for `part.js` each time instead of keeping it, or your release reaches nobody.' },
    { type: 'heading', text: 'A frame' },
    { type: 'prose', text: 'A part runs with all rights of your page. It can read what the guest types, and send it anywhere. That is fine for a team next door. For a `bank`, or for code that you do not trust, use an `<iframe>` from another address. The browser keeps the two apart, and they can only send messages:' },
    { type: 'code', sample: 'payment-frame.tsx', marks: [11, 15] },
    { type: 'prose', text: 'Any window can send you a message. So look where it comes from, before you read it.' },
    { type: 'heading', text: 'What it costs' },
    { type: 'list', items: [
      '**The guest loads more**, and sees the parts later. They are not in the HTML that the server sends, unless you build something for that too.',
      '**Nobody sees the whole.** You need a test that opens the real page with the real parts, and somebody who gets the call on Friday evening.',
      '**The parts drift apart.** Three teams, three kinds of buttons. A design system helps, and is one more thing to keep at the same version.',
    ] },
    { type: 'callout', title: 'Pattern or framework?', text: 'Micro-frontends are an **architecture approach**, and one for organisations: they solve a problem between teams. React brings `createRoot`, which may be called more than once on a page. The rest is the browser. We tried the link with Next.js 16, and the part and the frame in Edge. We did not try Module Federation.' },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Modular Frontend Architecture** draws the borders inside one app. Without them, parts only move the mess.',
      '**Monorepos and Packages** is about one repository. Parts can live in one, and still be released alone.',
      '**Third-Party Widgets** has the same shape: an element, an object that is made, and an end.',
      '**Error Boundaries** protect the page from its own components.',
    ] },
  ],

  implementation: [
    {
      stage: 'basic', title: 'A link to another app', sample: 'zones.ts',
      notes: [
        { lines: [6, 9], text: 'Everything below `/restaurant` comes from the other server. The guest sees only one address.' },
        { lines: [14, 14], text: 'The other app knows that it lives below this path. Its scripts do too, so they do not collide with those of the main app.' },
      ],
    },
    {
      stage: 'improved', title: 'A part that can draw itself', sample: 'restaurant/part.tsx',
      notes: [
        { lines: [6, 6], text: 'This is the React of the restaurant. When drawing fails, React calls `onUncaughtError`, and the page hears of it.' },
        { lines: [9, 9], text: 'The same root draws again with new props, so the number of people stays.' },
        { lines: [10, 10], text: 'Without this, effects and timers go on after the guest has left.' },
      ],
    },
    {
      stage: 'typescript', title: 'The contract', sample: 'contract.ts',
      notes: [
        { lines: [3, 7], text: 'An element, values and functions. All of these work between two builds. A component would not.' },
        { lines: [15, 15], text: 'Few props, and small ones. Each is a promise to a team that you do not see.' },
      ],
    },
    {
      stage: 'recommended', title: 'The place on the page', sample: 'remote.tsx',
      notes: [
        { lines: [13, 15], text: 'The part starts with the props of this moment, and not with those from before it was loaded.' },
        { lines: [20, 22], text: 'The comment tells the bundler to leave the address alone. A server that is down and a `mount` that throws both end in `catch`.' },
        { lines: [30, 30], text: 'After each change of the props, the part gets them. Before it is there, nothing happens.' },
        { lines: [36, 36], text: '`failed` is false again, so the effect runs once more. In Edge, the browser then asked the server again. We did not try others.' },
      ],
    },
    {
      stage: 'real-world', title: 'The whole day', sample: 'voyage-page.tsx',
      notes: [
        { lines: [7, 8], text: 'Two servers. Each has to allow the address of this page, with the header `Access-Control-Allow-Origin`.' },
        { lines: [12, 17], text: 'The page owns the plans. A part only says that something was booked.' },
        { lines: [22, 22], text: 'The cabin belongs to the page. No other server can take it away.' },
        { lines: [25, 25], text: 'The excursions are written without React. Nothing on this page shows it.' },
      ],
    },
  ],

  mistakes: [
    { title: 'Rendering a component from another build', kind: 'assumption', wrong: 'mistake-react-wrong.tsx', right: 'mistake-react-right.tsx', why: 'The hooks of the foreign component ask their own React, and that one is not drawing anything. So `useState` fails with “null”, and the page goes with it. It may even seem to work, until somebody adds the first hook. Let the part draw itself.' },
    { title: 'Waiting for all parts', kind: 'implementation', wrong: 'mistake-all-wrong.ts', right: 'mistake-all-right.ts', why: '`Promise.all` fails when **one** part fails, and then nobody is drawn. The slowest part also holds up the others. Load each on its own, and give each its own message.' },
    { title: 'Styles for everybody', kind: 'maintainability', wrong: 'mistake-style-wrong.tsx', right: 'mistake-style-right.tsx', why: 'The restaurant wants green buttons, and the excursions get them too. Neither team sees it at home, where its part is alone. Give every rule a name that belongs to you.' },
    { title: 'Micro-frontends for one team', kind: 'overengineering', wrong: 'mistake-team-wrong.tsx', right: 'mistake-team-right.tsx', why: 'Four people release three parts and a page, and wait for nobody but themselves. They pay for all of it and get nothing. If the page is slow, load a large part later. That needs no second release.' },
  ],

  assessment: [
    { id: 'what', kind: 'single', objective: 0, prompt: 'What does a micro-frontend give a team that a module does not?', options: [
      { text: 'It can release its part without the others', correct: true, because: 'This is the reason for it, and the only one that pays for the cost.' },
      { text: 'A clear border in the code', correct: false, because: 'A module has that too, and TypeScript checks it.' },
      { text: 'A faster page', correct: false, because: 'The guest usually loads more, and later.' },
      { text: 'Its own words and types', correct: false, because: 'Modules in one app can have those as well.' },
    ] },
    { id: 'waiting', kind: 'scenario', objective: 0, prompt: 'Two teams share one app. They get in each other’s way, because both change the same type every week. The app is released every day. What do you suggest?', options: [
      { text: 'Give each team a module with a type of its own', correct: true, because: 'They wait for the code and not for the release. A second release would not separate the type.' },
      { text: 'A micro-frontend for each team', correct: false, because: 'They would still share the type, now between two builds, where nobody checks it.' },
      { text: 'A frame for each team', correct: false, because: 'It keeps code apart that you do not trust. The problem here is a type.' },
      { text: 'One release a week', correct: false, because: 'Then they would wait for the release too.' },
    ] },
    { id: 'approach', kind: 'identify', objective: 1, prompt: 'The help pages are an app of their own on another server. Visitors find them below `/help`, and a click there loads a whole new page. Which way is this?', options: [
      { text: 'A link, with a rule that sends the path on', correct: true, because: 'Two apps, one address. Next.js calls it Multi-Zones.' },
      { text: 'A part with a `mount` function', correct: false, because: 'Then the help would appear inside a page that is already there.' },
      { text: 'A frame', correct: false, because: 'A frame stays inside the page around it.' },
      { text: 'A package', correct: false, because: 'A package is built into the app that uses it.' },
    ] },
    { id: 'context', kind: 'predict', objective: 1, prompt: 'All of this is one build, with one React. What does the page show?', sample: 'question-context.tsx', options: [
      { text: '“Menu in English”', correct: true, because: '`Menu` is in a root of its own. For this root, there is no provider, so it gets the default value.' },
      { text: '“Menu in German”', correct: false, because: 'Context follows the tree of React, and this tree begins at the inner `createRoot`.' },
      { text: 'Nothing. A second root is an error', correct: false, because: 'A page can have several roots, each in its own element.' },
      { text: 'First English, then German', correct: false, because: 'Nothing tells the inner root about the outer one.' },
    ] },
    { id: 'catch', kind: 'boolean', objective: 2, prompt: 'With an error boundary around the place of the part, the page notices when the part fails while drawing.', answer: false, because: 'The part has a root of its own, and errors do not leave it for another tree. It has to tell the page, for example with `onError`.' },
    { id: 'message', kind: 'spot-bug', objective: 2, prompt: 'A guest has a trip that nobody paid for. Which line lets that happen?', sample: 'question-spot.tsx', line: 8, because: 'Every window and every script can send “paid”. Compare `event.origin` with the address of the bank first, and `event.source` with the frame.' },
    { id: 'change', kind: 'scenario', objective: 2, prompt: 'The restaurant needs the language of the guest as a new prop. The page is released on Thursday, the part today. What does the part do?', options: [
      { text: 'It works without the prop, in English, and uses it when it is there', correct: true, because: 'Pages without the prop will exist until Thursday, and in open tabs even longer.' },
      { text: 'It demands the prop. TypeScript will show who forgets it', correct: false, because: 'The page is already built. Nobody checks it against the new type.' },
      { text: 'It reads the language from the context of the page', correct: false, because: 'The context does not reach the root of the part.' },
      { text: 'It waits until Thursday', correct: false, because: 'Then the teams release together again, and the border has lost its purpose.' },
    ] },
  ],

  references: [
    { title: 'Next.js: Multi-Zones', url: 'https://nextjs.org/docs/app/guides/multi-zones' },
    { title: 'React: createRoot', url: 'https://react.dev/reference/react-dom/client/createRoot' },
    { title: 'MDN: import()', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/import' },
    { title: 'MDN: Window.postMessage()', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Window/postMessage' },
    { title: 'Module Federation', url: 'https://module-federation.io/' },
  ],
}
