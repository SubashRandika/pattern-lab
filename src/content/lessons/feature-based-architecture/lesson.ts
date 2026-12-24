import type { Lesson } from '@/content/schema'

export const lesson: Lesson = {
  id: 'feature-based-architecture',
  cast: { frame: ['BoatsPage'], square: ['boats'], circle: ['bookings'], triangle: ['index.ts'], bar: ['shared'] },

  recap: {
    idea: 'Keep together what changes together: one folder for each subject of the app, one entry for each folder, and imports that point one way.',
    sample: 'app/recap.tsx',
    use: ['A change to one subject touches files all over the app', 'Several people or teams work in the same app'],
    avoid: ['The app has a handful of screens. A few plain folders are enough'],
    remember: [
      '`index.ts` names what others may use. Everything else is private.',
      'Pages import features, features import `shared`. Never the other way.',
      'Two features that need each other are joined by the page.',
      'Server code gets an entry of its own.',
      'Let a lint rule check it. Folders alone stop nobody.',
    ],
  },

  discover: [
    { type: 'prose', text: 'A boat rental runs its business with a React app. The files are sorted by kind: `components`, `hooks`, `utils`, `constants` and `types`. That was tidy with ten files. Now there are three hundred, for boats, bookings and skippers.' },
    { type: 'evolution', steps: [
      { label: '1. One change, five folders', note: 'A booking gets a deposit. The amount goes into `constants`, the sum into `utils`, the type into `types`, the state into `hooks`, and the line on the page into `components`. **Five folders for one idea**, and each of them is full of files about something else.', sample: 'by-kind/components/booking-form.tsx', marks: [2, 5] },
      { label: '2. A change that reaches too far', note: 'In May, sailing gets more expensive. The next pay slip is wrong: **the skippers earn more too**. Somebody had found `hourly` in `constants`, and used it. Nothing said that it belongs to the price of the boats.', sample: 'by-kind/components/skipper-pay.tsx', marks: [2, 7] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**The folders say what a file is, not what it is for.** To find all that belongs to a booking, you search.',
      '**Everything is open to everybody.** Any file may import any other, so nobody knows who depends on it.',
      '**Nothing can be removed.** Half of a feature stays behind, because no one is sure whether it is still used.',
    ] },
    { type: 'prose', text: 'The kind of a file seldom decides what changes with it. What does?' },
  ],

  concept: [
    { type: 'prose', text: 'Files that are about the same thing change together. When the price of a boat changes, its picker, its sums and its types change with it. So give each subject a folder, called a **feature**, and put everything about it inside: components, hooks, rules and types.' },
    { type: 'table', head: ['Folder', 'What it holds'], rows: [
      ['app', 'The pages, such as `BoatsPage`. They put features together, and do little else'],
      ['features/boats', 'All about `boats`: the picker, the card, the prices'],
      ['features/bookings', 'All about `bookings`: the form, the deposit, the next booking'],
      ['features/skippers', 'All about the people who sail: their pay, their days'],
      ['shared', 'What knows no subject, such as writing an amount of money'],
    ] },
    { type: 'prose', text: 'Take the names from the people who use the app. They say “boat” and “booking”, and never “hook”. The deposit is now one new file and one line in `bookings`.' },
    { type: 'heading', text: 'One entry' },
    { type: 'prose', text: 'A folder does not hide anything yet. The entry of a feature is its `index.ts`. It names what other folders may use:' },
    { type: 'code', sample: 'features/boats/index.ts', marks: [2, 4] },
    { type: 'prose', text: 'The list of prices is not in it, so it belongs to `boats` alone. You can change it, and only need to look inside one folder. The entry is a promise to the others: keep it small, and name each thing.' },
    { type: 'heading', text: 'One direction' },
    { type: 'list', items: [
      '**Pages import features.** A feature never imports a page.',
      '**Features import `shared`.** Nothing in `shared` knows a feature.',
      '**A feature may import another one, through its entry, and in one direction only.** `bookings` needs the price of a boat, so it imports `boats`. Then `boats` must not import `bookings`.',
    ] },
    { type: 'prose', text: 'But the card of a boat should show the next booking. Let the page join them: `BoatsPage` imports both, and hands `NextBooking` to `BoatCard` as `children`.' },
    { type: 'code', sample: 'app/boats/page.tsx', marks: [9, 11] },
    { type: 'heading', text: 'A second entry for the server' },
    { type: 'prose', text: 'In an app with Server Components, a feature has code that must stay on the server. If `index.ts` exports it too, a client part that wants only `priceOf` reaches it as well, and **the build stops**. So the server part gets an entry of its own, `server.ts`.' },
    { type: 'prose', text: 'An entry can also make a page heavier. In our test build with Next.js, a client file took one small function from an `index.ts`. The page also downloaded a list from the same entry, which it never showed. When you find that in a page that matters, give the heavy part an entry of its own.' },
    { type: 'heading', text: 'Share it or repeat it?' },
    { type: 'prose', text: 'Half the price of a sailing boat was €20, and so was the pay of a skipper. The numbers were the same **by chance**: they change for different reasons, and are decided by different people. Such code may be repeated. Move something to `shared` when several features need it, and it still makes sense without naming any of them.' },
    { type: 'heading', text: 'What it costs' },
    { type: 'list', items: [
      '**You have to decide.** Is a voucher part of a booking, or a subject of its own? Choose one, and move it when you know more.',
      '**Entries need care.** Each one is a file to keep up to date.',
      '**It is too much for a small app.** With four screens, you see everything at once.',
    ] },
    { type: 'callout', title: 'Pattern or framework?', text: 'This is an **architecture approach**, a way to organise an app. React has no rules about folders. Next.js gives a meaning to files such as `page.tsx` in `app`, and leaves the rest to you. The names `features` and `shared`, and the entries, are an agreement of the team.' },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Component API Design** asks the same question for one component: what do others see?',
      '**Children Composition** is how a page puts one feature inside another.',
      '**The Server-Client Boundary** explains what may reach the browser.',
      '**Code Splitting** loads a heavy part only when it is wanted.',
    ] },
  ],

  implementation: [
    {
      stage: 'basic', title: 'All in one folder', sample: 'features/bookings/booking-form.tsx',
      notes: [
        { lines: [6, 6], text: 'The deposit is about `bookings`, so it is the next file. Nobody else can come to depend on it by accident.' },
        { lines: [5, 5], text: 'The picker and the price come from `boats`, through its entry.' },
        { lines: [4, 4], text: 'Writing an amount in euros knows nothing about boats. It is in `shared`.' },
      ],
    },
    {
      stage: 'improved', title: 'The entry', sample: 'features/boats/index.ts',
      notes: [
        { lines: [2, 3], text: 'Two components for other features and pages. How they work inside may change at any time.' },
        { lines: [4, 4], text: 'The function is here, and the list of prices is not. A type can be part of the entry too.' },
      ],
    },
    {
      stage: 'recommended', title: 'A rule that checks it', sample: 'lint-rules.ts',
      notes: [
        { lines: [14, 17], text: 'In `app`, an import may name a feature, and nothing deeper. `server` is the one exception.' },
        { lines: [22, 22], text: 'Inside a feature, `./deposit` is a file of its own. `../boats` is the entry of another one, and `../boats/price` goes past it.' },
        { lines: [23, 23], text: 'This is the direction: a feature that imports a page is reported.' },
        { lines: [27, 28], text: '`shared` may import neither. ESLint now tells you while you type, and stops the change before it is merged. It does not see `import()`. The types are for `eslint.config.ts`: leave them out in a `.mjs` file.' },
      ],
    },
    {
      stage: 'real-world', title: 'A page that joins features', sample: 'app/boats/page.tsx',
      notes: [
        { lines: [3, 3], text: 'The second entry of `boats`. It imports `server-only`, so it cannot reach a client file.' },
        { lines: [9, 11], text: 'The card has a place for something, and the page decides what goes there. So `boats` does not have to know `bookings`.' },
      ],
    },
  ],

  mistakes: [
    { title: 'An entry that exports everything', kind: 'maintainability', wrong: 'features/boats/mistake-all-wrong.ts', right: 'features/boats/index.ts', why: 'With `export *`, every new export in the folder is open to the whole app, and nobody decided it. The entry no longer says what is private. Here it also takes `getBoats` along, which is for the server only, so the first client file that imports from it stops the build. Name each thing that others may use.' },
    { title: 'Two features that import each other', kind: 'implementation', wrong: 'mistake-cycle/features/boats/boat-card.tsx', right: 'app/boats/page.tsx', why: '`bookings` already imports `boats`. Now neither can be loaded before the other. In our test the app worked when `bookings` came first, and failed with “Cannot access … before initialization” when `boats` did. One new import somewhere else can change that order. The lint rules of this lesson do not notice it, because both go through an entry. Let the page join the two.' },
    { title: 'A shared folder for everything', kind: 'assumption', wrong: 'shared/mistake-shared-wrong.ts', right: 'shared/money.ts', why: 'The deposit is about bookings, the rate about skippers, and the free hours about boats. In `shared` they are open to all again, and a change to one of them can reach every page. If a function names a subject, it belongs to that feature.' },
  ],

  assessment: [
    { id: 'where', kind: 'scenario', objective: 0, prompt: 'The rental starts to sell vouchers: a page to buy one, a rule for how long it is valid, and a field in the booking form. Where does the rule go?', options: [
      { text: 'Into a feature for vouchers, which shows the booking form only what it needs', correct: true, because: 'The rule changes together with vouchers. The form asks through the entry.' },
      { text: 'Into utils, with the other rules', correct: false, because: 'That sorts by kind again. Nobody would see that the rule belongs to vouchers.' },
      { text: 'Into shared, because two places use it', correct: false, because: 'It names a subject. The booking form can import it from the feature.' },
      { text: 'Into the page where a voucher is bought', correct: false, because: 'Then the booking form would have to import a page, which is the wrong direction.' },
    ] },
    { id: 'spot', kind: 'spot-bug', objective: 1, prompt: 'Which line goes past the entry of another feature?', sample: 'features/skippers/question-spot.tsx', line: 4, because: '`../bookings/deposit` is a file inside `bookings`. If others need the deposit, its `index.ts` should export it, so that the team decides it once.' },
    { id: 'index', kind: 'single', objective: 0, prompt: 'What is the entry of a feature for?', options: [
      { text: 'It says what others may use, so that the rest can change freely', correct: true, because: 'Whatever is not named in it concerns only this folder.' },
      { text: 'It makes the imports shorter', correct: false, because: 'It does, but that is only a side effect. The point is what it leaves out.' },
      { text: 'Next.js needs it to find the feature', correct: false, because: 'Next.js knows nothing about features. The entry is an agreement of the team.' },
      { text: 'It makes the page smaller', correct: false, because: 'It can do the opposite: a page may download more than it uses.' },
    ] },
    { id: 'imports', kind: 'predict', objective: 1, prompt: 'The lint rules of this lesson are on. Which import do they report?', sample: 'features/skippers/question-imports.ts', options: [
      { text: 'Only `../boats/price`', correct: true, because: 'It is a file inside another feature. The others are `shared`, an entry, and a file of its own folder.' },
      { text: '`../boats` and `../boats/price`', correct: false, because: '`../boats` is the entry. Features may use it.' },
      { text: '`../../shared/money`', correct: false, because: 'Features may import `shared`. Only the other direction is reported.' },
      { text: 'None of them', correct: false, because: '`../boats/price` goes past the entry of `boats`.' },
    ] },
    { id: 'repeat', kind: 'boolean', objective: 2, prompt: 'When two features use the same number, it always belongs in shared.', answer: false, because: 'Ask whether it changes for the same reason. The pay of a skipper and half the price of a boat were equal by chance.' },
    { id: 'join', kind: 'scenario', objective: 1, prompt: 'Bookings imports boats. Now the card of a boat should show a button that opens the booking form. What do you do?', options: [
      { text: 'Give the card a place for it, and let the page put the button there', correct: true, because: 'The page may know both. Boats still does not need to know bookings.' },
      { text: 'Import the button from bookings in the card', correct: false, because: 'Then each imports the other, and whether it works depends on what is loaded first.' },
      { text: 'Move the card and the form to shared', correct: false, because: 'Shared would then know two subjects, and both would be open to all.' },
      { text: 'Copy the booking form into boats', correct: false, because: 'It is one form, with one reason to change. Two copies would soon differ.' },
    ] },
    { id: 'server', kind: 'single', objective: 1, prompt: 'Why does boats have a second entry, called server.ts?', options: [
      { text: 'If the first entry exported server code, a client file that imports from it would stop the build', correct: true, because: 'The import reaches the whole entry, also the parts that the file does not use.' },
      { text: 'Server Components cannot import from an index.ts', correct: false, because: 'They can. The page of this lesson does.' },
      { text: 'It makes the functions Server Functions', correct: false, because: 'Only `\'use server\'` does that. The name of a file does not.' },
      { text: 'It loads the data faster', correct: false, because: 'Where a function is exported does not change how long it takes.' },
    ] },
  ],

  references: [
    { title: 'Next.js: Project structure', url: 'https://nextjs.org/docs/app/getting-started/project-structure' },
    { title: 'ESLint: no-restricted-imports', url: 'https://eslint.org/docs/latest/rules/no-restricted-imports' },
    { title: 'MDN: JavaScript modules, cyclic imports', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules#cyclic_imports' },
  ],
}
