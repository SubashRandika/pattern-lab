import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'dependency-injection',
  cast: { frame: ['CounterPage'], square: ['Till'], circle: ['counterScale'], triangle: ['practiceScale'], ring: ['ScaleContext'], bar: ['useWeight'] },

  recap: {
    idea: 'A component says what it needs, and somebody above hands it over. Then the same component works with the real thing, with one for practice and in a test.',
    sample: 'recap.tsx',
    use: ['A part uses a device or a service, and there is more than one of it', 'A test must not touch the real one'],
    avoid: ['It is a pure function or a constant. Import it'],
    remember: [
      'Begin with a prop. Use a context when many parts need it.',
      'Ask for little: a small type, not everything that the service can do.',
      'Make the real one once, outside of rendering.',
      'No real service as a default. If it is missing, throw an error.',
      'Put the service into the list of the effect, so that a change moves to the new one.',
    ],
  },

  discover: [
    { type: 'prose', text: 'At a cheese counter, a scale is connected to the till. Somebody puts a piece of mountain cheese on it, and `Till` shows the weight and the price. The code of the scale is in a file of its own, and `Till` imports it. That works well, until new staff arrive.' },
    { type: 'evolution', steps: [
      { label: '1. Nobody can practise', note: 'New staff want to try the till in the back room. There is no scale, so the weight stays at 0. `Till` has **chosen its scale by itself**, in the import on line 2. To try the till, you need the counter, and cheese.', sample: 'till-1.tsx', marks: [2, 2] },
      { label: '2. The till knows both', note: 'Now there is a scale for practice, and a flag. It works, for one part and two scales. But the small screen for the customer shows the weight too. It needs the same flag, and has to make the same choice again. **The next scale means another change in both.** And a test still loads the driver of the real one.', sample: 'till-2.tsx', marks: [9, 9] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**Every part that weighs something makes the choice again.** Forget one, and it shows the weight of another scale.',
      '**A test needs the device.** Or it has to replace a file while the test runs.',
      '**Other shops have other scales.** The till is the same, and still its code has to change.',
    ] },
    { type: 'prose', text: 'What does `Till` really need? Not this scale or that one. It needs something that tells a weight.' },
  ],

  concept: [
    { type: 'prose', text: '**Dependency injection** means that a component does not fetch the things it works with. It says what it needs, and gets it from outside. The word dependency stands for such a thing: a scale, a printer, a server. Injection means no more than handing it over.' },
    { type: 'heading', text: 'Say what you need' },
    { type: 'prose', text: 'First comes a type. It holds what the till needs, and not what the device can do. A real scale can also be set to zero, and has a serial number. The till does not ask for that, so nobody has to provide it:' },
    { type: 'code', sample: 'scale.ts', marks: [2, 6] },
    { type: 'prose', text: 'Whatever keeps this promise can be the scale. `counterScale` talks to the device. `practiceScale` is a few lines of code. **`Till` cannot tell them apart, and that is the point.**' },
    { type: 'heading', text: 'Three ways to hand it over' },
    { type: 'table', head: ['Way', 'Good for', 'What to watch'], rows: [
      ['A prop', 'One or two parts, close to the choice', 'Longer ways, through parts that do not use it'],
      ['A context', 'Many parts, at any depth', 'You no longer see in the JSX what a part needs'],
      ['A component as a prop', 'A link or a picture that the app draws in its own way', 'Its props are the promise. Keep them few'],
    ] },
    { type: 'prose', text: 'Begin with the prop. TypeScript then complains wherever the scale was forgotten. A context can only complain while the app runs.' },
    { type: 'heading', text: 'Who makes the choice?' },
    { type: 'prose', text: 'Somebody has to know the real scale. Let it be one place, high up, that does little else. Here it is `CounterPage`. Below it, no file imports a scale. In a test, the test takes this place.' },
    { type: 'heading', text: 'Make it once' },
    { type: 'prose', text: 'A component renders often. A service that is made while rendering is made each time, and connects each time. So make it in a file of its own, outside of any component. A file is loaded once.' },
    { type: 'prose', text: 'Sometimes a service needs something from the page, such as the number of the counter. `useState(() => connectScale(port))` then makes it once for the component. In development, Strict Mode calls that function twice, so **it is not the right place for a real connection**. Open the connection in an effect, which can also close it.' },
    { type: 'heading', text: 'When the choice changes' },
    { type: 'prose', text: 'Another scale in the context makes every part that reads it render. `useWeight` has the scale in the list of its effect. So React stops listening to the old one and starts with the new one. The new scale tells its weight at once, so the old weight does not stay.' },
    { type: 'heading', text: 'When an import is better' },
    { type: 'prose', text: 'Most things a component uses should simply be imported. A function that works out a price gives the same answer everywhere, and a test can use the real one. Hand over what **touches the world outside**: a device, a server, a clock, money. And hand over what you already have two of.' },
    { type: 'prose', text: 'A test can also replace an imported file, for example with `vi.mock`. That helps with code you cannot change. It works in tests only: nobody can practise with it.' },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['One till for the counter, for practice and for tests', 'From the import, you no longer reach the code that runs'],
      ['A new scale is a new file, and one changed line', 'A type that somebody has to keep small'],
      ['Tests without a device, and without tricks', 'A provider around each test, if you use a context'],
    ] },
    { type: 'callout', title: 'Pattern or API?', text: 'Dependency injection is a **design pattern**, older than React and known in many languages. Some frameworks have a container that makes the services and hands them out. React has none, and needs none: props and context are React APIs that do the handing over.' },
    { type: 'heading', text: 'On the server' },
    { type: 'prose', text: 'A Server Component cannot hand a service to a Client Component, because functions do not travel to the browser. React reports an error. Make the choice in a Client Component. Between Server Components, a prop works as usual.' },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Context Provider** explains the context, its provider and its hook.',
      '**Layers and Data Access** is about what a service for a server should look like inside.',
      '**Testing Hooks, Context and Reducers** shows more ways to give a test its provider.',
      '**Children Composition** hands over finished JSX, where you need no service at all.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'Handed over as a prop', sample: 'till-prop.tsx',
      notes: [
        { lines: [2, 2], text: 'Only the type is imported. Nothing of it is left in the JavaScript, and no device is connected.' },
        { lines: [6, 6], text: 'Whoever uses the till sees what it needs, and cannot forget it.' },
        { lines: [8, 8], text: '`listen` returns the function that stops, so the effect returns it too. With `scale` in the list, another scale works at once.' },
      ],
    },
    {
      stage: 'improved', title: 'For many parts', sample: 'scale-context.ts',
      notes: [
        { lines: [4, 4], text: 'It starts with `null`, not with the real scale. Nobody can use a device by accident.' },
        { lines: [8, 8], text: 'A part without a scale fails at once, and the text says what is missing.' },
        { lines: [6, 13], text: 'The parts below ask for a weight. That there is a context, and an effect, is known only here.' },
      ],
    },
    {
      stage: 'recommended', title: 'One place that chooses', sample: 'counter-page.tsx',
      notes: [
        { lines: [2, 3], text: 'The only file that imports both. A third scale is one more line here, and none in the till.' },
        { lines: [11, 11], text: 'Both were made in files of their own. This line picks one, and makes nothing.' },
        { lines: [16, 17], text: 'Neither gets a prop. Both change together, because both ask the same context.' },
      ],
    },
    {
      stage: 'real-world', title: 'In a test', sample: 'till.test.tsx',
      notes: [
        { lines: [8, 8], text: 'A scale just for this test. The code for practice and for tests is the same.' },
        { lines: [10, 12], text: 'The test stands where the page stands in the app. The till is the real one.' },
        { lines: [16, 17], text: 'More cheese is one line. With a device, somebody would have to stand next to it.' },
      ],
    },
  ],

  playground: {
    files: ['scale-context.ts', 'till.tsx', 'counter-page.tsx', 'practice-scale.ts', 'app.tsx', 'counter-scale.ts', 'scale-driver.ts', 'scale.ts'], entry: 'app.tsx', component: 'App',
    tryThis: [
      'Put cheese on the real scale, change to practice, and put more on the real one. What does the till show, and why?',
      'In `useWeight`, write `[]` in place of `[scale]`. Which scale does the till listen to after the change?',
      'Write a third scale that always says 1000 grams, and let `CounterPage` use it. Which files did you have to change?',
    ],
  },

  applications: [
    { title: 'Paying by card', why: 'The button knows only that a payment works or not. In a test, no money moves, and a refused card is one line.', sample: 'pay-button.tsx' },
    { title: 'A component library', why: 'A card in a library cannot import the router of every app. The app hands over its own link component, such as `Link` from Next.js.', sample: 'product-card.tsx' },
    { title: 'The time', why: 'A clock never stands still, and a test needs one that does. The default is right for the app, because reading the time harms nobody.', sample: 'sell-button.tsx' },
    { title: 'Demo and training', why: 'The whole app runs with stand-ins, and nothing is ordered, printed or paid.', sample: 'practice-scale.ts' },
    { title: 'Devices and SDKs of other makers', why: 'Another maker is another file that keeps the same promise. The parts on the screen stay as they are.', sample: 'scale.ts' },
  ],

  mistakes: [
    { title: 'A service made while rendering', kind: 'performance', wrong: 'mistake-render-wrong.tsx', right: 'mistake-render-right.tsx', why: 'The help has nothing to do with the scale. Still, each click on it connects to the device again: after three clicks, there were four connections. The context gets a new scale each time, so every part leaves one and joins another. Make it once, outside of the component.' },
    { title: 'The real service as the default', kind: 'implementation', wrong: 'mistake-default-wrong.ts', right: 'mistake-default-right.ts', why: 'It is handy, because the app works without a provider. A test that forgets the provider works too, **with the real device**. With a printer or a payment, that costs money. Start with `null` and throw an error, so that the choice is always made by somebody.' },
    { title: 'One container with everything in it', kind: 'maintainability', wrong: 'mistake-container-wrong.tsx', right: 'mistake-container-right.tsx', why: 'The button prints, and that is all. But a test has to build a scale and a bank for it, because the type wants them. And nobody can see what a part really uses. Hand over each service by itself: as a prop here, or in a context of its own.' },
    { title: 'Handing over a plain function', kind: 'overengineering', wrong: 'mistake-rule-wrong.tsx', right: 'mistake-rule-right.tsx', why: 'There is one way to work out this price. It touches nothing outside, so a test can use it as it is. As a prop, it only makes every caller bring it along, and one of them will bring a wrong one. Import it. Hand it over on the day when there are two.' },
  ],

  assessment: [
    { id: 'default', kind: 'predict', objective: 1, prompt: '`Weight` is used without a `scale`. It renders three times. How often does the console say “Connected to USB 1”?', sample: 'question-default.tsx', options: [
      { text: 'Three times', correct: true, because: 'The default of a parameter is worked out at every call. Each render is a call, and makes a new scale.' },
      { text: 'Once', correct: false, because: 'That would be so if the scale were made outside of the component.' },
      { text: 'Never, because no scale was handed over', correct: false, because: 'That is exactly when the default is used.' },
      { text: 'Once, because the effect has `scale` in its list', correct: false, because: 'The list decides about listening. The connection is made before, while rendering.' },
    ] },
    { id: 'which', kind: 'identify', objective: 2, prompt: 'Which of these should a component get handed over, and not import?', options: [
      { text: 'The part that sends an order to the kitchen printer', correct: true, because: 'It touches the world outside. A test or a training must not print.' },
      { text: 'A function that adds up a bill', correct: false, because: 'It gives the same answer everywhere. Import it, also in a test.' },
      { text: 'A list of the names of the weekdays', correct: false, because: 'It is a constant. There is no second one to choose from.' },
      { text: 'A button from your own component library', correct: false, because: 'A test can show the real button. You would hand it over only if apps need different ones.' },
    ] },
    { id: 'spot', kind: 'spot-bug', objective: 1, prompt: 'The page hands over another scale, and the weight still comes from the first one. Which line causes it?', sample: 'question-spot.tsx', line: 8, because: '`useState` uses its argument only at the first render. Later scales are ignored. Use the prop itself in the effect.' },
    { id: 'context', kind: 'scenario', objective: 0, prompt: 'A page has one button that prints a receipt. The page itself decides which printer is used. How does the button get the printer?', options: [
      { text: 'As a prop', correct: true, because: 'The way is short, and TypeScript complains if it is forgotten.' },
      { text: 'Through a context, since it is a service', correct: false, because: 'A context pays off when many parts need it, or when the way is long. Here it only hides what the button needs.' },
      { text: 'It imports the printer', correct: false, because: 'Then the button decides, and the page cannot choose another one.' },
      { text: 'Through a context with all services of the app', correct: false, because: 'Then a test of one button has to build all of them.' },
    ] },
    { id: 'react', kind: 'boolean', objective: 0, prompt: 'To use dependency injection in React, you need a library with a container.', answer: false, because: 'A prop is enough, and a context reaches further. The pattern is the handing over, not a tool.' },
    { id: 'type', kind: 'single', objective: 0, prompt: 'The driver of the scale can do twelve things. The till uses one. What does the type `Scale` hold?', options: [
      { text: 'The one that the till uses', correct: true, because: 'Whoever writes a stand-in then has one thing to write. The real scale still fits, because it may have more.' },
      { text: 'All twelve, so that nothing is missing later', correct: false, because: 'Then each stand-in needs twelve, and eleven of them are never called.' },
      { text: 'All twelve, eleven of them optional', correct: false, because: 'Then the type no longer says what the till needs, and every use has to ask whether it is there.' },
      { text: 'Nothing. Use the type of the driver', correct: false, because: 'Then the till depends on this driver again, and another maker’s scale does not fit.' },
    ] },
    { id: 'forgot', kind: 'scenario', objective: 2, prompt: 'A test forgets to hand over a printer. What should happen?', options: [
      { text: 'It fails at once, and says that a printer is missing', correct: true, because: 'Nothing is printed, and the message leads to the fault.' },
      { text: 'It uses the real printer, so that the test can go on', correct: false, because: 'Then each run of the tests uses paper, and nobody notices why.' },
      { text: 'The button does nothing', correct: false, because: 'In the app, a missing provider would then look like a broken printer.' },
      { text: 'It uses the one for practice', correct: false, because: 'If the provider is missing in the app, customers wait for receipts that never come.' },
    ] },
    { id: 'server', kind: 'boolean', objective: 1, prompt: 'A Server Component can put a service with functions into a prop of a Client Component.', answer: false, because: 'Functions cannot be sent to the browser, and React reports an error. Choose the service in a Client Component.' },
  ],

  challenge: {
    title: 'No paper in practice', kind: 'refactor', objective: 1,
    brief: 'The cheese counter prints labels. New staff practise with the same page, and the page already hands a practice printer to `PrinterProvider`. **Paper comes out all the same**, because the parts in `labels.tsx` import the office printer. They also connect to it again and again. Let the page decide which printer it is, and connect only once.',
    instructions: [
      '`PrintButton` prints on the printer that the page hands to `PrinterProvider`.',
      '`LabelsLeft` shows how many labels this printer has left.',
      'All parts share one connection, and it stays when the page renders again.',
      'When the page hands over another printer, or goes away, the old connection is closed.',
      'Without a `PrinterProvider`, the parts throw an error.',
    ],
    hints: [
      'Make a context for the printer, and start it with `null`. The import of `officePrinter` has to go.',
      'Only one component can connect just once: the one that stands above all the others.',
      'Keep the number of labels in `PrinterProvider`, next to the connection, and put both into the context.',
      '`connect` returns the function that closes. Return it from the effect, and put `printer` into the list.',
    ],
    starter: ['challenge/starter/labels.tsx', 'challenge/starter/app.tsx', 'challenge/starter/printers.ts'],
    solution: ['challenge/solution/labels.tsx'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'The page chooses, `PrinterProvider` connects, and the parts below only use what they get. No line in this file names a certain printer:' },
      { type: 'code', sample: 'challenge/solution/labels.tsx', marks: [16, 23] },
      { type: 'prose', text: 'The connection is in one place, so it is opened once, however many buttons there are. The effect has `printer` in its list: the same printer changes nothing, and another one closes the first. And `usePrinter` throws an error, so a forgotten provider never costs paper.' },
    ],
  },

  references: [
    { title: 'React: Passing Data Deeply with Context', url: 'https://react.dev/learn/passing-data-deeply-with-context' },
    { title: 'React: Synchronizing with Effects', url: 'https://react.dev/learn/synchronizing-with-effects' },
    { title: 'Martin Fowler: Inversion of Control Containers and the Dependency Injection pattern', url: 'https://martinfowler.com/articles/injection.html' },
    { title: 'Vitest: Mocking', url: 'https://vitest.dev/guide/mocking' },
  ],
}
