import type { Lesson } from '@/content/schema'

export const lesson: Lesson = {
  id: 'modular-frontend-architecture',
  cast: { frame: ['App'], ring: ['modules'], square: ['tickets'], circle: ['rides'], triangle: ['restaurants'], bar: ['hasTicket'] },

  recap: {
    idea: 'A large app is a list of modules. Each has its own words and its own screens, says what it needs, and only the app knows them all.',
    sample: 'recap.tsx',
    use: ['Several teams work in one app, and wait for each other', 'One word means different things in different parts'],
    avoid: ['One team knows the whole app. Feature folders are enough'],
    remember: [
      'Put the border where a word changes its meaning.',
      'Share the id, not one large type.',
      'A module says what it needs. The app gives it.',
      'Count what changes together. A border that is crossed every week is in the wrong place.',
    ],
  },

  discover: [
    { type: 'prose', text: 'A theme park has one app: for the ticket office, for the gates of the rides, and for the restaurants. Three teams work on it. They have tidy folders, and in all of them the most important word is “visitor”.' },
    { type: 'evolution', steps: [
      { label: '1. One type for everybody', note: 'The ticket office needs an age, the rides a height, the restaurants the allergies. All of it goes into `Visitor`, which has **41 fields** by now. Nobody uses more than seven of them, and nobody dares to remove one.', sample: 'before/shared/visitor.ts', marks: [1, 11] },
      { label: '2. One word, two meanings', note: 'The restaurants change the age for the children’s menu from 14 to 10. They find `isChild`, and change it. On Saturday, a girl of 12 pays **€48 instead of €24**, and the ticket office did not change a line.', sample: 'before/tickets/ticket-desk.tsx', marks: [4, 4] },
      { label: '3. The app knows too much', note: 'The menu is one list, and the pages are another. The restaurants got a new address, `/tables`, and somebody changed only the first. The link leads to an empty page. Every team has to work in this file.', sample: 'before/app.tsx', marks: [5, 17] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**Every change needs a meeting.** You cannot see whom a field of `Visitor` belongs to, so you ask everybody.',
      '**The folders do not help.** They say where a file is. They do not say that a word means something else next door.',
      '**The file in the middle grows.** Each new part of the app is one more line in several lists.',
    ] },
    { type: 'prose', text: 'It is one app, and it should stay one. Where do you cut it, so that three teams can work without waiting?' },
  ],

  concept: [
    { type: 'prose', text: 'A **module** is a part of the app that one team could look after alone. It has its screens, its rules and its own words, and one entry. The app is still **one** app: it is built once, and released once. But the app itself knows very little. It is a list of modules.' },
    { type: 'heading', text: 'Where a border belongs' },
    { type: 'prose', text: 'Ask each team what an important word means. Where the answer changes, there is the border:' },
    { type: 'table', head: ['Who', '“A child”', 'Changes when'], rows: [
      ['Tickets', 'Is under 14', 'Prices change'],
      ['Restaurants', 'Is under 10', 'The kitchen decides'],
      ['Rides', 'Is under 120 cm', 'A ride is tested'],
    ] },
    { type: 'prose', text: 'So there is not one visitor. There is a guest who buys a ticket, a rider at the gate, and a diner at a table. Each module has a small type with what **it** needs, and a rule that belongs to it:' },
    { type: 'code', sample: 'modules/tickets/guest.ts', marks: [2, 6] },
    { type: 'prose', text: 'All three have the same `id`, and this is all they share. When the restaurants change their age now, no ticket gets more expensive. In software design, such an area with its own words is called a **bounded context**.' },
    { type: 'heading', text: 'A module introduces itself' },
    { type: 'prose', text: 'The entry of a module exports a description: its address, its place in the menu, its page. The app draws whatever is on the list, so the menu and the pages cannot disagree:' },
    { type: 'code', sample: 'app/app.tsx', marks: [4, 10] },
    { type: 'prose', text: 'In Next.js, the addresses are folders. Then the module still brings its page and its entry for the menu, and each `page.tsx` takes the page from the module.' },
    { type: 'heading', text: 'When a module needs another' },
    { type: 'prose', text: 'At the gate of a ride, somebody has to know whether a visitor has a ticket. There are three ways, and each says something else:' },
    { type: 'list', items: [
      '**Import the entry of the other.** The simplest way, and fine in one direction. From then on, one module depends on the other.',
      '**Say what you need.** `rides` asks for a function `hasTicket`, and the app gives it one. Now `rides` does not know who sells tickets, and can be tried without them.',
      '**Tell what happened.** “A ticket was sold.” Whoever is interested listens. Use it when the first module does not need an answer.',
    ] },
    { type: 'prose', text: 'In all three, a module gives an **answer**, and not its data. “Has a ticket: yes” will still be true next year. A list of tickets with all their fields is a promise about each of them.' },
    { type: 'heading', text: 'See whether the borders hold' },
    { type: 'prose', text: 'A border on a drawing is a wish. Two questions show the real one. **Who imports whom?** A short script reads it from the code. And **what changes together?** Your history knows:' },
    { type: 'code', sample: 'changes.ts', marks: [5, 18] },
    { type: 'list', items: [
      '**Two modules change together all the time.** They are one module, or the border runs in the wrong place.',
      '**One module changes with every other.** It is a second `Visitor`: it knows something of everybody.',
      '**Modules change alone.** Leave the border where it is, even if the folders look strange.',
    ] },
    { type: 'heading', text: 'When a feature folder is enough' },
    { type: 'table', head: ['Feature folders', 'Modules'], rows: [
      ['One team, which knows it all', 'Several teams, which wait for each other'],
      ['A word means the same everywhere', 'It changes its meaning'],
      ['Pages put features together', 'The app holds a list, and gives each what it needs'],
      ['A feature is a folder with an entry', 'A module also brings its address and its menu entry'],
    ] },
    { type: 'prose', text: 'A module can have feature folders inside. Begin with those, and draw a border when you know the words. A border in the wrong place costs more than none, because every change has to cross it.' },
    { type: 'heading', text: 'What it costs' },
    { type: 'list', items: [
      '**Things are there twice.** Three modules know the name of a visitor. That is right as long as each has its own reason to change it.',
      '**One screen across modules is work.** A page with the whole day of a visitor has to ask each module.',
      '**There is still one release.** When one team is not ready, the others wait or leave its module off the list.',
    ] },
    { type: 'callout', title: 'Pattern or framework?', text: 'This is **architecture**. React has no modules in this sense, and neither has Next.js. You need only JavaScript modules, a type, and a list. Bounded contexts come from Domain-Driven Design, which is older than React.' },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Feature-Based Architecture** explains entries, the direction of imports, and a lint rule for both.',
      '**Layers and Data Access** turns the words of the server into those of a module.',
      '**Dependency Injection** gives a service to a component, as the app here gives one to a module.',
      '**Observer and Pub/Sub** is how a module tells what happened.',
      '**Plugin Architecture** lets people outside add parts to such a list.',
    ] },
  ],

  implementation: [
    {
      stage: 'basic', title: 'A module that introduces itself', sample: 'modules/tickets/index.ts',
      notes: [
        { lines: [6, 10], text: 'The address and the entry of the menu are here, beside the page that they belong to. A new address is one change in one place.' },
        { lines: [12, 14], text: 'The one thing that others may ask. It gives a yes or a no, and not the list of guests.' },
      ],
    },
    {
      stage: 'typescript', title: 'What the app knows', sample: 'shared/app-module.ts',
      notes: [
        { lines: [4, 8], text: 'Three fields. The app cannot depend on anything else, because it does not see it.' },
        { lines: [7, 7], text: 'The list imports every module, so the browser would load all pages at once. A page from `lazy` fits here too, with a `Suspense` in the app.' },
      ],
    },
    {
      stage: 'improved', title: 'A module that says what it needs', sample: 'modules/rides/index.tsx',
      notes: [
        { lines: [6, 8], text: 'The module that asks also writes the type, in its own words. It does not import `tickets`.' },
        { lines: [10, 16], text: 'A function that makes the module. It is called once, when the app starts. In a test, you give it a function of one line.' },
      ],
    },
    {
      stage: 'recommended', title: 'The app puts it together', sample: 'app/modules.ts',
      notes: [
        { lines: [1, 3], text: 'This is the only file that imports all modules.' },
        { lines: [7, 7], text: 'You can read here who depends on whom. If the park buys another system for tickets, this line changes, and `rides` does not.' },
        { lines: [8, 8], text: 'Take the line away, and the restaurants are gone, from the menu too.' },
      ],
    },
    {
      stage: 'real-world', title: 'A test for the borders', sample: 'borders.ts',
      notes: [
        { lines: [15, 17], text: 'It reads the imports as text, and does not see `import()`. That is enough for a first look. Tools such as dependency-cruiser do it thoroughly.' },
        { lines: [22, 31], text: 'Let a test expect `undefined` here. It fails on the day when somebody closes a circle, and names the way.' },
      ],
    },
  ],

  mistakes: [
    { title: 'One type for the whole company', kind: 'maintainability', wrong: 'before/shared/visitor.ts', right: 'modules/tickets/guest.ts', why: 'It looks like less work, because the name is written only once. But every field has several owners, and a rule such as `isChild` belongs to nobody. Give each module the fields that it uses. If two small types look alike today, leave them: they will change for different reasons.' },
    { title: 'Two modules that import each other', kind: 'implementation', wrong: 'mistake-circle/rides/index.ts', right: 'mistake-circle-right.ts', why: '`tickets` prints the number of rides, and `rides` the opening time of `tickets`. As plain JavaScript modules, this stops with an error when `tickets` is loaded first. Built with Vite, it did **not** stop: the sign said “The rides open at **undefined**”. With `rides` first, all was well. Let one of them say what it needs, and let the app give it.' },
    { title: 'A module for each screen', kind: 'assumption', wrong: 'mistake-screens-wrong.ts', right: 'app/modules.ts', why: 'A list, a page of details and a form for the same ticket are three screens, but one subject. As three modules, the form needs four functions from its neighbours, only to save a name. When a module asks for that much, it was cut out of the middle of something. Put it back.' },
    { title: 'The app looks into a module', kind: 'maintainability', wrong: 'mistake-inside-wrong.tsx', right: 'mistake-inside-right.tsx', why: 'The menu knows that the rides close in a storm. Next, it will know when the kitchen is full, and the file in the middle grows again. Add one field to the description, which every module may use, and let `rides` say it.' },
  ],

  assessment: [
    { id: 'border', kind: 'scenario', objective: 0, prompt: 'A hospital has one app. For the ward, a “patient” is somebody in a bed. For the accounts, it is somebody who gets a bill. What do you do?', options: [
      { text: 'Two modules, each with its own small type, joined by the same id', correct: true, because: 'The word changes its meaning, so the two will change for different reasons.' },
      { text: 'One type with the fields of both, in shared', correct: false, because: 'Then the ward has to ask the accounts before it changes a field.' },
      { text: 'One type, and a second one that extends it', correct: false, because: 'A change to the first still reaches both. They have little in common but the id.' },
      { text: 'One module for lists and one for forms', correct: false, because: 'This sorts by the kind of screen. Both modules would know both meanings.' },
    ] },
    { id: 'seat', kind: 'spot-bug', objective: 0, prompt: 'The ticket office gives half price up to 16 now. Since then, tall teenagers are offered a cushion at a ride. Which line is the reason?', sample: 'question-spot.tsx', line: 6, because: '“Child” is a word of the ticket office, and is about a price. A cushion depends on the height. The rides need a rule of their own.' },
    { id: 'needs', kind: 'single', objective: 1, prompt: '`rides` gets `hasTicket` from the app, and does not import it from `tickets`. What do you gain?', options: [
      { text: '`rides` works with everything that can answer the question, also with one line in a test', correct: true, because: 'It says what it needs, and not who has to give it.' },
      { text: 'The app becomes smaller', correct: false, because: 'The same code runs. The wiring is even one line more.' },
      { text: 'React renders the gate less often', correct: false, because: 'Where a function comes from has nothing to do with it.' },
      { text: '`tickets` can no longer break the rides', correct: false, because: 'If `hasTicket` gives a wrong answer, the gate is still wrong.' },
    ] },
    { id: 'answer', kind: 'boolean', objective: 1, prompt: 'A module should give others its whole list of tickets, so that each can work out what it needs.', answer: false, because: 'Then every field of a ticket is a promise. Give an answer, such as whether somebody has a ticket today.' },
    { id: 'circle', kind: 'predict', objective: 2, prompt: '`findCircle` returns the first way that ends where it began. What is `answer`?', sample: 'question-circle.ts', options: [
      { text: 'payments > receipts > payments', correct: true, because: 'These two import each other. `tickets` leads into the circle, but no way leads back to it.' },
      { text: 'tickets > payments > receipts > payments', correct: false, because: 'This way does not end at `tickets`, where it began.' },
      { text: 'rides > tickets > rides', correct: false, because: '`tickets` does not import `rides`.' },
      { text: 'undefined', correct: false, because: 'This would mean that there is no circle. There is one.' },
    ] },
    { id: 'together', kind: 'scenario', objective: 2, prompt: 'In the last 200 commits, `orders` and `invoices` changed together 61 times, and alone 9 times. What does this tell you?', options: [
      { text: 'The border between them is probably in the wrong place, and they may be one module', correct: true, because: 'Almost every change has to cross it. Look at some of the commits before you decide.' },
      { text: 'Both modules are of good quality, because people work on them', correct: false, because: 'The number says nothing about quality. It says that neither can change alone.' },
      { text: 'They need a shared folder for what they have in common', correct: false, because: 'Then three folders change together.' },
      { text: 'The commits are too large', correct: false, because: 'That happens. But smaller commits would not make the two independent.' },
    ] },
    { id: 'enough', kind: 'scenario', objective: 0, prompt: 'Three people build an app with twelve screens for a dentist. How do you begin?', options: [
      { text: 'With feature folders, and one entry for each', correct: true, because: 'One team knows everything. A border can come later, when the words are known.' },
      { text: 'With modules that say what they need, wired in the app', correct: false, because: 'All the wiring is between three people who sit in one room.' },
      { text: 'With one module for each screen', correct: false, because: 'Twelve modules would need each other all the time.' },
      { text: 'With all files in one folder', correct: false, because: 'Twelve screens are enough to lose track.' },
    ] },
    { id: 'which', kind: 'identify', objective: 1, prompt: 'Which line belongs in the file that knows all modules?', options: [
      { text: '`createRides({ hasTicket })`', correct: true, because: 'It joins two modules. Only the app may know both.' },
      { text: '`rider.heightCm >= 120`', correct: false, because: 'This is a rule of the rides.' },
      { text: '`if (path === \'/rides\' && stormy)`', correct: false, because: 'Now the app knows when a ride closes. The module should say it.' },
      { text: '`type Visitor = { … }`', correct: false, because: 'Each module has a small type of its own.' },
    ] },
  ],

  references: [
    { title: 'Martin Fowler: Bounded Context', url: 'https://martinfowler.com/bliki/BoundedContext.html' },
    { title: 'MDN: JavaScript modules, cyclic imports', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules#cyclic_imports' },
    { title: 'Git: git log', url: 'https://git-scm.com/docs/git-log' },
    { title: 'Next.js: Project structure', url: 'https://nextjs.org/docs/app/getting-started/project-structure' },
  ],
}
