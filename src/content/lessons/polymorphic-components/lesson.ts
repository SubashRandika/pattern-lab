import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'polymorphic-components',
  cast: { frame: ['App'], square: ['Button'], circle: ['as'], triangle: ['rest'], bar: ['look'] },

  recap: {
    idea: '`Button` owns the `look`. The page says with `as` which element it should be, and everything `Button` does not know goes to that element in `rest`.',
    sample: 'recap.tsx',
    use: ['Pages need one look on many different elements', 'Parts for layout and text in a shared library'],
    avoid: ['There are only two elements. Write two components that share a look', 'The element decides how the part behaves. That is another component'],
    remember: [
      'JSX needs a capital letter: rename `as` to `Tag`.',
      'A `<div>` with the look of a button is not a button.',
      'Another `as` makes a new element. Focus and typed text are lost.',
      'A short list of elements, such as `h1` to `h4`, needs no generic type.',
    ],
  },

  discover: [
    { type: 'prose', text: 'You build the website of a concert hall. `Button` is its best-known part: a border, some space, and a loud version for what matters most. “Tickets” should look like that too. But “Tickets” opens another page, so it is a link.' },
    { type: 'evolution', steps: [
      { label: '1. A click that goes somewhere', note: 'It looks right, and a click opens the page. But this is **not a link**. Nobody can open it in a new tab or copy its address, and a screen reader says “button”.', sample: 'button-1.tsx', marks: [11, 11] },
      { label: '2. A link around a button', note: 'Now there is a real address. There are also two things in one place: the Tab key stops twice, once on the link and once on the button. HTML does not allow a button in a link, and **React says nothing about it**.', sample: 'button-2.tsx', marks: [7, 7] },
      { label: '3. A prop for each element', note: '`Button` now asks which element it should be. Props of all of them are in one list, so a page can disable a link. **The types accept it, and nothing happens.** The programme should be a download, and there is no prop for that.', sample: 'button-3.tsx', marks: [6, 11] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**The look belongs to the component, and the element to the page.** Only the page knows whether a click goes somewhere or does something.',
      '**There are many elements.** After the link come a download, a `<summary>` and the link of the router. Each brings props of its own.',
      '**A wrong element looks fine.** You see it only without a mouse, or with a screen reader.',
    ] },
    { type: 'prose', text: 'How something looks and what it is are two decisions, made by two people. What if the page could pass the second one in?' },
  ],

  concept: [
    { type: 'prose', text: 'A **polymorphic component** lets the page choose which element it renders. The component adds what it owns, usually a look, and passes everything else on. The prop for the choice is often called `as`.' },
    { type: 'heading', text: 'The buttons again' },
    { type: 'code', sample: 'button-basic.tsx', marks: [5, 7] },
    { type: 'prose', text: 'There is no branch left. `Button` does not know what a link is, and the download works without a new prop: `download` is in `rest`, and the `<a>` knows what to do with it.' },
    { type: 'heading', text: 'How it works' },
    { type: 'list', items: [
      '**A tag can be a value.** `<Tag />` renders whatever `Tag` holds: the name of an element, such as `\'a\'`, or a component, such as `Link`.',
      '**The capital letter matters.** JSX reads `<tag />` as an HTML element called “tag”. That is why `as` gets a new name on the way in.',
      '**There is a default.** Without `as`, a `Button` is a `<button>`. The usual case stays short, and it is the safe one.',
      '**Everything unknown is passed on.** This includes `ref`, which is a prop like any other since React 19.',
    ] },
    { type: 'callout', title: 'Pattern or API?', text: 'Polymorphic components are a **component pattern**. React has no `as` prop. It only lets a tag be a value. Libraries choose their own name: styled-components and Headless UI say `as`, Material UI says `component`, and Radix UI does it in another way, with `asChild`.' },
    { type: 'heading', text: 'Four ways to put one look on many elements' },
    { type: 'table', head: ['Way', 'The page writes', 'Good when'], rows: [
      ['An `as` prop', '`<Button as="a" href="…">`', 'Pages need many elements, and no more than the element changes'],
      ['The page’s own element', '`<Button asChild><Link href="…" /></Button>`', 'The page wants to write the element itself, with its own props and types'],
      ['Two components', '`<ButtonLink href="…">`', 'There are two or three elements, and you know them all'],
      ['Only the look', '`<summary className={look()}>`', 'One page needs it on something unusual'],
    ] },
    { type: 'prose', text: 'In an app, two components are often enough, and they are the easiest to read. An `as` prop pays off in a shared library, where nobody knows every page. It fits parts for **layout and text** best: a heading, a stack, a label. These have a look and no behaviour.' },
    { type: 'heading', text: 'When to use it' },
    { type: 'table', head: ['A good fit', 'Something else is better'], rows: [
      ['The look stays the same, and the element changes', 'The behaviour changes too: write another component'],
      ['What an element means depends on the page, such as the level of a heading', 'The component needs one certain element, such as an `<input>`: do not offer a choice'],
      ['Each app brings the link of its own router', 'The page wants to change what is **inside**: use `children` or a slot'],
    ] },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['The right element on every page, with one look', 'A guarantee: a page can also choose a wrong one'],
      ['All props of the element, without listing them', 'Types that are easy to read, and short error messages'],
      ['New elements without a new release', 'The freedom to name a prop `type` or `size`, because elements have these too'],
    ] },
    { type: 'heading', text: 'Related patterns' },
    { type: 'list', items: [
      '**Slot Pattern** lets the page fill a place inside the component. Here, the page chooses the component’s own element.',
      '**Composition over Configuration** shows how to build `ButtonLink` from one general part.',
      '**Keys and Identity** explains why another element starts again from nothing.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'The page chooses the element', sample: 'button-basic.tsx',
      notes: [
        { lines: [5, 6], text: 'The whole pattern. `as` gets the name `Tag`, and the rest goes to the element.' },
        { lines: [3, 3], text: '`[other: string]: unknown` accepts any prop at all. Write `hreff` instead of `href`, and you get a link that goes nowhere, without an error.' },
      ],
    },
    {
      stage: 'improved', title: 'Keep what belongs to the button', sample: 'button-kept.tsx',
      notes: [
        { lines: [8, 8], text: 'In a form, a `<button>` without a type sends the form. “Only today” should not do that. A link gets no type.' },
        { lines: [9, 9], text: '`rest` comes after the type, so a page can still ask for `submit`.' },
        { lines: [10, 10], text: 'And it comes before the class, so a page can add one and not replace the look.' },
      ],
    },
    {
      stage: 'typescript', title: 'Types that follow the choice', sample: 'button.tsx',
      notes: [
        { lines: [4, 4], text: '`T` is the element that the page chose. The props are those of `Button`, and those of `T` without the names that `Button` uses itself.' },
        { lines: [11, 11], text: 'TypeScript reads `T` from `as`. With `as="a"`, it accepts `href` and refuses `disabled`. In `onClick` and `ref`, it knows the element.' },
        { lines: [12, 12], text: 'Inside, the type is simply “some element”. TypeScript cannot check more here, so this one line is up to you.' },
        { lines: [28, 28], text: '`Link` needs `to`. Leave it out, and you get an error, although `Button` has never heard of `to`.' },
      ],
    },
    {
      stage: 'recommended', title: 'Offer a short list', sample: 'heading.tsx',
      notes: [
        { lines: [5, 5], text: 'A heading is one of these four. They all take the same props, so the type needs no `T`, and the editor lists the choices.' },
        { lines: [7, 7], text: 'The level and the size are two props. Without this, people choose an `h4` because it is small, and the outline of the page has a hole.' },
        { lines: [20, 20], text: 'A small heading that is still on the second level. Screen readers jump from heading to heading, and find it.' },
      ],
    },
    {
      stage: 'real-world', title: 'The page writes the element', sample: 'as-child.tsx',
      notes: [
        { lines: [8, 8], text: '`Slot.Root` from Radix UI draws nothing. It gives its props to the one element inside it.' },
        { lines: [16, 18], text: 'The link is written as everywhere else, so its types need no help. `href` belongs to the link, and `tone` to the button.' },
        { lines: [17, 17], text: 'Both have a class, and `Slot` joins them. It also joins styles, and calls both handlers when both have an `onClick`.' },
      ],
    },
  ],

  playground: {
    files: ['button.tsx'], entry: 'button.tsx', component: 'App',
    tryThis: [
      'Add a `Button` with `as="a"`, an `href` and `download`. Did you have to change `Button`?',
      'Give the link `onClick={() => setTimeout(() => setSoldOut(true), 2000)}`. Click it, so that it has the focus, and wait. Does anything have the focus now?',
      'Rename `Tag` to `tag` in `Button`. What appears on the page?',
      'Write a `Heading` with `as` for the level and `size` for the look, and use it for the name of the concert.',
    ],
  },

  applications: [
    { title: 'Headings', why: 'The level comes from the place in the page, and the size from the design. With one prop for each, a small heading in the margin can still be an `h2`.', sample: 'heading.tsx' },
    { title: 'Parts for layout', why: 'A stack, a grid or a box only sets distances. Whether it is a list of links, the top of the page or nothing special is for the page to say. With a choice, there is no extra `<div>` around the `<nav>`.', sample: 'stack.tsx' },
    { title: 'Links in a shared library', why: 'A design system is used by apps with different routers. Its cards and menu items take the link of the app, so that a click does not load the whole page again.' },
    { title: 'Buttons that open something', why: 'A trigger for a menu or a dialog should be your own button, with all that the library adds to it. Radix UI does this with `asChild` on nearly every part.', sample: 'as-child.tsx' },
  ],

  mistakes: [
    { title: 'A button that only looks like one', kind: 'accessibility', wrong: 'mistake-div-wrong.tsx', right: 'mistake-div-right.tsx', why: 'With the mouse, both work. The Tab key passes the `<div>` by, Enter does nothing, and a screen reader reads a piece of text. The look promises something that the element does not do. Choose the element by what happens: an action is a `<button>`, and an address is a link.' },
    { title: 'A class that replaces the look', kind: 'implementation', wrong: 'mistake-class-wrong.tsx', right: 'mistake-class-right.tsx', why: 'The page adds one class, and the card is no longer a card. `rest` contains a `className`, and the last one wins. Take it out, and join the two.' },
    { title: 'Another element in the middle of something', kind: 'assumption', wrong: 'mistake-change-wrong.tsx', right: 'mistake-change-right.tsx', why: 'Write a message, tick “Urgent”, and the message is gone. React does not turn a `<div>` into a `<section>`. It removes it with everything inside, and starts again. Choose an element that stays right, and change something else.' },
    { title: 'A component that drops what it gets', kind: 'implementation', wrong: 'mistake-drops-wrong.tsx', right: 'mistake-drops-right.tsx', why: '`Button` gives its look to `ArtistLink` as a `className`, and `ArtistLink` does nothing with it. The link works and looks like plain text, and there is no error. A component that is used with `as` has to pass on the props it does not know.' },
    { title: 'A prop with a name that is taken', kind: 'maintainability', wrong: 'mistake-type-wrong.tsx', right: 'mistake-type-right.tsx', why: '“Which seat is best?” sends the order. `type` was a good name for a look, until a form needed the other `type`, and now no page can set it. Elements already use `type`, `size`, `color` and `width`. Choose names that they do not have, such as `tone`.' },
    { title: 'Any element, where two are enough', kind: 'overengineering', wrong: 'mistake-two-wrong.tsx', right: 'mistake-two-right.tsx', why: 'The app has buttons and links, and nothing else. For these two, every page can now choose from all elements, and the types are hard to read. `Button` and `ButtonLink` say what they are, and a search for `ButtonLink` finds every link.' },
  ],

  assessment: [
    { id: 'when', kind: 'identify', objective: 0, prompt: 'For one of these components, the page should choose the element. Which one?', options: [
      { text: 'A title that is used at the top of pages, of cards and of side notes', correct: true, because: 'It looks the same everywhere. Its level depends on where it stands, and only the page knows that.' },
      { text: 'A field for a phone number', correct: false, because: 'It only works as an `<input>`. Another element would break it.' },
      { text: 'A card whose content is different on every page', correct: false, because: 'Here the inside changes. That is what `children` is for.' },
      { text: 'A switch that is on or off', correct: false, because: 'Its behaviour and its element belong together, so the component should decide.' },
    ] },
    { id: 'click', kind: 'boolean', objective: 0, prompt: 'A `<button>` that opens another page in its click handler is as good as a link.', answer: false, because: 'It cannot be opened in a new tab, its address cannot be copied, and a screen reader announces a button. What goes to an address should be a link.' },
    { id: 'page', kind: 'predict', objective: 1, prompt: 'What does `Genre` put on the page?', sample: 'question-page.tsx', options: [
      { text: '`<a class="chip strong" href="/jazz">Jazz</a>`', correct: true, because: '`Chip` uses `as` and `strong` itself. It passes on `href` and the text.' },
      { text: '`<a as="a" class="chip strong" href="/jazz">Jazz</a>`', correct: false, because: '`as` is taken out of the props by name, so it is not in `rest`.' },
      { text: '`<span class="chip strong"><a href="/jazz">Jazz</a></span>`', correct: false, because: 'The `<span>` is only the default. The `<a>` takes its place, and does not go inside it.' },
      { text: '`<a class="chip strong">Jazz</a>`, without the address', correct: false, because: '`Chip` does not know `href`, and that is why it passes it on.' },
    ] },
    { id: 'look', kind: 'spot-bug', objective: 1, prompt: 'On the page, “Friday” is a link with the right address, but it does not look like a chip. Which line loses the look?', sample: 'question-look.tsx', line: 12, because: '`Chip` passes `className` to `DateLink`, which leaves it out of its `<a>`. It should collect the other props and pass them on.' },
    { id: 'wide', kind: 'predict', objective: 1, prompt: 'Someone writes half a review and clicks “Wide”. What happens to the text?', sample: 'question-change.tsx', options: [
      { text: 'It is gone', correct: true, because: 'The `<div>` becomes a `<section>`. For React that is another element, so it removes the old one with the field in it.' },
      { text: 'It stays, because `Box` is still the same component', correct: false, because: '`Box` stays, but the element that it returns does not, and the field is inside that element.' },
      { text: 'It stays, because the field has not changed', correct: false, because: 'React compares from the top. When an element differs, everything below it is made again.' },
      { text: 'React stops with an error', correct: false, because: 'Changing the element is allowed. It just costs what was inside.' },
    ] },
    { id: 'types', kind: 'single', objective: 1, prompt: 'In the TypeScript version, a page writes `<Button as="a" disabled>`. What does it get?', options: [
      { text: 'An error, because a link has no `disabled`', correct: true, because: 'The props follow the element that was chosen. `T` is `\'a\'`, so only the props of a link are allowed.' },
      { text: 'A link that cannot be clicked', correct: false, because: 'HTML has no such thing. This is why the error is useful.' },
      { text: 'No error, because `Button` accepts everything', correct: false, because: 'That was the first version, which accepted any prop with any name.' },
      { text: 'An error, because `as` only takes components', correct: false, because: 'It takes the name of an element as well as a component.' },
    ] },
    { id: 'two', kind: 'scenario', objective: 2, prompt: 'A small app has buttons, and links that should look like them. Nothing else needs the look. What is simplest?', options: [
      { text: 'Two components, `Button` and `ButtonLink`, that share one look', correct: true, because: 'There are two cases, and both have a name. No page can choose a wrong element.' },
      { text: 'A `Button` with a generic `as` prop', correct: false, because: 'It works, but it offers every element that there is, to an app that needs two.' },
      { text: 'A link around each button', correct: false, because: 'Then there are two things to stop at for the keyboard, and HTML does not allow it.' },
      { text: 'A `<div>` with the look, and a click handler', correct: false, because: 'The keyboard cannot reach it, and nobody is told that it can be clicked.' },
    ] },
    { id: 'heading', kind: 'scenario', objective: 2, prompt: 'The headings of your library should be `h1` to `h4`. How do you type the `as` prop?', options: [
      { text: 'As a list: `\'h1\' | \'h2\' | \'h3\' | \'h4\'`', correct: true, because: 'The four take the same props. The type stays simple, and no page can make a heading out of a `<div>`.' },
      { text: 'As `ElementType`, with the props as a generic type', correct: false, because: 'That is for elements with different props, and it would also allow a button.' },
      { text: 'As a `string`', correct: false, because: 'Then `h7` is fine too, and TypeScript does not know the props.' },
      { text: 'Not at all. The size decides the level', correct: false, because: 'A small heading can be on any level. The outline of the page should not depend on looks.' },
    ] },
  ],

  challenge: {
    title: 'A pill that can be anything', kind: 'refactor', objective: 1,
    brief: 'The concert hall marks dates, styles of music and filters with a `Pill`. It guesses its element from the props it gets, and loses the rest. Let the page choose the element, and keep the look in `Pill`.',
    instructions: [
      '`Pill` takes `as`: the name of an element, or a component. Without it, a pill is a `<span>`.',
      'It has the classes `pill` and its tone, `plain` or `strong`. A `className` from the page is added to them.',
      'All other props reach the element, also `ref`. `as` and `tone` do not.',
      'A pill that is a `<button>` has the type “button”, unless the page gives another.',
      'When the page runs again, the pill is still the same element.',
      'Let the types follow the choice, and use the new prop in `App`. The checks cannot see either, so look at these yourself.',
    ],
    hints: [
      'All three branches return the same thing with another tag. What if the tag were a value?',
      'Take out what belongs to `Pill`, and collect the others: `{ as: Tag = \'span\', tone = \'plain\', ...rest }`. Then return one `<Tag>`.',
      'The order of the props decides who wins. The type of the button comes before `{...rest}`, and the class after it, joined from the look and the page’s `className`.',
      'For the types, use a generic `T extends ElementType`, as in the TypeScript version of the lesson. Inside, `const Tag: ElementType = as ?? \'span\'` keeps it simple.',
    ],
    starter: ['challenge/starter/pill.tsx', 'challenge/starter/app.tsx'],
    solution: ['challenge/solution/pill.tsx'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'The branches are gone, and so is the list of props that `Pill` had to know. A `time`, a filter and the link of a router all take the same way through it.' },
      { type: 'code', sample: 'challenge/solution/pill.tsx', marks: [6, 15] },
      { type: 'prose', text: 'What is left is **an order**. First what the page may change, then what the page gives, and last what belongs to the pill.' },
      { type: 'code', sample: 'challenge/solution/pill.tsx', marks: [10, 12] },
    ],
  },

  references: [
    { title: 'React: Passing props to a component', url: 'https://react.dev/learn/passing-props-to-a-component' },
    { title: 'React (older documentation): JSX in depth', url: 'https://legacy.reactjs.org/docs/jsx-in-depth.html' },
    { title: 'Radix UI: Slot', url: 'https://www.radix-ui.com/primitives/docs/utilities/slot' },
    { title: 'TypeScript: Generics', url: 'https://www.typescriptlang.org/docs/handbook/2/generics.html' },
    { title: 'MDN: The a element', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a' },
  ],
}
