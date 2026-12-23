import type { Lesson } from '@/content/schema'

export const lesson: Lesson = {
  id: 'rendering-strategies',
  cast: { frame: ['visitor'], square: ['TimetablePage'], circle: ['BookingsPage'], triangle: ['NewsPage'], bar: ['SeatPicker'], ring: ['HTML'] },

  recap: {
    idea: 'Make each page as early as its content allows: at the build if all visitors may see the same, for each visit if it is personal, and in the browser what only a click changes.',
    sample: 'recap.tsx',
    use: ['Everyone may see the same page: make it at the build, or again after a time', 'The page is personal, or must be right now: make it for each visit'],
    avoid: ['Only one part of the page differs. Choose for that part, not for the page', 'Only a click changes it. The browser does that without the server'],
    remember: [
      'Reading a cookie, a header or `searchParams` makes a page for each visit.',
      'After the time is up, one more visitor gets the old page.',
      '`revalidate` works without Cache Components. With them, use `\'use cache\'` and `cacheLife`.',
      'Put `Suspense` close around the part that waits.',
    ],
  },

  discover: [
    { type: 'prose', text: 'A ferry company has a website: a timetable that changes twice a year, news, your bookings, and a plan to choose a seat. Most people open it on a phone, at the harbour, with a weak signal.' },
    { type: 'evolution', steps: [
      { label: '1. Everything in the browser', note: 'The server sends a page that says “Loading…”. The phone downloads the JavaScript, runs it, asks for the timetable, waits, and then shows it. **On a weak signal, that is three waits in a row for a list that is the same for everyone.** If one of them fails, the page says “Loading…” for ever.', sample: 'timetable-1.tsx', marks: [10, 18] },
      { label: '2. Everything for each visit', note: 'The team moves the pages to the server, and greets people by name in the layout. The name is in a cookie, so the layout can only be made when somebody visits. It is around every page, so **now every page is made again for every visit**: also the timetable, forty thousand times a day, with the same result.', sample: 'layout-2.tsx', marks: [6, 6] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**The pages need different things.** The timetable may be a day old. A booking may not, and it belongs to one person.',
      '**The choice is easy to miss.** One line in a layout changed every page, and no page looks different.',
      '**A page is rarely one thing.** The page of a harbour has a fixed timetable and your next trip.',
    ] },
    { type: 'prose', text: 'So the question is not “server or browser?” for the site. It is “when can this be made?” for each page, and then for each part of it.' },
  ],

  concept: [
    { type: 'prose', text: 'A **rendering strategy** says when and where the `HTML` of a page is made. React can turn components into HTML on a server and in the browser. A framework decides when. The examples use the App Router of Next.js.' },
    { type: 'table', head: ['When it is made', 'Known as', 'Good for'], rows: [
      ['Once, at the build', 'Static site generation (SSG)', 'A timetable, help pages'],
      ['Again after a time', 'Incremental static regeneration (ISR)', 'News, a list of products'],
      ['For each visit', 'Server-side rendering (SSR)', 'Bookings, search results'],
      ['In the browser', 'Client-side rendering (CSR)', 'A seat plan, a drawing tool'],
    ] },
    { type: 'heading', text: 'What the visitor sees first' },
    { type: 'prose', text: 'With the first three, the `visitor` gets HTML with the content in it, and can read before any JavaScript has run. A page made earlier is only sent, so it is the fastest. A page made for a visit has to wait for its data first. When the browser also has to load the data, as in the first timetable, the first HTML has no content.' },
    { type: 'prose', text: 'The buttons work after the JavaScript has arrived and React has connected it to the HTML. That step is called hydration, and all four need it.' },
    { type: 'heading', text: 'How Next.js decides' },
    { type: 'prose', text: 'You do not name a strategy. Next.js looks at what the page reads. A page that needs nothing from the visit is made at the build, such as `TimetablePage`. A page that reads a cookie, a header or `searchParams` can only be made for a visit, such as `BookingsPage`. `next build` prints the result for each page:' },
    { type: 'list', items: [
      '**○ Static:** made at the build. If it is made again, its time is printed beside it.',
      '**● SSG:** made at the build, one page for each item that `generateStaticParams` lists. The page of any other item is made at its first visit, and then kept.',
      '**ƒ Dynamic:** made for each visit.',
      '**◐ Partial Prerender:** a fixed part made at the build, and the rest for each visit.',
    ] },
    { type: 'callout', title: 'Look at this list after a change', text: 'A page that went from ○ to ƒ still looks the same. This list is the quickest way to notice.' },
    { type: 'heading', text: 'Again after a time' },
    { type: 'prose', text: '`NewsPage` may be ten minutes old. After ten minutes nothing happens yet. The next `visitor` still gets the old page, at once, and Next.js makes a new one meanwhile. The visitor after that gets the new one. If nobody comes for a night, the first one in the morning reads the news of last night.' },
    { type: 'heading', text: 'Two settings' },
    { type: 'prose', text: 'Next.js 16 has two ways to say what is kept. Look for `cacheComponents` in `next.config.ts`. A new app from `create-next-app` has it on, if you take the suggested settings.' },
    { type: 'list', items: [
      '**Without it,** you write `export const revalidate = 600`, for a whole page.',
      '**With it,** `revalidate` stops the build. You mark what may be kept with `\'use cache\'`: a page, a component or a function.',
    ] },
    { type: 'code', sample: 'news-cached.tsx', marks: [6, 7] },
    { type: 'heading', text: 'One page, several strategies' },
    { type: 'prose', text: 'With Cache Components, a page need not be one or the other. What can be made early is made at the build. A part that needs the visit goes inside `Suspense`, and its fallback goes into the early page. The visitor gets the early page at once, and the rest follows in the same answer. This is called **partial prerendering**. Without `Suspense`, the build stops and tells you which page would have to wait.' },
    { type: 'heading', text: 'What is left for the browser' },
    { type: 'prose', text: 'The browser is the right place for what a click changes. A chosen seat is state, and asking a server for it would only be slower. The component still renders on the server first, so the seats are in the HTML:' },
    { type: 'code', sample: 'seat-picker.tsx', marks: [6, 6] },
    { type: 'heading', text: 'How to choose' },
    { type: 'list', items: [
      '**May everybody see the same?** If not, make it for each visit.',
      '**How old may it be?** Until the next release: at the build. Some minutes: again after a time. Not at all: for each visit.',
      '**Does only a click change it?** Then the browser does it.',
      '**Is only one part different?** Then choose for that part, not for the page.',
    ] },
    { type: 'heading', text: 'What it costs' },
    { type: 'list', items: [
      '**At the build:** a change needs a new build, and thousands of pages make the build slow.',
      '**After a time:** somebody reads an old page. Say how old it may be, together with the people who write the content.',
      '**For each visit:** you need a server that is quick at the busiest hour, and each visitor waits for the data.',
      '**In the browser:** more JavaScript, and an empty first page when the data is loaded there too.',
    ] },
    { type: 'callout', title: 'React or Next.js?', text: 'Rendering to HTML, `Suspense` and hydration come from React and React DOM. When a page is made, `revalidate`, `\'use cache\'` and `cookies` come from Next.js. Other frameworks have the same strategies under other names.' },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Suspense** explains the fallback, and how to decide what appears together.',
      '**Bundles and Assets** makes what the browser downloads smaller.',
      '**Effects** explains loading in the browser, for data that depends on what somebody does there.',
    ] },
  ],

  implementation: [
    {
      stage: 'basic', title: 'Made at the build', sample: 'timetable-page.tsx',
      notes: [
        { lines: [5, 6], text: '`TimetablePage` is a component on the server, so it may be `async` and wait for its data. It reads nothing from the visit, so Next.js makes it at the build.' },
        { lines: [11, 11], text: 'The whole list is in the `HTML`. There is no loading state, because there is nothing to wait for.' },
      ],
    },
    {
      stage: 'improved', title: 'Made again after a time', sample: 'news-page.tsx',
      notes: [
        { lines: [4, 4], text: 'After 600 seconds, the next visit starts a new `NewsPage`. This is for an app without Cache Components.' },
        { lines: [6, 7], text: 'The page itself does not change. The database answers once in ten minutes at most, however many people read the news.' },
      ],
    },
    {
      stage: 'recommended', title: 'Made for each visit', sample: 'bookings-page.tsx',
      notes: [
        { lines: [6, 6], text: 'The cookie says who is there. Reading it makes `BookingsPage` a page for each visit. Next.js also tells browsers and networks between not to keep it.' },
        { lines: [7, 7], text: 'The `visitor` waits for this before the page appears, so keep it quick. With Cache Components, this part goes inside `Suspense`.' },
      ],
    },
    {
      stage: 'real-world', title: 'One page with both', sample: 'harbour-page.tsx',
      notes: [
        { lines: [12, 14], text: 'Only the trip needs the visit, so only the trip is inside `Suspense`. The message goes into the page that is made at the build.' },
        { lines: [15, 15], text: 'The timetable comes with the early page. It does not wait for the trip above it.' },
        { lines: [20, 24], text: '`\'use cache\'` keeps the result. `cacheLife(\'days\')` makes it again once a day.' },
        { lines: [26, 30], text: 'Runs for each visit, and follows in the same answer. There is no second request from the browser.' },
      ],
    },
  ],

  mistakes: [
    { title: 'A short time for something that must be right', kind: 'assumption', wrong: 'mistake-old-wrong.tsx', right: 'mistake-old-right.tsx', why: '60 seconds sounds almost live. But the page is made again only after somebody has visited it. The first traveller in the morning reads where last night’s ferry was boarding. `connection()` waits for a visit, so the page is made for each one. With Cache Components, put it in a part inside `Suspense`.' },
    { title: 'A filter that makes the page for each visit', kind: 'performance', wrong: 'mistake-filter-wrong.tsx', right: 'mistake-filter-right.tsx', why: '`searchParams` is part of the visit, so the first page is made again for everyone, also for those who never filter. The list is short and the same for all, so send it once and filter in the browser. `useSearchParams` needs the `Suspense` around it: its fallback, the full list, is what goes into the early page. For a list of thousands, filter on the server.' },
    { title: 'A fallback around the whole page', kind: 'performance', wrong: 'mistake-shell-wrong.tsx', right: 'mistake-shell-right.tsx', why: 'With Cache Components, both builds pass. But in the first one the early page says only “Loading…”, because the heading and the opening hours wait for a name. Put `Suspense` around the part that waits, and nothing else.' },
    { title: 'Building every page there is', kind: 'overengineering', wrong: 'mistake-all-wrong.tsx', right: 'mistake-all-right.tsx', why: 'Every release waits for 40,000 pages that almost nobody opens. List the ones that people will open soon. Next.js makes any other page at its first visit, and keeps it.' },
  ],

  assessment: [
    { id: 'next', kind: 'predict', objective: 0, prompt: 'An app without Cache Components is built and released at 09:00, with ferries at 08:15, 11:40 and 17:30. What does a visitor read at 13:00?', sample: 'question-next.tsx', options: [
      { text: 'Next sailing: 11:40', correct: true, because: 'The page reads nothing from the visit, so it was made at the build, with the clock of 09:00. With Cache Components, the build would stop at `new Date()`.' },
      { text: 'Next sailing: 17:30', correct: false, because: 'That needs the clock of the visit. This page was made once, at the build.' },
      { text: 'No more sailings today', correct: false, because: 'At 09:00 there were two more, and the page is from then.' },
      { text: 'Next sailing: 11:40, then 17:30 once the JavaScript has run', correct: false, because: 'This component runs on the server only. Nothing in the browser runs it again.' },
    ] },
    { id: 'morning', kind: 'boolean', objective: 0, prompt: 'With `revalidate = 600`, Next.js makes the page again every ten minutes, also when nobody visits.', answer: false, because: 'A visit starts it. After a quiet night, the first visitor gets the old page, and the next one the new page.' },
    { id: 'spot', kind: 'spot-bug', objective: 2, prompt: 'After a release, `next build` marks the timetable with ƒ and not with ○. Which line is to blame?', sample: 'question-spot.tsx', line: 7, because: 'Reading a cookie ties the whole page to the visit, only for the size of the text. Let the browser do that, or put the part that needs it in a component of its own.' },
    { id: 'price', kind: 'scenario', objective: 1, prompt: 'A page shows the history of a ship, with photos. The text changes two or three times a year, together with other changes to the site. When should it be made?', options: [
      { text: 'At the build', correct: true, because: 'It is the same for everyone, and it changes only with a release. Nothing is faster to send.' },
      { text: 'For each visit', correct: false, because: 'Every visitor would wait for a page that is always the same.' },
      { text: 'In the browser', correct: false, because: 'The first page would be empty, and the phone would do work that the build can do once.' },
      { text: 'Again every minute', correct: false, because: 'It works, but makes the same page again and again for nothing.' },
    ] },
    { id: 'invoice', kind: 'scenario', objective: 1, prompt: 'A page lists the invoices of the person who is signed in. When should the list be made?', options: [
      { text: 'For each visit', correct: true, because: 'It belongs to one person, and it must be right now. The cookie that says who it is comes with the visit.' },
      { text: 'At the build, one page for each customer', correct: false, because: 'New invoices would be missing until the next release, and private pages would be kept as files.' },
      { text: 'Again after ten minutes', correct: false, because: 'A kept page is shared. Nobody may get the invoices of someone else.' },
      { text: 'At the build, with an empty list', correct: false, because: 'Then something else still has to load the invoices afterwards.' },
    ] },
    { id: 'part', kind: 'single', objective: 2, prompt: 'With Cache Components, a long article shows “Saved by you” at the top. The article is the same for everyone. What do you do?', options: [
      { text: 'Put only that line in its own component, inside `Suspense`', correct: true, because: 'The article is in the page that was made early. The line follows as soon as the server knows the visitor.' },
      { text: 'Read the cookie at the top of the page', correct: false, because: 'Then the whole page needs the visit. Outside `Suspense`, the build stops.' },
      { text: 'Put `Suspense` around the whole article', correct: false, because: 'The early page would hold only the fallback, and the article would wait for one line.' },
      { text: 'Make the whole page in the browser', correct: false, because: 'Readers would wait for JavaScript to see a text that never changes.' },
    ] },
    { id: 'sign', kind: 'identify', objective: 0, prompt: '`next build` prints `◐ /harbour`. What does a visitor get first?', options: [
      { text: 'The fixed part of the page and the fallbacks, made at the build', correct: true, because: 'The parts that need the visit follow in the same answer.' },
      { text: 'A page that was made completely for this visit', correct: false, because: 'That is ƒ.' },
      { text: 'An empty page that the browser fills', correct: false, because: 'The heading, the timetable and the fallbacks are in the HTML.' },
      { text: 'The complete page as the build made it, with nothing to follow', correct: false, because: 'That is ○.' },
    ] },
    { id: 'config', kind: 'boolean', objective: 1, prompt: 'In an app with `cacheComponents: true`, `export const revalidate = 600` makes a page again after ten minutes.', answer: false, because: 'The build stops and asks you to remove it. Mark the page or the function with `\'use cache\'`, and set the time with `cacheLife`.' },
  ],

  references: [
    { title: 'Next.js: Caching', url: 'https://nextjs.org/docs/app/getting-started/caching' },
    { title: 'Next.js: Rendering Philosophy', url: 'https://nextjs.org/docs/app/guides/rendering-philosophy' },
    { title: 'Next.js: Incremental Static Regeneration', url: 'https://nextjs.org/docs/app/guides/incremental-static-regeneration' },
    { title: 'Next.js: generateStaticParams', url: 'https://nextjs.org/docs/app/api-reference/functions/generate-static-params' },
    { title: 'React: Server React DOM APIs', url: 'https://react.dev/reference/react-dom/server' },
  ],
}
