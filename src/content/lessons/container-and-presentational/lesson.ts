import type { Lesson } from '@/content/schema'

export const lesson: Lesson = {
  id: 'container-and-presentational',
  cast: { frame: ['HallPage'], triangle: ['BinListContainer'], bar: ['BinList'], circle: ['BinCard'], square: ['useBins'], ring: ['bins'] },

  recap: {
    idea: 'Old code splits a component in two: a container gets the data, and a presentational part shows it. A hook does the first job now. The second half is still a good idea.',
    sample: 'recap.tsx',
    use: ['You read old code, or a container there works and nobody has to change it'],
    avoid: ['You write something new. Call a hook where the data is needed', 'The container would only hand on its props'],
    remember: [
      'A container is tied to one look. A hook is not.',
      'A part that only takes props is easy to test and to use twice.',
      'Such a part may have state of its own, such as open or closed.',
      'Split when somebody needs the half, and not because of a rule.',
    ],
  },

  discover: [
    { type: 'prose', text: 'A recycling centre has an app that shows how full its bins are. It is some years old, and 30 of its files end in `Container`. Now the manager wants two small things: the day when each bin is emptied, and a sign at the entrance that says what people can bring.' },
    { type: 'evolution', steps: [
      { label: '1. The pair', note: 'The first file looks sensible. `BinListContainer` follows the bins, and draws nothing itself. It hands them to `BinList`, which knows nothing about where they come from.', sample: 'container-1.tsx', marks: [10, 20] },
      { label: '2. The day is missing', note: 'You add the day to the bins and to `BinCard`. The page does not show it, and there is no error. Between the list and the card stands **a container that hands on two props**, and does nothing else. Somebody had made the pair a rule for every component.', sample: 'passage.tsx', marks: [5, 9] },
      { label: '3. The sign is wrong', note: 'The sign needs the same bins, but `BinListContainer` always draws `BinList`. So somebody copied the part that gets them, and forgot to follow the changes. The glass bin is full, and **the sign still asks for glass**.', sample: 'sign-copy.tsx', marks: [6, 6] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**Each new prop goes through every pair.** One forgotten file is enough, and TypeScript may not notice it.',
      '**The logic is tied to one look.** Another look needs another container, and the logic is copied.',
      '**You open two files to read one part**, and often the first tells you nothing.',
    ] },
    { type: 'prose', text: 'So the pair helped once, and hurt twice. What was it for, and which half do you still want?' },
  ],

  concept: [
    { type: 'prose', text: 'The pattern splits a component by its job. The **container** knows where the data comes from and when it changes. The **presentational component** knows how it looks: it gets everything through props, and reports clicks through functions that it is given. Many teams called them **smart** and **dumb** components.' },
    { type: 'heading', text: 'How to recognise each half' },
    { type: 'table', head: ['Container', 'Presentational component'], rows: [
      ['Reads a store, a server or a context', 'Reads its props'],
      ['Returns one other component, and no HTML of its own', 'Returns the HTML'],
      ['Is tied to one look', 'Works with data from anywhere'],
      ['Is often a class', 'Is often a short function'],
    ] },
    { type: 'heading', text: 'Why it existed' },
    { type: 'prose', text: 'Before hooks, a function could not have state. Whatever followed a store had to be a class. So it made sense to keep that class small, and to put the look into a function. The pair was the way to separate logic from look.' },
    { type: 'heading', text: 'What a hook does better' },
    { type: 'prose', text: 'A hook holds the same logic, but it returns **values** and not a component. So whoever calls it decides on the look:' },
    { type: 'code', sample: 'entrance-sign.tsx', marks: [4, 4] },
    { type: 'prose', text: '`BinList` calls `useBins` too. Both follow every report, and neither needs a container. The author of the best-known article about this pattern added a note after hooks came: do not split your components like this any more.' },
    { type: 'heading', text: 'Old pages go on working' },
    { type: 'prose', text: 'You need not change every page at once. Keep the name `BinListContainer`, and let it call the hook. The logic then exists once, and you remove the file when no page imports it any more:' },
    { type: 'code', sample: 'container-2.tsx', marks: [6, 8] },
    { type: 'heading', text: 'What stays' },
    { type: 'prose', text: '`BinCard` has not changed at all. It takes props, and shows them, and that is still worth a lot:' },
    { type: 'list', items: [
      '**You can show every state.** A full bin, or a bin without a day: give it the props. No store has to be filled first.',
      '**You can use it twice**, with data from anywhere.',
      '**You can change the look** without reading how the data arrives.',
    ] },
    { type: 'prose', text: 'So the good idea was never the pair. It was a part that **does not know where its data comes from**.' },
    { type: 'heading', text: 'When is it worth splitting?' },
    { type: 'table', head: ['What you have', 'What to do'], rows: [
      ['The same look, with other data', 'A part that only takes props'],
      ['The same data, with another look', 'A hook'],
      ['A look with many states to test', 'A part that only takes props'],
      ['Fifteen lines, used once', 'Leave it in one component'],
      ['A container that only hands on props', 'Remove it'],
      ['An old container that works', 'Leave it until you have to change it'],
    ] },
    { type: 'heading', text: 'The same shape on the server' },
    { type: 'prose', text: 'A Server Component often loads data, and hands it to a Client Component with buttons. It looks like the old pair, but the reason is another one: the two halves **run in different places**. Do not remove that split.' },
    { type: 'callout', title: 'Pattern or API?', text: 'This is a **component pattern**. React has no container and no presentational component: both are ordinary components, and the names are an agreement of the team. As a rule for every component, it is **legacy**.' },
    { type: 'heading', text: 'Related patterns' },
    { type: 'list', items: [
      '**Custom Hooks** shows how to write what takes the place of a container.',
      '**Class Components** helps you to read the old containers.',
      '**Higher-Order Components** were often used to make them.',
      '**Layers and Data Access** goes one step further, and keeps the server out of the hook too.',
      '**Server and Client Components** explains the split that has to stay.',
    ] },
  ],

  implementation: [
    {
      stage: 'basic', title: 'The old container', sample: 'container-1.tsx',
      notes: [
        { lines: [7, 7], text: 'What the container knows: the bins, as they are now.' },
        { lines: [10, 16], text: 'It follows every report, and stops when it leaves the page. This is the logic that the sign needs as well.' },
        { lines: [18, 20], text: 'Here the logic is tied to one look. Nobody can have the first part without this line.' },
      ],
    },
    {
      stage: 'improved', title: 'The logic becomes a hook', sample: 'use-bins.ts',
      notes: [
        { lines: [5, 7], text: 'The same work as the class: it reads, it follows, and it stops. `useSyncExternalStore` is made for data that lives outside React.' },
        { lines: [6, 6], text: 'It returns the bins, and not a component. So a list, a sign or a warning can use it.' },
      ],
    },
    {
      stage: 'recommended', title: 'One component less', sample: 'bin-list.tsx',
      notes: [
        { lines: [5, 5], text: '`BinList` asks for the bins itself. There is no file in between that could forget a prop.' },
        { lines: [8, 8], text: '`BinCard` is as it was. It gets props, and does not know about the hook.' },
      ],
    },
    {
      stage: 'real-world', title: 'What the other half is good for', sample: 'bin-card.test.tsx',
      notes: [
        { lines: [6, 6], text: 'A bin with 89%, made in one line. No store, no provider and no waiting.' },
        { lines: [11, 13], text: 'The next number, and a bin without a day. In the real centre, you would have to wait for such a bin.' },
      ],
    },
  ],

  mistakes: [
    { title: 'A container for every component', kind: 'overengineering', wrong: 'mistake-rule-wrong.tsx', right: 'mistake-rule-right.tsx', why: 'This container gets nothing and decides nothing. It draws the same page, and is one more place to forget a prop. A split has to separate two jobs. If there is only one, there is nothing to split.' },
    { title: 'A part that shows, and reads the data after all', kind: 'maintainability', wrong: 'mistake-reads-wrong.tsx', right: 'mistake-reads-right.tsx', why: 'From outside, `BinLevel` looks simple: give it a kind. But it draws only bins that the centre has. For a test, or for a page about another centre, you get nothing, and no hint why. Give it the number. Then it shows whatever you want to see.' },
    { title: 'No state in a part that shows', kind: 'assumption', wrong: 'mistake-state-wrong.tsx', right: 'mistake-state-right.tsx', why: 'Both work the same. But the first needs a second component and two more props, only because “dumb components have no state”. Whether a rule is open concerns nobody else, so it belongs to the part itself. What should stay outside is the **data of the app**.' },
  ],

  assessment: [
    { id: 'which', kind: 'identify', objective: 0, prompt: 'Four components of the recycling app. Which one is a container?', options: [
      { text: 'One that follows the opening hours in a store, and returns only `<Hours hours={hours} />`', correct: true, because: 'It knows the source, and leaves the look to another component.' },
      { text: 'One that puts a border around its `children`', correct: false, because: 'It contains something on the screen, but it knows no data. The pattern means something else by the word.' },
      { text: 'One that gets a bin and draws a bar for it', correct: false, because: 'It only shows its props. That is the other half.' },
      { text: 'One that remembers whether its menu is open', correct: false, because: 'State about its own look does not make it a container.' },
    ] },
    { id: 'spot', kind: 'spot-bug', objective: 0, prompt: 'The comment promises that this part only shows its props. Which line breaks the promise?', sample: 'question-spot.tsx', line: 7, because: 'It reads the bins from the store itself. It also reads them only while rendering, so it misses a report. Hand it `full` as a prop.' },
    { id: 'sign', kind: 'single', objective: 1, prompt: 'Why could the entrance sign not use `BinListContainer`?', options: [
      { text: 'It always draws `BinList`, and gives the bins to nobody else', correct: true, because: 'Its logic and its choice of look are in one component. A hook gives you only the logic.' },
      { text: 'A class cannot be used in a function component', correct: false, because: 'It can. You render it like any other component.' },
      { text: 'A container may be used only once on a page', correct: false, because: 'It can be used often. It would draw the list each time.' },
      { text: 'Two components may not follow the same store', correct: false, because: 'They may. In the end, the sign and the list both do.' },
    ] },
    { id: 'page', kind: 'predict', objective: 1, prompt: 'Glass is at 70%, and paper at 95%. Somebody clicks the button. What changes?', sample: 'question-page.tsx', options: [
      { text: 'The list and the sign', correct: true, because: 'Each of them calls `useBins`, and each call follows the same store. The sign now names glass and paper.' },
      { text: 'Only the list, because the sign shares its hook with it', correct: false, because: 'Sharing a hook is not a problem. Every component that calls it follows the store.' },
      { text: 'Nothing, because `HallPage` has no state', correct: false, because: 'The store tells the components that follow it. The page above need not know.' },
      { text: 'Only the sign, because it comes first', correct: false, because: 'The order on the page does not matter here.' },
    ] },
    { id: 'six', kind: 'scenario', objective: 1, prompt: 'Six old pages use `DriverContainer`, a class. A new page needs the same data with another look. What do you do first?', options: [
      { text: 'Move the logic into `useDriver`, and let `DriverContainer` call it', correct: true, because: 'The six pages notice nothing, the new page calls the hook, and the logic exists once.' },
      { text: 'Copy the class, and change its last lines', correct: false, because: 'Now there are two copies, and a repair may reach only one. That is how the sign went wrong.' },
      { text: 'Call `useDriver` inside the class', correct: false, because: 'A class cannot call a hook. `DriverContainer` has to become a function, which its pages do not notice.' },
      { text: 'Rewrite all six pages', correct: false, because: 'They work. You can move each one when you have to change it anyway.' },
    ] },
    { id: 'state', kind: 'boolean', objective: 2, prompt: 'A presentational component may use `useState`.', answer: true, because: 'It may keep what concerns only its look, such as whether it is open. What it should not know is where the data of the app comes from.' },
    { id: 'split', kind: 'scenario', objective: 2, prompt: 'Which of these is a good reason to take a part out that only takes props?', options: [
      { text: 'It has five states, and you want to see and test each of them', correct: true, because: 'With props, each state is one line. With a store inside, you have to bring the store into that state first.' },
      { text: 'The component calls a hook', correct: false, because: 'A component may call a hook and return HTML. That alone needs no split.' },
      { text: 'Every component of the app has a pair', correct: false, because: 'That is a habit, and not a reason. Such pairs often only hand on props.' },
      { text: 'React runs components without state faster', correct: false, because: 'There is no such rule. A split for speed needs a measurement.' },
    ] },
  ],

  references: [
    { title: 'React: Reusing logic with custom hooks', url: 'https://react.dev/learn/reusing-logic-with-custom-hooks' },
    { title: 'React: Passing props to a component', url: 'https://react.dev/learn/passing-props-to-a-component' },
    { title: 'Dan Abramov: Presentational and container components', url: 'https://medium.com/@dan_abramov/smart-and-dumb-components-7ca2f9a7c7d0' },
    { title: 'React: useSyncExternalStore', url: 'https://react.dev/reference/react/useSyncExternalStore' },
  ],
}
