import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'headless-components',
  cast: { frame: ['CitySearch', 'StaffSearch', 'CityField'], square: ['Combobox'], circle: ['Input'], triangle: ['Option'], bar: ['List'], ring: ['active'] },

  recap: {
    idea: '`Combobox` and its parts know the keys, the roles and what is `active`. They bring no colours and no words, so every product gives them its own.',
    sample: 'recap.tsx',
    use: ['Several products or pages share behaviour, and each has its own look', 'The browser has no element for it, such as suggestions while typing'],
    avoid: ['The browser has it: `<select>`, `<details>`, `<dialog>`', 'There is one look, and it will stay the only one'],
    remember: [
      'Say what is so in attributes or values. The page decides how it looks.',
      'Pass on every prop, and call the page’s handler as well as your own.',
      'Names, contrast and a visible `active` option are the page’s job.',
      'Dress the parts once, in a component of your product.',
    ],
  },

  discover: [
    { type: 'prose', text: 'You work for a travel company. Its library has a `CitySearch`: type a letter, and cities appear. The arrow keys move through them, and Enter chooses one. The website uses it, and everybody is happy. Now the staff need the same search in their own tool, small and grey, with airport codes.' },
    { type: 'evolution', steps: [
      { label: '1. The finished component', note: 'Keys, colours, the magnifying glass and the words “Where to?” are in one place. The website wanted all of it. **The staff tool wants only the keys.**', sample: 'search-1.tsx', marks: [20, 32] },
      { label: '2. Styles on top of styles', note: 'So the staff tool fights the looks with `!important`. It knows that the country is an `i` in an `li` in a `ul`. The next version of the library may change that, and **nobody will know that it breaks the staff tool**. The codes are still missing.', sample: 'search-2.tsx', marks: [4, 8] },
      { label: '3. Written again', note: 'Then the team writes its own. It looks exactly right, and takes one afternoon. But the arrow keys do nothing, Enter and Escape do nothing, and for a screen reader this is **a text field with some text below it**.', sample: 'search-3.tsx', marks: [11, 14] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**The hard part cannot be seen.** Colours take an afternoon. Keys, focus and screen readers take much longer, and nobody misses them in a screenshot.',
      '**The easy part is what differs.** Each product has its own colours, words and data. The behaviour is the same everywhere.',
      '**They come as one piece.** To get rid of the look, the staff tool also had to give up the behaviour.',
    ] },
    { type: 'prose', text: 'What if the library gave away only the hard part?' },
  ],

  concept: [
    { type: 'prose', text: 'A **headless component** has behaviour, state and accessibility, and no looks. It works, but it is not dressed. The page that uses it brings the elements’ classes, the words, the icons and the data.' },
    { type: 'heading', text: 'The search again' },
    { type: 'code', sample: 'city-search.tsx', marks: [15, 21] },
    { type: 'prose', text: 'The staff tool uses the same parts. It puts the list above the field, shows codes, and has the arrow keys without writing a line for them.' },
    { type: 'code', sample: 'staff-search.tsx', marks: [10, 15] },
    { type: 'heading', text: 'Where to draw the line' },
    { type: 'table', head: ['Question', 'Headless part', 'Page'], rows: [
      ['What happens on a key or a click?', 'Yes', ''],
      ['What is open, chosen or active?', 'Yes', ''],
      ['Which roles, and which ids belong together?', 'Yes', ''],
      ['Which colours, distances and icons?', '', 'Yes'],
      ['Which words, and in which language?', '', 'Yes'],
      ['Which data, and what does each option show?', '', 'Yes'],
    ] },
    { type: 'heading', text: 'How it works' },
    { type: 'list', items: [
      '**The parts share state.** `Combobox` holds it, and `Input`, `List` and `Option` read it from a context. This is **Compound Components**, with nothing to look at.',
      '**They say what is so.** An active `Option` has `aria-selected` for screen readers and `data-active` for CSS. What “active” looks like is up to the page.',
      '**They pass everything on.** Every part takes a `className` and any other prop of its element.',
      '**They stay polite.** When the page has a handler for the same event, the part calls that too.',
    ] },
    { type: 'callout', title: 'Pattern or API?', text: 'Headless components are a **component pattern**. The name has nothing to do with React: “headless” means software without the part that people see. React Aria, Radix UI and Headless UI are libraries of such parts, and TanStack Table and Downshift offer the same idea as hooks.' },
    { type: 'heading', text: 'Parts or a hook?' },
    { type: 'table', head: ['Parts', 'A hook'], rows: [
      ['Roles, ids and keys are already in place', 'The page gets values and functions, and places each one itself'],
      ['The structure is given: a field, a list, options', 'Any structure: a table, cards, a drawing'],
      ['Good for fields, menus, dialogs, tabs', 'Good for sorting, filtering and selecting data'],
    ] },
    { type: 'heading', text: 'Ask the browser first' },
    { type: 'prose', text: 'The browser has behaviour of its own, and it already knows the keys, the phone and the screen reader. Use it where it does the job. Write or install a headless component for what is left.' },
    { type: 'table', head: ['You need', 'Use'], rows: [
      ['One of a few texts', '`<select>`, or radio buttons with your own labels'],
      ['Something that opens and closes', '`<details>`'],
      ['A dialog that blocks the page', '`<dialog>` and `showModal`'],
      ['Suggestions with pictures, a menu with arrow keys, two handles on one slider', 'A headless component'],
    ] },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['The same behaviour in every product, repaired in one place', 'Something that looks good as soon as it is installed'],
      ['Any look, without fighting another one', 'One component: now there are four, and they need to be arranged'],
      ['Looks can change without a risk for the keyboard', 'Certainty: a page can forget a name, or hide what is active'],
    ] },
    { type: 'prose', text: 'In a real product, take a library. The `Combobox` of this lesson shows how it is built. It does not scroll a long list, skip an option that is sold out, or repair what one browser does differently. Writing a good one is work for a team.' },
    { type: 'heading', text: 'Related patterns' },
    { type: 'list', items: [
      '**Compound Components** is how the parts share their state.',
      '**Custom Hooks** shares behaviour without any element.',
      '**Polymorphic Components** lets the page choose the element of a part, which headless libraries often allow.',
      '**Render Props** is another way to tell the page what is so.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'Move the behaviour into a hook', sample: 'use-combobox.tsx',
      notes: [
        { lines: [9, 10], text: '`open` and `active` are worked out from the options of this moment. The list may have become shorter since the last key.' },
        { lines: [13, 15], text: 'Three things can happen. None of them knows an element or a colour.' },
        { lines: [27, 36], text: 'The page has to place every role, id and key itself. This works, and the next page will forget one of them.' },
      ],
    },
    {
      stage: 'improved', title: 'Parts that do it themselves', sample: 'combobox.tsx',
      notes: [
        { lines: [37, 38], text: 'The page’s handler goes first, and can stop the part with `preventDefault`. While someone composes a Japanese or Chinese word, Enter belongs to the keyboard and not to the list.' },
        { lines: [49, 49], text: 'The focus stays in the field. `aria-activedescendant` tells a screen reader which option is active.' },
        { lines: [56, 56], text: 'Pressing the mouse would take the focus out of the field, and `onBlur` would close the list before the click. This line prevents it.' },
        { lines: [62, 62], text: 'What is so, in two attributes. There is no colour in this file, and no word that a user could read.' },
      ],
    },
    {
      stage: 'typescript', title: 'Tell the look, with a type', sample: 'option-state.tsx',
      notes: [
        { lines: [5, 5], text: 'Everything that a look may depend on. This type is part of what the component promises.' },
        { lines: [8, 8], text: 'A class, or a function that receives the state and returns one. It helps where classes are chosen in code.' },
        { lines: [19, 19], text: 'The editor suggests `active`, and a typing mistake is an error. With `data-active` in CSS, nobody would notice it.' },
      ],
    },
    {
      stage: 'recommended', title: 'Dress it once', sample: 'city-field.tsx',
      notes: [
        { lines: [5, 6], text: 'Between the headless parts and the pages stands one component of the product. It has the looks, and a short list of props.' },
        { lines: [11, 14], text: 'The only place with classes. New looks for every city field are a change to these lines.' },
        { lines: [24, 25], text: 'A page writes one line, and cannot forget the label.' },
      ],
    },
    {
      stage: 'real-world', title: 'A slider with two handles', sample: 'price-range.tsx',
      notes: [
        { lines: [9, 9], text: 'The slider of the browser has one handle. Radix UI brings the behaviour for two, and no looks.' },
        { lines: [10, 12], text: 'Each part gets a class of the product. Without them, there is nothing to see.' },
        { lines: [11, 12], text: 'Only the page knows what the handles mean, so it has to name them.' },
      ],
    },
  ],

  playground: {
    files: ['city-search.tsx', 'combobox.tsx', 'cities.ts'], entry: 'city-search.tsx', component: 'CitySearch',
    tryThis: [
      'Move `List` above the label, and show the airport code in front of each city. Did you open `combobox.tsx`?',
      'Remove the line with `data-active` from the looks, and use the arrow keys. What is missing, and for whom?',
      'Give `Input` an `onKeyDown` that calls `event.preventDefault()` for the arrow keys. Who wins?',
      'Let the Home key go to the first option. Which of the two files is the right one?',
    ],
  },

  applications: [
    { title: 'Design systems', why: 'Many companies build their own library on headless parts. The behaviour comes from people who do nothing else, and the designers get exactly the look they want.', sample: 'city-field.tsx' },
    { title: 'Tables', why: 'Sorting, filtering, choosing rows and turning pages are the same for every table. Columns and cells never are. A hook such as that of TanStack Table returns the rows to show, and you draw them.' },
    { title: 'Filters', why: 'A range of prices or dates needs two handles that cannot pass each other, arrow keys, and a name for each. The look is two circles on a line.', sample: 'price-range.tsx' },
    { title: 'Two products of one company', why: 'A colourful website and a plain tool for the staff share every key and every repair, and not one colour.', sample: 'staff-search.tsx' },
  ],

  mistakes: [
    { title: 'Words and colours that sneak in', kind: 'maintainability', wrong: 'mistake-words-wrong.tsx', right: 'mistake-words-right.tsx', why: 'It is only one small text. Then the Portuguese website shows “No results found”, in a grey that nobody there has chosen. Each look inside a part becomes something that a page has to fight. Take the words from the page.' },
    { title: 'The page’s handler replaces yours', kind: 'implementation', wrong: 'mistake-keys-wrong.tsx', right: 'mistake-keys-right.tsx', why: 'A page adds `onKeyDown` to count keys, and the arrow keys stop working. `{...props}` comes last, so the page’s handler takes the place of the part’s. Take it out of the props, and call both.' },
    { title: 'Expecting the active option to show itself', kind: 'assumption', wrong: 'mistake-unseen-wrong.tsx', right: 'mistake-unseen-right.tsx', why: 'The arrow keys work, and a screen reader reads each option. Someone who looks at the page sees no difference, and chooses without knowing what. The part says what is active. Showing it is your job.' },
    { title: 'A field without a name', kind: 'accessibility', wrong: 'mistake-name-wrong.tsx', right: 'mistake-name-right.tsx', why: 'All roles are there, so a screen reader says “combo box”. It cannot say what for. A headless part does not know the purpose of your field, and a picture of a magnifying glass does not tell anyone who cannot see it. Give it a label.' },
    { title: 'Building what the browser has', kind: 'overengineering', wrong: 'mistake-select-wrong.tsx', right: 'mistake-select-right.tsx', why: 'Three short texts, and one to choose. A `<select>` does it with one element, opens the large list that a phone has for this, and works in every form. The other version brings four components, and does less.' },
  ],

  assessment: [
    { id: 'line', kind: 'single', objective: 0, prompt: 'What belongs in a headless list of suggestions?', options: [
      { text: 'What Escape does, and which option is active', correct: true, because: 'This is behaviour and state. It is the same on every page.' },
      { text: 'The blue background of the active option', correct: false, because: 'That is a look. The part only says that the option is active.' },
      { text: 'The sentence “Nothing found”', correct: false, because: 'Words depend on the product and its language, so the page brings them.' },
      { text: 'The request that loads the cities', correct: false, because: 'Which data there is has nothing to do with how a list behaves.' },
    ] },
    { id: 'which', kind: 'identify', objective: 0, prompt: 'Which of these is headless?', options: [
      { text: '`useTable({ rows })`, which returns the sorted rows and a function to sort them', correct: true, because: 'It has behaviour and state, and leaves every element to the page.' },
      { text: '`<DataTable rows={rows} striped compact />`', correct: false, because: '`striped` and `compact` choose between looks that the component brings.' },
      { text: '`<DataTable rows={rows} className="mine" />`, which comes with a CSS file', correct: false, because: 'Adding a class does not remove the look that is already there.' },
      { text: '`<Table>`, which draws lines between its rows and does nothing else', correct: false, because: 'This is the opposite: a look without behaviour.' },
    ] },
    { id: 'down', kind: 'predict', objective: 1, prompt: 'The field says “l”, and the list shows two cities. Someone presses the arrow down. What does React run?', sample: 'city-search.tsx', options: [
      { text: '`Combobox`, `Input`, `List` and both `Option`s', correct: true, because: 'Which option is active is state of `Combobox`. It runs, and so does every part that reads its context.' },
      { text: '`CitySearch` and everything in it', correct: false, because: 'The text did not change, and the text is all that `CitySearch` holds.' },
      { text: 'Only the two `Option`s', correct: false, because: 'They read the state, but `Combobox` holds it, so it runs first. `Input` and `List` read the same context.' },
      { text: 'Nothing. The browser moves the focus', correct: false, because: 'The focus stays in the field. What moves is the state `active`.' },
    ] },
    { id: 'guests', kind: 'spot-bug', objective: 1, prompt: '`Guests` writes each key to the console, and the arrow keys no longer change the number. Which line is the reason?', sample: 'question-keys.tsx', line: 12, because: '`rest` contains the `onKeyDown` of the page. It comes after the one of the part and replaces it. The part should take it out of the props, and call both.' },
    { id: 'done', kind: 'boolean', objective: 1, prompt: 'With parts from a headless library, a page is accessible without any more work.', answer: false, because: 'Roles, keys and focus are done. The name of the field, enough contrast, and a look that shows what is active can only come from the page.' },
    { id: 'class', kind: 'scenario', objective: 2, prompt: 'A form asks for the size of a T-shirt: S, M, L or XL. What do you use?', options: [
      { text: 'A `<select>`, or four radio buttons', correct: true, because: 'The browser brings the keys, the names and the form. Radio buttons can look like anything, because their labels are yours.' },
      { text: 'A headless list from a library', correct: false, because: 'It works, but it is more code for something that the browser does already.' },
      { text: 'Four `<div>` elements with a click handler', correct: false, because: 'They look right, and the keyboard cannot reach them.' },
      { text: 'The finished size picker of another shop', correct: false, because: 'It brings that shop’s look, and you would have to fight it.' },
    ] },
    { id: 'shapes', kind: 'scenario', objective: 2, prompt: 'Three pages sort and filter hotels. One draws a table, one draws cards, and one puts points on a map. What should they share?', options: [
      { text: 'A hook that returns the hotels to show, with functions to sort and filter', correct: true, because: 'The pages have no element in common. A hook shares the behaviour, and leaves the drawing to each.' },
      { text: 'A `HotelList` with a prop `view` for the three pages', correct: false, because: 'Then one component knows a table, cards and a map, and the fourth page needs another value.' },
      { text: 'Headless parts: a table, rows and cells', correct: false, because: 'A map has no rows. Parts help when the structure is the same.' },
      { text: 'Nothing. Each page is too different', correct: false, because: 'Sorting and filtering are the same on all three, and should be repaired in one place.' },
    ] },
    { id: 'dress', kind: 'scenario', objective: 2, prompt: 'Your product uses the headless parts on 14 pages, each with its own classes. The designers change how an active option looks. What would have made this easy?', options: [
      { text: 'One component of your product that dresses the parts, used by all 14 pages', correct: true, because: 'The looks would be in one place. The library stays headless, and the product has one look.' },
      { text: 'Putting the look into the headless parts', correct: false, because: 'Then the parts have a look again, and the next product has to fight it.' },
      { text: 'A prop `activeColor` on `Option`', correct: false, because: 'All 14 pages would still have to change the value, and the next wish needs another prop.' },
      { text: 'Finished components instead of headless ones', correct: false, because: 'They would bring a look that your designers did not make.' },
    ] },
  ],

  challenge: {
    title: 'Take the looks out of a menu', kind: 'refactor', objective: 1,
    brief: '`OldMenu` belongs to a booking page. It has every key right, but it also has a border, three dots and English words. The phone version needs other looks, and a heading between the items. Move its behaviour into four parts without looks.',
    instructions: [
      '`Menu` shares the state, `MenuButton` opens and closes, `MenuList` is the menu, and `MenuItem` is a choice in it.',
      'Everything that works in `OldMenu` still works: the arrow keys, Escape, and the focus that goes back to the button.',
      'The parts bring no class, no style and no text. `MenuList` gets its name from the page.',
      'Every prop of the page reaches its element. When the page gives an `onClick`, it is called as well.',
      'The page can put headings and its own components between the items, and two menus do not affect each other.',
      'Build the menu of `App` from the parts, with looks of your own. The checks use menus of their own, so look at this part yourself.',
    ],
    hints: [
      'Go through `OldMenu` line by line. Is this what it does, or how it looks? Only the first kind moves.',
      '`Menu` holds `open`, and shares it in a context with what can happen: `toggle` and `close`. For `close`, it also has to know which button had the focus.',
      'The code for the arrow keys can stay as it is, in `MenuList`. It finds the items in its own element at any depth, so headings and wrappers do not matter.',
      'In `MenuButton`, write `{ onClick, ...rest }`, put `{...rest}` on the button, and then `onClick={(event) => { onClick?.(event); toggle(event.currentTarget) }}`. `MenuItem` works in the same way.',
    ],
    starter: ['challenge/starter/menu.tsx', 'challenge/starter/app.tsx', 'challenge/starter/old-menu.tsx'],
    solution: ['challenge/solution/menu.tsx'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'Nearly every line comes from `OldMenu`. The state moved to `Menu`, and the keys to `MenuList`. What stayed behind is the border, the dots and the words.' },
      { type: 'code', sample: 'challenge/solution/menu.tsx', marks: [12, 19] },
      { type: 'prose', text: 'Each part does the same three things: it passes on the props of the page, it adds its role and its state, and it calls the page’s handler before its own.' },
      { type: 'code', sample: 'challenge/solution/menu.tsx', marks: [21, 29] },
    ],
  },

  references: [
    { title: 'WAI-ARIA: Combobox pattern', url: 'https://www.w3.org/WAI/ARIA/apg/patterns/combobox/' },
    { title: 'WAI-ARIA: Menu button pattern', url: 'https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/' },
    { title: 'Radix UI: Styling', url: 'https://www.radix-ui.com/primitives/docs/guides/styling' },
    { title: 'React: Passing data deeply with context', url: 'https://react.dev/learn/passing-data-deeply-with-context' },
  ],
}
