import type { Lesson } from '@/content/schema'

export const lesson: Lesson = {
  id: 'testing-strategy',
  cast: { frame: ['test'], square: ['BookLane'], circle: ['server'], triangle: ['priceOf'], ring: ['Booking'], bar: ['makeBooking'] },

  recap: {
    idea: 'List what can go wrong, and catch each fault with the cheapest test that can see it.',
    sample: 'recap.contract.ts',
    use: ['You start to test an app, or its tests have become slow', 'The tests are green, and the app is broken'],
    avoid: ['You want one fixed share of each kind of test. No number fits every app'],
    remember: [
      'A rule: test the function, with every edge.',
      'A page: test it with a server in the test.',
      'Two sides: one schema, checked against the real server.',
      'The whole: a few journeys, for what must never break.',
      'A new fault: write the test that fails, then repair it.',
    ],
  },

  discover: [
    { type: 'prose', text: 'A bowling alley takes bookings online. The app has 400 tests, and all are green. On Friday the `server` gets a new version. On Saturday nobody books, and the phone does not stop.' },
    { type: 'evolution', steps: [
      { label: '1. The page', note: 'It sends the booking, and shows the lane and the price. `as Booking` tells TypeScript what the answer looks like, but **nobody checks whether it is true**. Since Friday the server says `priceCents` and no longer `price`. The page reads “Pay €NaN”.', sample: 'book-lane-1.tsx', marks: [10, 10] },
      { label: '2. Its test', note: 'It is a good test: it clicks, waits, and reads what a visitor reads. But the answer is one that somebody wrote by hand last year. **It still says `price`, so the test still passes.** The other 399 do the same.', sample: 'book-lane-1.test.tsx', marks: [8, 11] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**Every test looks at one part.** A fault between two parts belongs to neither.',
      '**More tests of the same kind do not help.** 400 or 4,000: none of them asks the server.',
      '**A test of everything is slow.** If each question needs the whole app, people wait, and then stop running the tests.',
    ] },
    { type: 'prose', text: 'So the question is not how many tests you have. Which faults can happen here, and which test would see each of them?' },
  ],

  concept: [
    { type: 'prose', text: 'Start with a list of what can go wrong, not with a list of files. For each fault, choose the cheapest `test` that sees it. Cheap means fast, and easy to understand when it fails.' },
    { type: 'table', head: ['What can go wrong', 'The cheapest check that sees it'], rows: [
      ['A word is misspelt, a prop is missing', 'TypeScript and the linter. No test'],
      ['A rule is wrong, such as `priceOf`', 'A test of the function'],
      ['`BookLane` does not show the lane, or hides an error', 'A test of the page, with a server in the test'],
      ['The real `server` answers something else', 'A check of the agreement'],
      ['The parts do not fit together', 'A journey through the whole app'],
      ['Something is covered, or cannot be read', 'A real browser, with a click or a picture'],
    ] },
    { type: 'heading', text: 'One description of a booking' },
    { type: 'prose', text: 'A schema describes the data in code that runs. Here it is written with Zod. TypeScript takes its type from the schema, and `parse` compares a real answer with it.' },
    { type: 'code', sample: 'booking.ts', marks: [18, 18] },
    { type: 'list', items: [
      '**The page** no longer shows €NaN. If `price` is missing, `parse` throws an error that names it, and the visitor reads what to do.',
      '**A check of the agreement**, also called a **contract test**, sends a request to a real server and parses the answer. It fails on Friday, before the new version goes out.',
      '**A new field does no harm.** `z.object` leaves out what it does not know. A field that is renamed, removed or of another kind is refused.',
    ] },
    { type: 'prose', text: 'If the page and the server are both TypeScript and live in one repository, let both use the same schema. Then the type check already finds most of this.' },
    { type: 'heading', text: 'Test data from one place' },
    { type: 'prose', text: 'Many tests need a `Booking`, and most do not care which. `makeBooking` gives a usual one. A test names only what matters to it, as in `makeBooking({ players: 1 })`.' },
    { type: 'code', sample: 'make-booking.ts', marks: [4, 6] },
    { type: 'prose', text: 'Its type comes from the schema. When the schema gets a new field, TypeScript complains here, once, and not in 80 tests. Give back a new object each time, so that no test changes the data of another.' },
    { type: 'heading', text: 'A journey through the whole app' },
    { type: 'prose', text: 'One browser, the real page, a real server and a real database, and nothing pretended. People call it an **end-to-end test**. It sees faults that no other test sees, such as a wrong address or a missing setting. It is also the slowest, and when it fails, it does not say where. Write one for each thing that must never break: booking, paying, signing in.' },
    { type: 'heading', text: 'How many of each?' },
    { type: 'prose', text: 'You may have seen a drawing of a pyramid, with many small tests below and a few journeys on top, or of a trophy, with most tests in the middle. Both say that tests of the whole app should be few. Neither knows your app. One with many rules needs many small tests. One that mostly shows data from a server needs more tests of pages.' },
    { type: 'heading', text: 'What needs no test' },
    { type: 'list', items: [
      '**What React or a library does.** They have tests of their own.',
      '**How a component works inside**, such as the name of its state. The test would fail when you tidy up.',
      '**What another test already sees.** When two tests always fail together, keep the cheaper one.',
    ] },
    { type: 'heading', text: 'What it costs' },
    { type: 'list', items: [
      '**The agreement needs a running server**, with data that a test may change. Never use the real one of your visitors.',
      '**The list gets old.** Each fault that reaches a visitor shows a line that is missing. Write the test that fails, then repair the fault.',
    ] },
    { type: 'callout', title: 'Pattern or practice?', text: 'Testing is an **engineering practice**, and choosing tests is a part of it. Zod, Vitest, MSW and Playwright are separate packages. Other tools do the same work.' },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Testing Components**, and **Testing Hooks, Context and Reducers**, explain the small tests.',
      '**Testing Async UI** explains the server in the test.',
      '**Visual and Accessibility Testing** explains what only a real browser can show.',
      '**Form Validation** uses a schema for what people type.',
    ] },
  ],

  implementation: [
    {
      stage: 'basic', title: 'The rule', sample: 'price.test.ts',
      notes: [
        { lines: [5, 6], text: 'The edge of the rule: 16:00 is cheap, 17:00 is not. Mistakes like to sit there.' },
        { lines: [7, 7], text: 'One player pays for two. Each row is one sentence of the price list.' },
        { lines: [9, 11], text: '`priceOf` is a plain function, so there is no page and no browser. All four rows take a few milliseconds.' },
      ],
    },
    {
      stage: 'improved', title: 'The page', sample: 'book-lane.test.tsx',
      notes: [
        { lines: [9, 12], text: 'The `server` in the test answers with `makeBooking`. The data has the type of the schema, so TypeScript finds an old field.' },
        { lines: [19, 20], text: 'One price is enough: it shows that `BookLane` uses the rule. The other rows are tested already.' },
        { lines: [21, 22], text: 'The lane comes from the server and not from the page. Lane 7 is unusual on purpose.' },
        { lines: [25, 32], text: 'The server says no. That is easy to arrange here, and hard with a real one.' },
      ],
    },
    {
      stage: 'recommended', title: 'The agreement', sample: 'server.contract.ts',
      notes: [
        { lines: [4, 4], text: 'It needs a server that runs, so it does not run with the quick tests. It has a name of its own, which you add to the settings of Vitest.' },
        { lines: [6, 10], text: 'A real request to a real server. Nothing is pretended.' },
        { lines: [12, 12], text: 'The same `Booking` as in the page. If the server renames `price`, this line fails and names the field.' },
      ],
    },
    {
      stage: 'real-world', title: 'The journey', sample: 'journey.spec.ts',
      notes: [
        { lines: [3, 3], text: 'The name says what the visitor wants, and not which parts are tested.' },
        { lines: [4, 7], text: 'It only looks whether a lane was booked. The rules have their own tests.' },
        { lines: [9, 10], text: 'A second page shows the booking. So it was really kept, and the parts fit together.' },
      ],
    },
  ],

  mistakes: [
    { title: 'A browser for every rule', kind: 'performance', wrong: 'mistake-browser-wrong.spec.ts', right: 'mistake-browser-right.test.ts', why: 'Both find the same faults in `priceOf`. When we measured, each case took about 400 ms in the browser, and all four together took under 5 ms as a test of the function. With 300 rules, that is two minutes against a moment. When the first one fails, you also have to find out whether the rule, the page or the browser is to blame.' },
    { title: 'Test data copied into every test', kind: 'maintainability', wrong: 'mistake-data-wrong.test.tsx', right: 'mistake-data-right.test.tsx', why: 'Which of the three values matters to the test? In the first version nobody can tell. And when a `Booking` gets a new field, every copy has to change. With `makeBooking`, the test shows the one value it is about, and the rest is kept in one place.' },
    { title: 'A percentage as the goal', kind: 'assumption', wrong: 'mistake-coverage-wrong.test.ts', right: 'mistake-coverage-right.test.ts', why: 'Coverage counts the lines that ran. The first test runs every line of `priceOf`, so it counts as 100%, and it passes with any price at all. Use coverage to find code that no test reaches. It cannot tell you whether a test checks anything.' },
  ],

  assessment: [
    { id: 'parse', kind: 'predict', objective: 1, prompt: 'What happens when `readBooking(answer)` runs?', sample: 'question-parse.ts', options: [
      { text: 'It throws an error that names `price`', correct: true, because: '`price` is missing, so `parse` refuses the answer before anything is shown.' },
      { text: 'It returns “Lane 4, €NaN”', correct: false, because: 'That would happen without `parse`, for example with `as Booking`.' },
      { text: 'It returns “Lane 4, €16.00”', correct: false, because: 'The schema does not know that `priceCents` is the new name of `price`.' },
      { text: 'TypeScript reports it, and it never runs', correct: false, because: '`answer` is `unknown` in the function. TypeScript never sees what a server really sends.' },
    ] },
    { id: 'hour', kind: 'scenario', objective: 0, prompt: 'From now on, children pay half on Sundays. Where do you test that?', options: [
      { text: 'In the test of `priceOf`, with a row for each edge', correct: true, because: 'It is a rule. The function holds it, so a test of the function is the cheapest that sees a mistake.' },
      { text: 'In a journey, on a Sunday', correct: false, because: 'It is slow, and it needs the right day. It would also cover only one of the cases.' },
      { text: 'In the check of the agreement', correct: false, because: 'That checks what the answer looks like, not whether the price is right.' },
      { text: 'In a picture of the page', correct: false, because: 'A picture shows that something changed, not that the rule is right.' },
    ] },
    { id: 'green', kind: 'single', objective: 1, prompt: 'The server renamed a field. Why did the test of the page stay green?', options: [
      { text: 'Its answer was written by hand, and nobody compared it with the server', correct: true, because: 'The test and the page agree with each other. The server was never asked.' },
      { text: 'It did not wait for the answer', correct: false, because: 'It waited, and got the answer that the test itself gave.' },
      { text: 'jsdom cannot send requests', correct: false, because: 'It could. The server in the test answered on purpose.' },
      { text: 'There were too few tests', correct: false, because: 'Any number of tests with the same made-up answer would pass.' },
    ] },
    { id: 'coverage', kind: 'boolean', objective: 0, prompt: 'If the tests run 100% of the lines, a fault in a rule cannot go unseen.', answer: false, because: 'A line that ran was not always checked. A test without a useful `expect` runs lines too.' },
    { id: 'spot', kind: 'spot-bug', objective: 2, prompt: 'A test passes alone, and fails after another test that calls `makeBooking({ players: 6 })`. Which line is wrong?', sample: 'question-spot.ts', line: 6, because: '`Object.assign` writes into `usual`, so all tests share one booking, and it keeps the six players. Return a new object: `{ ...usual, ...changes }`.' },
    { id: 'which', kind: 'identify', objective: 0, prompt: 'A test asks a real server for a booking, and compares the answer with the schema that the page uses. What is it?', options: [
      { text: 'A contract test', correct: true, because: 'It checks the agreement between two sides, without the page.' },
      { text: 'An end-to-end test', correct: false, because: 'That one would use the page too, as a visitor does.' },
      { text: 'A unit test', correct: false, because: 'That one looks at one small part, and needs no server.' },
      { text: 'A visual test', correct: false, because: 'Nothing is drawn here.' },
    ] },
    { id: 'journeys', kind: 'scenario', objective: 0, prompt: 'Your team has 240 journeys. They take 50 minutes, and most of them test messages of the booking form. What do you do?', options: [
      { text: 'Keep a few for what must never break, and move the messages to tests of the form', correct: true, because: 'The same faults are found, in seconds, and the test says where they are.' },
      { text: 'Run them once a week', correct: false, because: 'Then a fault is found days later, among the changes of a whole week.' },
      { text: 'Delete them all: small tests are enough', correct: false, because: 'Small tests do not see whether the parts fit together.' },
      { text: 'Buy more computers, and change nothing', correct: false, because: 'It gets faster, but each failure is still slow to understand.' },
    ] },
    { id: 'fault', kind: 'scenario', objective: 0, prompt: 'A visitor reports that a booking for one player costs €8.00, and not €16.00. All tests are green. What comes first?', options: [
      { text: 'A test of `priceOf` for one player, which fails', correct: true, because: 'It shows that you have found the fault, that your repair works, and it keeps the fault from coming back.' },
      { text: 'Repair it at once, and write no test, because it is so small', correct: false, because: 'Nothing would notice if it came back.' },
      { text: 'A journey that books for one player', correct: false, because: 'It would find the fault too, but a test of the function does it faster and says where.' },
      { text: 'Raise the goal for coverage', correct: false, because: 'The line had already run in a test. Nobody had checked this case.' },
    ] },
  ],

  references: [
    { title: 'Testing Library: Guiding principles', url: 'https://testing-library.com/docs/guiding-principles' },
    { title: 'Playwright: Best practices', url: 'https://playwright.dev/docs/best-practices' },
    { title: 'Vitest: Writing tests', url: 'https://vitest.dev/guide/learn/writing-tests' },
    { title: 'Zod: Basic usage', url: 'https://zod.dev/basics' },
    { title: 'Martin Fowler: Contract Test', url: 'https://martinfowler.com/bliki/ContractTest.html' },
  ],
}
