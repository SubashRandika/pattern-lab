import type { Lesson } from '@/content/schema'

export const lesson: Lesson = {
  id: 'testing-components',
  cast: { frame: ['test'], square: ['SignUp'], ring: ['screen'], circle: ['user'], triangle: ['save'], bar: ['render'] },

  recap: {
    idea: 'Test a component as a person uses it: find its parts by role and label, act on them, and check what the page says.',
    sample: 'recap.tsx',
    use: ['A component has rules that people rely on: what it asks for, refuses, says and sends', 'You are about to change code, and want to know that it still works'],
    avoid: ['You would check class names, state or anything else that nobody sees. The test then breaks when nothing is broken', 'You want to know how the page looks. jsdom has no layout'],
    remember: [
      'Put `await` before everything that `user` does.',
      '`getBy` throws when it finds nothing. Use `queryBy` to check that something is not there.',
      'Give every `test` its own page and its own values.',
      'Break the component once, and see the `test` fail.',
    ],
  },

  discover: [
    { type: 'prose', text: 'You look after the website of a swimming pool. Parents sign children up for courses there, and the page has a test. It was written by looking at the code: which class each part has, and which one appears at the end.' },
    { type: 'evolution', steps: [
      { label: '1. The page', note: 'Type a name, click Sign up, and the message appears. Now try it with the keyboard only. **The Tab key never reaches Sign up**, because it is a `<div>`. A screen reader reads plain text there, and a field without a name.', sample: 'sign-up-1.tsx', marks: [9, 11] },
      { label: '2. Its test', note: '**The test passes.** It finds the `<div>` by its class and clicks it, which some parents cannot do. Then the designer renames `btn-blue` to `btn-primary`. The page works as before, and **the test fails**.', sample: 'sign-up-1.test.tsx', marks: [7, 9] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**It fails when nothing is broken.** After a new look, every test of the site has to be repaired, and people stop reading what the tests say.',
      '**It passes when something is broken.** The test knows the class of the button, so it never notices that the button is not one.',
      '**It cannot tell you what the page should do.** “An element has the class message-ok” is not something a parent would ask for.',
    ] },
    { type: 'prose', text: 'You need tests that use the page as a parent does, and that fail when a parent would be stuck.' },
  ],

  concept: [
    { type: 'prose', text: 'A component test does three things. It calls `render` to put the component on a page, acts on it with `user`, and checks what the page says. It knows only what a person knows: the names of the fields, the words on the button, the message at the end.' },
    { type: 'heading', text: 'Three tools' },
    { type: 'list', items: [
      '**Vitest** finds the tests, runs them and compares values with `expect`.',
      '**Testing Library** puts the component on a page, and finds its parts. Its package user-event types and clicks.',
      '**jsdom** is the page: a browser’s elements and events, written in JavaScript, without a window.',
    ] },
    { type: 'heading', text: 'Find it as a person would' },
    { type: 'list', items: [
      '**By role**, for buttons, links, headings and messages: `getByRole(\'button\', { name: \'Sign up\' })`. It also proves that a screen reader can find it.',
      '**By label**, for fields: `getByLabelText(\'Age\')`. It also proves that the field has a label.',
      '**By text**, for other words: `getByText(\'Beginners is full.\')`.',
    ] },
    { type: 'prose', text: 'Start at the top of this list. When no role, label or text fits, a `data-testid` attribute with `getByTestId` is the last resort: people cannot see it, so it proves nothing about them.' },
    { type: 'heading', text: 'Three ways to ask' },
    { type: 'table', head: ['Query', 'Nothing found', 'Use it for'], rows: [
      ['`getBy…`', 'Throws', 'What must be there now'],
      ['`queryBy…`', 'Gives `null`', 'What must not be there'],
      ['`findBy…`', 'Waits, then throws', 'What appears a moment later'],
    ] },
    { type: 'prose', text: '`getBy` also throws when it finds two. That is useful: with two Add buttons, a person needs more than “Add” to choose as well.' },
    { type: 'heading', text: 'Act as a person would' },
    { type: 'prose', text: 'user-event sends what a browser sends: typing three letters presses three keys. It respects `maxLength`, does nothing on a disabled button, and refuses to click an element that takes no clicks. Each action takes a moment, so it returns a promise. **Always `await` it.**' },
    { type: 'heading', text: 'A new page for every test' },
    { type: 'prose', text: 'A test must give the same result alone, in any order, and after any other. So each `test` renders its own component with its own values, and the page is emptied afterwards. Testing Library empties it by itself only when Vitest’s `globals` setting is on. The implementation shows the file that does it otherwise.' },
    { type: 'heading', text: 'What act is' },
    { type: 'prose', text: 'React does not change the page the moment state is set. `act`, from React, runs some code and then finishes all the work that React has waiting. `render` and user-event already do this for you. You need it only when a test changes state itself, for example by calling a function that the component handed out.' },
    { type: 'callout', title: '“Not wrapped in act(…)”', text: 'React writes this warning when state changes and nobody waits for it, and only where `IS_REACT_ACT_ENVIRONMENT` is set. Testing Library sets it when Vitest’s `globals` are on. The usual cause is a missing `await`, not a missing `act`.' },
    { type: 'heading', text: 'What to test' },
    { type: 'list', items: [
      '**Yes:** each rule that someone could ask for. A swimmer can sign up. A missing age is asked for. A full course takes nobody.',
      '**No:** the state of a component, how often it renders, or its class names. No parent would notice them.',
      '**Not here:** how the page looks. jsdom has no layout, so a message hidden behind a picture still counts as visible.',
    ] },
    { type: 'heading', text: 'What it costs' },
    { type: 'list', items: [
      '**It finds out early** that a change broke a rule, and the test’s name says which.',
      '**It is code to look after.** A test for every small detail makes every change slower. Test the rules, not the lines.',
      '**It is not a real browser.** It is quicker than one, and it can miss what only a real one does.',
    ] },
    { type: 'callout', title: 'Pattern or practice?', text: 'Testing is an **engineering practice**. React brings only `act`. Vitest, Testing Library and jsdom are separate packages.' },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Events** explains what a click and a key do in React.',
      '**Building Forms** explains the labels and the messages that these tests look for.',
      '**Keyboard and Focus** makes a page work without a mouse, which queries by role help to prove.',
    ] },
  ],

  implementation: [
    {
      stage: 'basic', title: 'A component that is easy to test', sample: 'sign-up.tsx',
      notes: [
        { lines: [5, 5], text: '`SignUp` takes the course and `save` as props. It does not load the one or send the other itself, so a test can hand it any course, and see what would be sent.' },
        { lines: [10, 10], text: 'A rule that is hard to reach on the real site, because a course must fill up first. A test needs only `places: 0`.' },
        { lines: [26, 29], text: 'Real labels, a real button and a message with a role. Parents need them, and the tests find the page by them.' },
      ],
    },
    {
      stage: 'improved', title: 'Do what a parent does', sample: 'sign-up.test.tsx',
      notes: [
        { lines: [7, 9], text: 'Everything the test uses is made inside it. `vi.fn()` makes a function that remembers its calls.' },
        { lines: [11, 13], text: 'Type, type, click, each with `await`. If a label goes missing or the button becomes a `<div>`, the test stops here and says what it could not find.' },
        { lines: [15, 15], text: 'What the parent sees.' },
        { lines: [16, 16], text: 'What leaves the component. The age is a number by now, which the page alone would not show.' },
      ],
    },
    {
      stage: 'recommended', title: 'One test for each rule', sample: 'rules.test.tsx',
      notes: [
        { lines: [6, 6], text: 'The name is the rule. When the test fails, the name already says what is broken.' },
        { lines: [14, 15], text: 'Check both halves: the parent is told, and nothing is saved.' },
        { lines: [18, 19], text: 'No `user` here. This rule is about what the page shows from the start.' },
        { lines: [21, 21], text: 'First check something that is there. On an empty page the next line would pass too.' },
        { lines: [22, 22], text: '`queryByRole` gives `null` when there is no button. `getByRole` would throw before `expect` could look.' },
      ],
    },
    {
      stage: 'real-world', title: 'The file that prepares every test', sample: 'setup.ts',
      notes: [
        { lines: [1, 1], text: 'Vitest runs this file before each test file.' },
        { lines: [2, 2], text: 'Adds checks for pages, such as `toBeVisible` and `toHaveTextContent`, and their types.' },
        { lines: [6, 6], text: 'Empties the page after each test. With `globals: true` Testing Library does this by itself. Without it and without this line, the next test also finds the last one’s button.' },
      ],
    },
  ],

  mistakes: [
    { title: 'A click that nobody waits for', kind: 'implementation', wrong: 'mistake-await-wrong.tsx', right: 'mistake-await-right.tsx', why: 'The test looks at `saved` before the click has happened, so the list is always empty. Take the age check out of `SignUp`, and this test still passes. With `await`, it fails, as it should. Break the component once for every new test, and you find such tests at once.' },
    { title: 'Setting a value where a person types', kind: 'assumption', wrong: 'mistake-fire-wrong.tsx', right: 'mistake-fire-right.tsx', why: '`fireEvent.change` puts the whole text into the field and sends one event. Give the field `maxLength={10}` by mistake, and nobody can type Maximiliana Rose, but this test still passes. `user.type` presses a key for every letter, and stops where a person would.' },
    { title: 'Tests that share a list', kind: 'maintainability', wrong: 'mistake-shared-wrong.tsx', right: 'mistake-shared-right.tsx', why: 'Nothing is wrong with the page, and the second test fails: Mia, from the first test, is still in `saved`. Run alone, it passes. Make a new list and a new page for each test. When several tests begin alike, give them a small function, such as `open`.' },
  ],

  assessment: [
    { id: 'div', kind: 'predict', objective: 0, prompt: 'What happens when this test runs?', sample: 'question-div.tsx', options: [
      { text: 'It fails, because there is no element with the role `button`', correct: true, because: 'A `<div>` with `onClick` has no role. The test found a real problem: the keyboard cannot reach it either.' },
      { text: 'It passes, because the `<div>` has an `onClick`', correct: false, because: 'A role comes from the kind of element, or from a `role` attribute, and not from its handlers.' },
      { text: 'It passes, because the class is `button`', correct: false, because: 'Queries by role do not look at classes.' },
      { text: 'It fails, because `onLeave` was not called', correct: false, because: 'The test does not check `onLeave`. It stops earlier, at the query.' },
    ] },
    { id: 'field', kind: 'identify', objective: 0, prompt: 'Which line finds the field, and also proves that it has a label?', options: [
      { text: '`screen.getByLabelText(\'Age\')`', correct: true, because: 'It finds the field through its label, so it throws when the label is missing or belongs to another field.' },
      { text: '`container.querySelector(\'input[name="age"]\')`', correct: false, because: 'It finds the field with or without a label. Nobody who uses the page sees `name`.' },
      { text: '`screen.getByTestId(\'age\')`', correct: false, because: 'A test id is there for the test only, and proves nothing about the label.' },
      { text: '`screen.getByText(\'Age\')`', correct: false, because: 'This finds the element that holds the word, which is the label and not the field.' },
    ] },
    { id: 'absent', kind: 'single', objective: 0, prompt: 'A test must check that a page shows no alert. Which line does that?', options: [
      { text: '`expect(screen.queryByRole(\'alert\')).not.toBeInTheDocument()`', correct: true, because: '`queryBy` gives `null` when it finds nothing, and `expect` can check that.' },
      { text: '`expect(screen.getByRole(\'alert\')).not.toBeInTheDocument()`', correct: false, because: 'With no alert, `getByRole` throws before `expect` runs, so the test fails on a good page.' },
      { text: '`expect(await screen.findByRole(\'alert\')).toBeNull()`', correct: false, because: '`findBy` waits for the alert, and throws when it does not come.' },
      { text: '`screen.queryByRole(\'alert\')`', correct: false, because: 'It looks, and checks nothing. The test passes with an alert too.' },
    ] },
    { id: 'await', kind: 'boolean', objective: 1, prompt: 'After `user.click(button)` without `await`, the next line of the test already sees the changed page.', answer: false, because: 'user-event works in steps and returns a promise. Until you `await` it, the click may not have happened.' },
    { id: 'spot', kind: 'spot-bug', objective: 2, prompt: 'Someone removes the age check, and this test still passes. Which line is to blame?', sample: 'question-spot.tsx', line: 13, because: '`expect(…)` alone checks nothing. It needs a matcher, such as `.toBeVisible()`. With `getByRole` in place of `queryByRole`, the line would at least throw when there is no alert.' },
    { id: 'act', kind: 'scenario', objective: 1, prompt: 'A colleague puts every `render` and every `user.click` inside `act`, “to be safe”. What do you say?', options: [
      { text: 'Take it out: both already use `act`', correct: true, because: 'Testing Library does it for you. Keep `act` for a test that changes state itself.' },
      { text: 'Keep it: React needs it around everything', correct: false, because: 'React does need it, and Testing Library already provides it.' },
      { text: 'Keep it, and leave out `await`', correct: false, because: 'Then the test goes on before the click has happened.' },
      { text: 'Use `act` in the component instead', correct: false, because: '`act` is for tests. A component never calls it.' },
    ] },
    { id: 'props', kind: 'scenario', objective: 2, prompt: '`SignUp` loads its course from the server and sends the swimmer there. You want to test that a full course takes nobody. What makes that easiest?', options: [
      { text: 'Let `SignUp` take the course and `save` as props, and let the page around it load and send', correct: true, because: 'The test hands over a full course in one line. The page keeps the talk with the server in one place.' },
      { text: 'Fill the course on the test server before every test', correct: false, because: 'The test then depends on a server, and on every other test that uses the course.' },
      { text: 'Export the `useState` setters of `SignUp`, and call them from the test', correct: false, because: 'The test then knows the inside of the component, and breaks when that changes.' },
      { text: 'Add a prop `isTest` that shows the full course', correct: false, because: 'You would test a branch that no parent ever sees.' },
    ] },
    { id: 'layout', kind: 'boolean', objective: 2, prompt: 'A test in jsdom fails when a picture covers the message that the parent should read.', answer: false, because: 'jsdom has no layout: every element measures zero. `toBeVisible` looks at styles such as `display: none`, and not at what covers what.' },
  ],

  references: [
    { title: 'Testing Library: Guiding Principles', url: 'https://testing-library.com/docs/guiding-principles' },
    { title: 'Testing Library: About Queries', url: 'https://testing-library.com/docs/queries/about' },
    { title: 'Testing Library: user-event', url: 'https://testing-library.com/docs/user-event/intro' },
    { title: 'React Testing Library: Setup', url: 'https://testing-library.com/docs/react-testing-library/setup' },
    { title: 'React: act', url: 'https://react.dev/reference/react/act' },
    { title: 'Vitest: Getting Started', url: 'https://vitest.dev/guide/' },
  ],
}
