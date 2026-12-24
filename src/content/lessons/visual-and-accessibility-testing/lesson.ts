import type { Lesson } from '@/content/schema'

export const lesson: Lesson = {
  id: 'visual-and-accessibility-testing',
  cast: { frame: ['browser'], square: ['BoxOffice'], circle: ['Pay'], triangle: ['Notice'], ring: ['picture'], bar: ['axe'] },

  recap: {
    idea: 'Look at the page in a real browser: click it, use its keys, compare one part with an approved picture, and let a tool look for accessibility faults.',
    sample: 'recap.spec.ts',
    use: ['A part must not break: paying, signing in, a component that many pages share', 'You change CSS that reaches many pages'],
    avoid: ['The question is about a rule. A test without a browser is faster', 'The page still changes every day'],
    remember: [
      'jsdom has no layout. Nothing is covered there.',
      'A tool finds some faults. Try the keys, and listen to the page.',
      'Take pictures of small parts, and hide what changes.',
      'Look at a new picture before you accept it.',
    ],
  },

  discover: [
    { type: 'prose', text: 'A theatre sells its seats online. `BoxOffice` has a button, `Pay`, and below it is a `Notice` about tonight. Its test clicks the button and reads the answer. One Friday, nobody buys a ticket.' },
    { type: 'evolution', steps: [
      { label: '1. One line of CSS', note: 'A designer wanted the notice to be as wide as the page, and wrote `inset: 0`. That stretches it to all four sides. **It now covers the whole page**, and every click lands on it.', sample: 'notice-1.tsx', marks: [4, 4] },
      { label: '2. The test that passed', note: 'It finds the button, sees that it is visible, clicks it, and reads that the seat is booked. **It passes, with the notice on top.** It runs in jsdom, where nothing has a place or a size, so nothing can cover anything.', sample: 'box-office-1.test.tsx', marks: [9, 11] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**CSS reaches far.** One line in a shared file changes pages that nobody opens that day.',
      '**“It looks right” is hard to write down.** You cannot list every colour and distance in a test.',
      '**Some people meet other faults.** A pale text, or a button that the Tab key never reaches, stops them and not you.',
    ] },
    { type: 'prose', text: 'These faults exist only where the page is drawn. So how do you test what a page looks like, and whether everybody can use it?' },
  ],

  concept: [
    { type: 'prose', text: 'Let a real `browser` open the page. Playwright starts one, and does what a person would do. Four kinds of check each see something else.' },
    { type: 'table', head: ['Check', 'It finds'], rows: [
      ['A click', 'What is covered, moving or switched off'],
      ['A `picture`', 'Whatever looks different from last time'],
      ['`axe`', 'Accessibility faults that a rule can describe'],
      ['The keys', 'What cannot be reached or used without a mouse'],
    ] },
    { type: 'heading', text: 'A click that can fail' },
    { type: 'prose', text: 'Before Playwright clicks, it looks whether the point belongs to the button. If the `Notice` is on top, it waits, tries again, and then fails with the name of the element in the way. `toBeVisible` alone does not help: a covered button still counts as visible.' },
    { type: 'heading', text: 'A picture to compare with' },
    { type: 'prose', text: '`toHaveScreenshot` takes a `picture` and compares it with the one that is saved beside the test. The first time there is none: it saves one, and the test fails, so that you look at it. After that, it fails when enough pixels differ.' },
    { type: 'list', items: [
      '**A failure is a question, not a fault.** Did you want this change? If so, run Playwright with `--update-snapshots`, look at the new picture, and commit it with the change.',
      '**Take small parts.** A picture of one button fails when the button changes. One of the whole page fails for every reason.',
      '**Hide what changes by itself**, such as a time, with `mask`. Playwright stops CSS animations for you.',
      '**Make all pictures in one place.** Each system draws letters a little differently, so Playwright saves pictures for each system apart. Most teams let one kind of machine make and compare them.',
      '**It allows small differences.** One step of blue, from `#1f5fd6` to `#1f5fd7`, passes.',
    ] },
    { type: 'heading', text: 'What axe can tell' },
    { type: 'prose', text: '`axe` is a tool with rules for accessibility. It is quick, and it never forgets one. But it knows nothing about what your page means.' },
    { type: 'table', head: ['It finds', 'It misses'], rows: [
      ['A field without a name', 'A name that is wrong for the field'],
      ['A picture without `alt`', 'A picture whose `alt` is `IMG_0042.png`'],
      ['Text that is too pale', 'A `<div>` that people should click'],
      ['A role that does not exist', 'A focus that cannot be seen'],
    ] },
    { type: 'list', items: [
      '**Read `incomplete` too.** There it puts what it cannot decide, such as text over a colour that changes. `violations` alone does not show it.',
      '**Colours need a browser.** In jsdom, contrast always ends in `incomplete`.',
      '**Then try it yourself**: with the keyboard, at 320 pixels wide, and with a screen reader. No tool replaces that.',
    ] },
    { type: 'heading', text: 'A story for each state' },
    { type: 'prose', text: 'To check the button when everything is sold out, you need a page that is sold out. Storybook keeps such states: a **story** is a component with chosen props. You can open each one in the browser, and take its picture. A story with a `play` function also clicks and checks, so it is a test.' },
    { type: 'heading', text: 'What it costs' },
    { type: 'list', items: [
      '**Browser tests are slower**, and need the page to run. Keep them for what only a browser can show.',
      '**Pictures need care.** Somebody has to look at each change. If people accept them unseen, they are worth nothing.',
    ] },
    { type: 'callout', title: 'Pattern or practice?', text: 'Testing is an **engineering practice**. Playwright, axe and Storybook are separate tools, and React has no part in them.' },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Testing Components** tests behaviour without a browser, by role and label.',
      '**Keyboard and Focus** explains what each key should do.',
    ] },
  ],

  implementation: [
    {
      stage: 'basic', title: 'Click it where it is drawn', sample: 'pay.spec.ts',
      notes: [
        { lines: [4, 4], text: 'The page runs, as it does for a visitor. `baseURL` in the settings of Playwright says where.' },
        { lines: [5, 5], text: 'The same query as in other tests. But this click fails when the `Notice` is on top of `Pay`.' },
        { lines: [6, 6], text: 'Playwright’s `expect` waits until the text is there. Do not forget its `await`.' },
        { lines: [10, 15], text: 'On a screen 320 pixels wide, nobody should have to scroll sideways. A part that is too wide makes `extra` more than zero.' },
      ],
    },
    {
      stage: 'improved', title: 'Rules, and real keys', sample: 'access.spec.ts',
      notes: [
        { lines: [6, 7], text: '`axe` looks at the page as it is now. To check a dialog, open it first.' },
        { lines: [8, 8], text: 'An empty list. When it is not, the failure shows the rule and the element.' },
        { lines: [9, 9], text: 'What `axe` could not decide. Here nothing is left. If something is, look at it once, and name it in the test.' },
        { lines: [14, 17], text: 'Tab, and `Pay` has the focus. Enter, and the seat is booked. A `<div>` would fail here.' },
      ],
    },
    {
      stage: 'recommended', title: 'Pictures of what matters', sample: 'picture.spec.ts',
      notes: [
        { lines: [6, 6], text: 'A `picture` of the button only. A new text beside it changes nothing here.' },
        { lines: [10, 12], text: 'The same button in its other state. Such states are easily forgotten when colours change.' },
        { lines: [17, 19], text: 'One picture of the whole page finds what has moved. The number of seats is hidden, because it changes with every sale.' },
      ],
    },
    {
      stage: 'real-world', title: 'Stories that are tests', sample: 'box-office.stories.tsx',
      notes: [
        { lines: [5, 8], text: 'What all stories share: the component, and the props they begin with. In your project, take the types from the package for your setup, such as `@storybook/react-vite`.' },
        { lines: [13, 15], text: 'Two states, each with a name. Nobody has to sell every seat to see the second.' },
        { lines: [18, 22], text: '`play` runs when the story is opened. It clicks, and it checks.' },
      ],
    },
  ],

  mistakes: [
    { title: 'The tool found nothing, so it is accessible', kind: 'accessibility', wrong: 'mistake-axe-wrong.spec.ts', right: 'mistake-axe-right.spec.ts', why: 'Make `Pay` a `<div>`. It looks the same, the Tab key goes past it, and `axe` says nothing: to a tool, it is a piece of text. The first test still passes. The second one also uses the key, and looks for a button.' },
    { title: 'One picture of everything', kind: 'maintainability', wrong: 'mistake-page-wrong.spec.ts', right: 'mistake-page-right.spec.ts', why: 'One seat is sold, “12 seats left” becomes “11 seats left”, and the first test fails, though the button is as before. Soon people accept each new picture without looking. Take a picture of what the test is about.' },
    { title: 'A tolerance that lets faults through', kind: 'implementation', wrong: 'mistake-loose-wrong.spec.ts', right: 'mistake-loose-right.spec.ts', why: 'To keep the number of seats from failing the test, somebody allowed 5% of the pixels to differ. Now the button turns red, and the test passes: a button is far less than 5% of a page. Hide the part that changes, and stay strict about the rest.' },
  ],

  assessment: [
    { id: 'covered', kind: 'predict', objective: 0, prompt: 'This test runs in jsdom. What happens?', sample: 'question-covered.test.tsx', options: [
      { text: 'It passes, though nobody could click the button', correct: true, because: 'jsdom does not draw the page. It does not know that the white layer is on top.' },
      { text: 'It fails, because the layer gets the click', correct: false, because: 'That is what a real browser does. jsdom gives the click to the button that the test names.' },
      { text: 'It fails, because `getByRole` does not find a covered button', correct: false, because: 'A covered button is still in the page, with its role and name.' },
      { text: 'It passes, because the layer lets clicks through', correct: false, because: 'It would need `pointer-events: none` for that. In a browser, this layer takes the click.' },
    ] },
    { id: 'first', kind: 'boolean', objective: 1, prompt: 'The first run of a test with `toHaveScreenshot` passes, because there is nothing to compare with.', answer: false, because: 'It saves the picture and fails, so that somebody looks at it. The next run compares with it.' },
    { id: 'finds', kind: 'identify', objective: 2, prompt: 'Which of these faults does `axe` find by itself?', options: [
      { text: 'A field that has no name', correct: true, because: 'A rule can describe that: every field needs a name.' },
      { text: 'A picture of the stage whose `alt` says `IMG_0042.png`', correct: false, because: 'It has a text, so the rule is content. Only a person sees that it says nothing.' },
      { text: 'A `<div>` with a click handler', correct: false, because: 'The tool does not know that people should click it.' },
      { text: 'A focus ring that has been switched off', correct: false, because: 'Press Tab yourself, or take a picture while the button has the focus.' },
    ] },
    { id: 'spot', kind: 'spot-bug', objective: 1, prompt: 'The page shows how many seats are left. This test fails several times a day, though nothing is broken. Which line should hide that number?', sample: 'question-spot.spec.ts', line: 7, because: 'The picture includes the number, which changes with every sale. Add `{ mask: [page.getByText(\'seats left\')] }`, or take a picture of a smaller part.' },
    { id: 'wanted', kind: 'scenario', objective: 1, prompt: 'You make all buttons darker, as agreed. Nine picture tests fail. What now?', options: [
      { text: 'Look at the nine new pictures, then accept them together with the change', correct: true, because: 'They show exactly what your change does, also in places you had not thought of.' },
      { text: 'Accept all pictures at once with `--update-snapshots`, and go on', correct: false, because: 'If one of the nine shows a text that nobody can read, you have just approved it.' },
      { text: 'Raise the tolerance until they pass', correct: false, because: 'Then the next fault passes too.' },
      { text: 'Delete the tests: they fail when nothing is broken', correct: false, because: 'They asked a question: is this what you wanted? This time it is.' },
    ] },
    { id: 'machines', kind: 'scenario', objective: 1, prompt: 'Your pictures were made on a Mac. On the build server, which runs Linux, every picture test fails. What do you do?', options: [
      { text: 'Make and compare all pictures on one kind of machine, such as the build server', correct: true, because: 'Systems draw letters differently. With one system, a difference means a change of the page.' },
      { text: 'Allow more pixels to differ', correct: false, because: 'Enough to hide the letters of another system is enough to hide a fault.' },
      { text: 'Run these tests on the Mac only, before each release', correct: false, because: 'Then they are forgotten, and everybody with another computer is left out.' },
      { text: 'Use jsdom for the pictures', correct: false, because: 'jsdom draws nothing.' },
    ] },
    { id: 'incomplete', kind: 'single', objective: 2, prompt: '`axe` returns no `violations`, and one entry in `incomplete`. What does that mean?', options: [
      { text: 'It could not decide one thing, and a person has to look', correct: true, because: 'For example, a text over a picture: it cannot say whether the text can be read.' },
      { text: 'The page has no faults', correct: false, because: 'There may be one, and it tells you where to look.' },
      { text: 'It stopped too early', correct: false, because: 'It has finished. This is a result.' },
      { text: 'One rule is switched off', correct: false, because: 'A rule that is off is not in the results as `incomplete`.' },
    ] },
    { id: 'states', kind: 'scenario', objective: 0, prompt: 'A designer wants to see `BoxOffice` when it is sold out, when one seat is left, and after booking. How do you help?', options: [
      { text: 'Write a story for each state', correct: true, because: 'Each can be opened at any time, and the same stories serve for tests and pictures.' },
      { text: 'Explain how to buy all the seats on the test server', correct: false, because: 'It takes long, and somebody has to put the seats back.' },
      { text: 'Send three screenshots', correct: false, because: 'They are out of date with the next change.' },
      { text: 'Add buttons to the real page that switch its state', correct: false, because: 'Visitors would get code that is meant for the team.' },
    ] },
  ],

  references: [
    { title: 'Playwright: Visual comparisons', url: 'https://playwright.dev/docs/test-snapshots' },
    { title: 'Playwright: Accessibility testing', url: 'https://playwright.dev/docs/accessibility-testing' },
    { title: 'Playwright: Actionability', url: 'https://playwright.dev/docs/actionability' },
    { title: 'Storybook: Interaction tests', url: 'https://storybook.js.org/docs/writing-tests/interaction-testing' },
    { title: 'W3C: Easy Checks for accessibility', url: 'https://www.w3.org/WAI/test-evaluate/preliminary/' },
  ],
}
