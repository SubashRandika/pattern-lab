import type { Lesson } from '@/content/schema'

export const lesson: Lesson = {
  id: 'routes-and-app-shell',
  cast: { frame: ['RootLayout'], square: ['DeskLayout'], circle: ['MembersPage'], triangle: ['MenuLink'], bar: ['MemberSearch'] },

  recap: {
    idea: 'Put what stays on the screen into a layout, and only what changes into a page. The shell then keeps its state while the address changes.',
    sample: 'app/desk/recap.tsx',
    use: ['Several pages share a menu, a header or a search', 'Two groups of people need different frames in one app'],
    avoid: ['The app has a single page'],
    remember: [
      'A layout stays while you move between its pages.',
      'A folder in brackets shares a layout, and is not in the address.',
      'A menu link reads the address, and marks itself.',
      'Check who is signed in where the data is read, not only in a layout.',
      'One root layout. A second one reloads the whole document.',
    ],
  },

  discover: [
    { type: 'prose', text: 'A climbing hall has an app for the people at the desk. At the top is a menu, and a field to find a member. Below it are the pages: the members, the classes, the shoes for hire. Each page draws the whole frame, with a component called `Shell`.' },
    { type: 'evolution', steps: [
      { label: '1. The search is emptied', note: 'Somebody types “ines” into the search, and opens the classes to look something up. **The search is empty.** `Shell` is a part of the page, so a new page brings a new `Shell`, with a new search in it.', sample: 'app/members/page-1.tsx', marks: [7, 10] },
      { label: '2. The wrong link is marked', note: 'Each page has to say which link of the menu is its own. The page for the classes was copied from the one for the members, and nobody changed this line. **You look at the classes, and the menu says “Members”.**', sample: 'app/classes/page-1.tsx', marks: [7, 7] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**Every new page repeats the frame.** Forget it once, and a page has no menu.',
      '**Visitors need another frame.** The page with the prices is for everybody, and has no search for members.',
      '**Each page knows its place in the menu.** The menu could find it out by itself.',
    ] },
    { type: 'prose', text: 'The frame is the same on every page. Why does each page make it again?' },
  ],

  concept: [
    { type: 'prose', text: 'Look at the screen while somebody works, and ask **what stays when the address changes**. The part that stays is called the shell of the app. In Next.js it goes into a file called `layout.tsx`, and the rest into files called `page.tsx`:' },
    { type: 'table', head: ['Part', 'What it holds', 'When it stays'], rows: [
      ['The whole app', '`RootLayout`: the document, and what every page needs', 'Always'],
      ['The desk', '`DeskLayout`: the menu and the search', 'Between the pages of the desk'],
      ['One page', '`MembersPage`: the members', 'Only at its address'],
      ['For visitors', 'A layout with another header', 'Between the pages for visitors'],
    ] },
    { type: 'prose', text: 'A layout gets the page as `children`. When you move from the members to the classes, Next.js changes the page, and leaves the layout around it alone:' },
    { type: 'code', sample: 'app/desk/layout.tsx', marks: [12, 18] },
    { type: 'prose', text: '`MemberSearch` stays with it, and so does the text that somebody typed. No state was lifted, and nothing was stored.' },
    { type: 'heading', text: 'Groups' },
    { type: 'prose', text: 'A folder in brackets, such as `(desk)`, is a **route group**. It gives its pages a common layout, and is not in the address: the page in `(desk)/members` is at `/members`. Make a group for each kind of frame, not for each page.' },
    { type: 'prose', text: 'From the desk to the prices, you leave the group. In our test build `DeskLayout` went away then, and **the text in the search with it**. If something has to outlive a group, put it into `RootLayout`. With Cache Components switched on, Next.js can keep pages for a while after you leave them. We did not test that here.' },
    { type: 'heading', text: 'A shell that finds out for itself' },
    { type: 'prose', text: 'A layout is not told the address, because it does not run again for every page. So the part that needs the address reads it. `MenuLink` is a Client Component that calls `usePathname`, compares, and marks itself. No page has to say where it is.' },
    { type: 'heading', text: 'Thin pages' },
    { type: 'prose', text: 'A page belongs to one address. What it shows often does not: the list of classes may be wanted on a start page too. So let the page do three things, and leave the rest to components:' },
    { type: 'list', items: [
      '**Read the address**, such as the number in `/members/7`.',
      '**Check who is asking.**',
      '**Put the parts in order.**',
    ] },
    { type: 'heading', text: 'Errors inside the shell' },
    { type: 'prose', text: 'An `error.tsx` in the group takes the place of the page, and `DeskLayout` stays. The menu still works, and in our test the search kept its text. An address that nobody knows belongs to no group. There, visitors see the general “not found” page, **without the shell of the desk**.' },
    { type: 'heading', text: 'Who is signed in?' },
    { type: 'prose', text: 'The layout is around every page of the desk, so it looks like the right place for this check. **It is not enough.** We signed out in the middle of a visit and clicked on the classes: the layout did not run again, and the page came. We also opened the page without signing in at all. The answer was a redirect, but the names of the members were in it.' },
    { type: 'prose', text: 'The check belongs where the data is read: in each page, or better, in the function that gets the data. The layout may still ask who is there, to show a name.' },
    { type: 'heading', text: 'What it costs' },
    { type: 'list', items: [
      '**The shell cannot know the page.** A title that depends on the page has to be drawn by the page.',
      '**A layout that waits holds up its pages.** Keep slow data out of it, or put it behind `Suspense`.',
      '**Groups hide a level.** You see `/members` in the address, and look for it in `(desk)`.',
    ] },
    { type: 'callout', title: 'Pattern or framework?', text: 'The app shell is an **architecture approach**. Layouts, groups in brackets and `error.tsx` are features of the Next.js App Router. React itself has no routes. That a component keeps its state while it stays in its place is React.' },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Children Composition** is how a layout takes a page it does not know.',
      '**Streaming** shows the shell first, and the slow parts later.',
      '**Error Boundaries** explains what `error.tsx` can catch.',
      '**Layers and Data Access** is about the function that gets the data.',
    ] },
  ],

  implementation: [
    {
      stage: 'basic', title: 'The shell', sample: 'app/desk/layout.tsx',
      notes: [
        { lines: [12, 12], text: 'The search has state. It is in the layout, so it stays while the pages change.' },
        { lines: [18, 18], text: 'The only place that changes. The layout does not know which page it gets.' },
      ],
    },
    {
      stage: 'improved', title: 'A link that marks itself', sample: 'components/menu-link.tsx',
      notes: [
        { lines: [10, 10], text: '`usePathname` gives the address, without the name of a group. The component renders again when it changes.' },
        { lines: [11, 11], text: 'At `/members/7`, “Members” is marked too. The `/` at the end matters: without it, `/memberships` would count as well.' },
        { lines: [13, 13], text: '`aria-current` tells a screen reader which page is open. Use the same attribute to style the link, so that both always agree.' },
      ],
    },
    {
      stage: 'recommended', title: 'A thin page', sample: 'app/desk/members/page.tsx',
      notes: [
        { lines: [6, 6], text: '`requireStaff` reads the session on the server, and sends everybody else to the prices. It stands in front of the data.' },
        { lines: [9, 10], text: 'The heading and the list. How the list gets its data is not the business of the page.' },
      ],
    },
    {
      stage: 'real-world', title: 'When a page fails', sample: 'app/desk/error.tsx',
      notes: [
        { lines: [2, 2], text: 'It has to be a Client Component, because it is shown by an error boundary in the browser.' },
        { lines: [4, 4], text: '`retry` comes from Next.js, and is stable since version 16.3. It loads the page again.' },
        { lines: [6, 9], text: 'It takes the place of the page, inside `main`. The menu above stays, so there is a way out.' },
      ],
    },
  ],

  mistakes: [
    { title: 'A check for the sign-in, only in the layout', kind: 'assumption', wrong: 'app/desk/mistake-check-wrong.tsx', right: 'data/mistake-check-right.ts', why: 'It works when you try it in the browser: without a session, you land on the prices. But the layout does not run again between its pages, and it does not stop the page from being made. In our test build, the answer to a stranger was a redirect **with the names of the members in it**. Check in the function that gets the data. Then no page can forget it.' },
    { title: 'A second root layout for another look', kind: 'performance', wrong: 'app/visitors/mistake-root-wrong.tsx', right: 'app/visitors/layout.tsx', why: 'The visitors’ pages should look different, so they got a document of their own, and so did the desk. Now a click from one to the other loads the whole document again, and all that was typed is lost. Unknown addresses have no layout of yours around them either. Keep one root layout, and put the difference into the layout of a group.' },
    { title: 'All the work in page.tsx', kind: 'maintainability', wrong: 'app/desk/classes/mistake-page-wrong.tsx', right: 'app/desk/classes/page.tsx', why: 'The start page wants the same list, and has to import it from another page. Now a file that stands for an address is also a library, and moving the address breaks the start page. Put the list into a file of its own, and let both pages use it.' },
  ],

  assessment: [
    { id: 'search', kind: 'predict', objective: 0, prompt: 'Somebody types “ines” into the search at /members, and clicks on Classes. Both pages are in `(desk)`. What is in the search?', sample: 'app/desk/layout.tsx', options: [
      { text: '“ines”', correct: true, because: 'Only the page changes. The layout stays, and the search in it keeps its state.' },
      { text: 'Nothing, because the address has changed', correct: false, because: 'A new address changes the page. The layout around both pages stays.' },
      { text: 'Nothing, because the layout runs again on the server', correct: false, because: 'It does not run again between its own pages.' },
      { text: '“ines”, because the browser remembers what is typed into a field', correct: false, because: 'The text is right, but the reason is not. It is React state, and it lives as long as the component stays.' },
    ] },
    { id: 'mark', kind: 'spot-bug', objective: 1, prompt: 'At /memberships, the menu also marks the link to /members. Which line causes it?', sample: 'components/question-link.tsx', line: 8, because: '`/memberships` starts with `/members`. Compare with the whole address, or with `/members/`, including the slash at the end.' },
    { id: 'layout-check', kind: 'scenario', objective: 2, prompt: 'A colleague puts the check for the sign-in into the layout of the desk: “It is around every page, so one check is enough.” What do you say?', options: [
      { text: 'Check in each page, or in the function that gets the data', correct: true, because: 'The layout does not run again between its pages, and does not stop a page from being made.' },
      { text: 'That is right, as long as the layout is a Server Component', correct: false, because: 'It is one in this lesson, and the names still reached a stranger.' },
      { text: 'Put it into the root layout, which is around everything', correct: false, because: 'That layout stays even longer, so it runs even less often. Visitors would need to sign in, too.' },
      { text: 'Hide the links of the menu from strangers instead', correct: false, because: 'Anybody can type an address. A hidden link protects nothing.' },
    ] },
    { id: 'group', kind: 'boolean', objective: 0, prompt: 'The page in app/(desk)/classes/page.tsx is at the address /desk/classes.', answer: false, because: 'A folder in brackets is not in the address. The page is at /classes.' },
    { id: 'client', kind: 'single', objective: 1, prompt: 'Why does the link read the address itself, and does not get it from the layout?', options: [
      { text: 'A layout is not told the address, and does not run again when it changes', correct: true, because: 'What it handed down would soon be out of date. A Client Component with `usePathname` renders again.' },
      { text: 'Only Client Components can contain a link', correct: false, because: '`Link` works in Server Components as well. It is `usePathname` that needs the client.' },
      { text: 'A layout cannot give props to a component', correct: false, because: 'It can, and does: `href` is one. It has no address to give.' },
      { text: 'It makes the menu load faster', correct: false, because: 'It adds a little JavaScript. The reason is that the mark has to be right.' },
    ] },
    { id: 'signin', kind: 'scenario', objective: 0, prompt: 'The page to sign in is in the group of the desk, and shows the menu and the search. It should show neither. What do you do?', options: [
      { text: 'Move it out of the group, under the same root layout', correct: true, because: 'The layout of the desk is then no longer around it. The address stays the same.' },
      { text: 'Let the layout of the desk hide the menu at this address', correct: false, because: 'The layout is not told the address, and it would have to know each exception.' },
      { text: 'Give it a root layout of its own', correct: false, because: 'With two root layouts, the whole document loads again after signing in.' },
      { text: 'Cover the menu with CSS', correct: false, because: 'It would still be there for the keyboard and for screen readers.' },
    ] },
    { id: 'page', kind: 'identify', objective: 1, prompt: 'Which of these belongs in page.tsx?', options: [
      { text: 'Reading the number of the member from the address', correct: true, because: 'The page belongs to one address, so it is the one to read it.' },
      { text: 'The list of classes, which the start page shows as well', correct: false, because: 'Two pages need it, so it gets a file of its own.' },
      { text: 'The menu', correct: false, because: 'It stays while the pages change. It belongs in the layout.' },
      { text: 'Which link of the menu is marked', correct: false, because: 'The link finds that out. A page that says it can be wrong.' },
    ] },
    { id: 'stops', kind: 'boolean', objective: 2, prompt: 'If a layout redirects a visitor, the page inside it is not made, so nothing of it is sent.', answer: false, because: 'Next.js makes both. In our test build the redirect also held the names from the page.' },
  ],

  references: [
    { title: 'Next.js: layout.js', url: 'https://nextjs.org/docs/app/api-reference/file-conventions/layout' },
    { title: 'Next.js: Route groups', url: 'https://nextjs.org/docs/app/api-reference/file-conventions/route-groups' },
    { title: 'Next.js: Authentication, layouts and auth checks', url: 'https://nextjs.org/docs/app/guides/authentication#layouts-and-auth-checks' },
    { title: 'MDN: aria-current', url: 'https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-current' },
  ],
}
