import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'prop-getters',
  cast: { frame: ['CropButton'], square: ['useTooltip'], circle: ['getTriggerProps'], triangle: ['getTooltipProps'], bar: ['callAll'], ring: ['open'] },

  recap: {
    idea: '`getTriggerProps` takes the page’s own props, and returns one set: both handlers run, and both descriptions are joined.',
    sample: 'recap.tsx',
    use: ['Each page writes its own elements, and adds its own handlers to them'],
    avoid: ['Every page shows the same thing. A component is simpler'],
    remember: [
      'Pass everything through the getter. Spread nothing after it.',
      'The page’s handler runs first. `preventDefault` leaves the hook’s out.',
      'Join id lists. Otherwise the page wins, except what the hook owns.',
      'Call a getter at every render.',
    ],
  },

  discover: [
    { type: 'prose', text: 'You are building a photo editor. Each tool in its toolbar has a tooltip, which appears on hover and on keyboard focus. A hook, `useTooltip`, hands out the props for the button and for the tooltip.' },
    { type: 'evolution', steps: [
      { label: '1. A set of props', note: 'The hook returns two objects, and the page spreads them. The tooltip opens with the mouse and with the keyboard, and a screen reader reads it as the button’s description.', sample: 'tooltip-1.tsx', marks: [6, 15] },
      { label: '2. The page needs its own', note: 'The phone version shows help below the photo when a tool gets the focus, and describes the shortcut. Its `onFocus` and its description come after the spread, and replace the hook’s. **Keyboard users never see the tooltip**, and a screen reader hears only “Shortcut: C”.', sample: 'tooltip-2.tsx', marks: [25, 25] },
      { label: '3. An option for each wish', note: 'So the hook learns `onTriggerFocus` and `describedBy`, and calls and joins them itself. It works. The next page wants its own `onMouseEnter`, and the one after that its own Escape.', sample: 'tooltip-3.tsx', marks: [3, 16] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**A spread decides who wins.** Whatever comes last replaces what came before. The page and the hook cannot both have `onFocus`.',
      '**The loss is quiet.** The mouse still works, so whoever tests with a mouse sees nothing wrong.',
      '**Options never end.** Every element has dozens of props. An option for each one turns the hook into a copy of them all.',
    ] },
    { type: 'prose', text: 'The hook cannot know what each page will add. What if the page handed its props to the hook, and the hook gave back one set that keeps both?' },
  ],

  concept: [
    { type: 'prose', text: 'A **prop getter** is a function that a hook hands out instead of fixed props. The page calls it with its own props for that element. The getter returns one set, in which the hook’s props and the page’s live together.' },
    { type: 'code', sample: 'crop-button.tsx', marks: [11, 12] },
    { type: 'prose', text: '`getTriggerProps` takes the page’s `onFocus` and its description. The tooltip still opens on focus, the help still appears, and a screen reader hears both descriptions.' },
    { type: 'heading', text: 'How it merges' },
    { type: 'table', head: ['What', 'Rule', 'Why'], rows: [
      ['Handlers, such as `onFocus`', 'Both run: the page’s first, then the hook’s', 'Each has its own job. Neither may lose'],
      ['The page called `preventDefault`', 'The hook’s handler is left out', 'The page can say no, without an option for it'],
      ['Lists of ids, such as `aria-describedby`', 'Joined', 'Both descriptions belong to the element'],
      ['What the hook must own, such as the tooltip’s `id`', 'The hook’s value', 'Other props point at it'],
      ['Everything else', 'The page’s value', 'The page knows what the element is for'],
    ] },
    { type: 'code', sample: 'use-tooltip.ts', marks: [4, 12] },
    { type: 'callout', title: 'preventDefault on focus', text: 'The browser cannot cancel a focus event. React still marks its own event as prevented when the page calls `preventDefault`, so the rule works for every handler.' },
    { type: 'heading', text: 'Collections and getters' },
    { type: 'table', head: ['A prop collection', 'A prop getter'], rows: [
      ['An object to spread: `{...triggerProps}`', 'A function to call: `{...getTriggerProps(props)}`'],
      ['The page’s props replace the hook’s, or the other way round', 'Both are kept, by the rules above'],
      ['Enough when pages add nothing to the element', 'Needed when pages bring handlers and descriptions of their own'],
    ] },
    { type: 'callout', title: 'Pattern or API?', text: 'Prop getters are a **component pattern**, made popular by Downshift. react-dropzone hands out `getRootProps` and `getInputProps`, and React Aria returns prop collections that it merges with a helper of its own. React has no API for it.' },
    { type: 'heading', text: 'Where it fits' },
    { type: 'table', head: ['The page wants', 'Give it'], rows: [
      ['The same element with the same looks everywhere', 'A component'],
      ['Its own structure, with parts that share state', 'Headless parts'],
      ['Its own elements, with behaviour on each', 'A hook with prop getters'],
      ['To change what the behaviour decides', 'A state reducer, often next to the getters'],
    ] },
    { type: 'prose', text: 'The tooltip of this lesson leaves out what a real one needs: a short delay, a place next to the button, and room for the pointer to move onto it. In a product, take a library.' },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['Pages add anything to the element, and lose nothing', 'One more rule for pages: everything goes through the getter'],
      ['A hook without an option for each wish', 'A spread after the getter still breaks it, silently'],
      ['Behaviour on any element, a button or a link', 'Code that is harder to read than a component with a few props'],
    ] },
    { type: 'heading', text: 'Related patterns' },
    { type: 'list', items: [
      '**Headless Components** share behaviour through parts. Its parts merge the page’s handlers in the same way.',
      '**State Reducer** lets the page change what the hook decides. Libraries such as Downshift offer both.',
      '**Custom Hooks** is where a getter lives: a hook that returns functions.',
      '**Render Props** hands state to the page as well, through a function that the page writes.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'Call both handlers', sample: 'getter-1.ts',
      notes: [
        { lines: [7, 9], text: 'The page’s props go in, and are spread first.' },
        { lines: [19, 22], text: 'Each handler calls the page’s, and then does its own work. Neither is lost.' },
        { lines: [10, 10], text: 'The description still replaces the page’s. The next step joins them.' },
      ],
    },
    {
      stage: 'improved', title: 'Join, and let the page say no', sample: 'use-tooltip.ts',
      notes: [
        { lines: [4, 12], text: '`callAll` does the same for every handler, so no copy can forget it. If the page called `preventDefault`, the hook’s own is left out.' },
        { lines: [27, 27], text: 'Both descriptions are kept, so a screen reader reads both.' },
        { lines: [36, 38], text: 'The tooltip’s `id` comes after the page’s props. The button points at it, so the hook keeps it.' },
      ],
    },
    {
      stage: 'recommended', title: 'Pass everything through the getter', sample: 'crop-button.tsx',
      notes: [
        { lines: [11, 11], text: 'The page’s `onFocus` and description go into the getter, and nothing is spread after it.' },
        { lines: [12, 12], text: 'The tooltip gets a class of the page. The hook brings no looks.' },
        { lines: [5, 5], text: 'Each button calls the hook, so each has its own tooltip and its own `open`.' },
      ],
    },
    {
      stage: 'typescript', title: 'Type it for any element', sample: 'typed-tooltip.tsx',
      notes: [
        { lines: [8, 8], text: '`E` is the element. The page’s props are checked against it, and so is what comes back.' },
        { lines: [23, 25], text: 'Used on a link, the handler’s `event.currentTarget` is an `HTMLAnchorElement`, so `pathname` is known.' },
        { lines: [29, 29], text: 'The getter works on a link as well as on a button. The behaviour does not care which.' },
      ],
    },
    {
      stage: 'real-world', title: 'A drop zone for photos', sample: 'use-dropzone.tsx',
      notes: [
        { lines: [10, 13], text: 'The root can be any element. It gets a role and a tab stop, unless the page gives others.' },
        { lines: [14, 19], text: 'A click, Enter or Space opens the browser’s file picker. The page’s own click runs first.' },
        { lines: [20, 26], text: 'Dropping files hands them to the page. Each drag handler is merged in the same way.' },
        { lines: [30, 33], text: 'A second getter for the hidden input. It brings the `ref` that the root needs to open it.' },
      ],
    },
  ],

  playground: {
    files: ['crop-button.tsx', 'use-tooltip.ts'], entry: 'crop-button.tsx', component: 'CropButton',
    tryThis: [
      'Press Tab to reach Crop, and then Escape. What does each key do, and whose handler ran?',
      'Give the button an `onMouseEnter` of your own, through the getter. Does the tooltip still open?',
      'Move `onFocus` out of the getter, after the spread. What breaks, and for whom?',
      'Let the page’s `onFocus` call `event.preventDefault()`. What happens to the tooltip?',
    ],
  },

  applications: [
    { title: 'Selects and suggestions', why: 'Downshift hands out a getter for the button, the list, the input and each item. Pages build any markup, and keep their own handlers on every part.' },
    { title: 'Uploading files', why: 'A drop zone can be a card, a row or the whole page. Getters give it the keys, the drag events and the hidden input.', sample: 'use-dropzone.tsx' },
    { title: 'Tooltips and hints', why: 'A tooltip belongs on buttons, links and icons, and each page may describe them further. The getter joins the descriptions.', sample: 'crop-button.tsx' },
    { title: 'Tables', why: 'Rows that can be chosen need a role, a state and a click, and each page has its own reasons to click a row. A getter for each row keeps both.' },
  ],

  mistakes: [
    { title: 'Spreading after the getter', kind: 'implementation', wrong: 'mistake-after-wrong.tsx', right: 'mistake-after-right.tsx', why: 'The help appears, and the tooltip does not. The page’s `onFocus` comes after the spread and replaces the one the getter merged. Pass it into the getter, which is the whole point of having one.' },
    { title: 'Keeping what a getter returned', kind: 'assumption', wrong: 'mistake-kept-wrong.tsx', right: 'mistake-kept-right.tsx', why: 'The getter makes a new object at every render, so somebody kept the first one. In that one, the tooltip is hidden, and it stays hidden. A getter describes this render. Call it again each time.' },
    { title: 'Merging everything', kind: 'overengineering', wrong: 'mistake-merge-wrong.tsx', right: 'mistake-merge-right.tsx', why: 'A general merge joins every text, so the tooltip’s id becomes two words, and the button’s description points at nothing. Three rules are enough: chain handlers, join id lists, and keep what the hook must own.' },
    { title: 'Every tooltip in one component', kind: 'performance', wrong: 'mistake-together-wrong.tsx', right: 'mistake-together-right.tsx', why: 'Three tooltips are three states of `Toolbar`. Hovering one runs the toolbar and the canvas with it. A small component per tool calls the hook once, and only that tool runs.' },
    { title: 'Replacing the description', kind: 'accessibility', wrong: 'mistake-describe-wrong.tsx', right: 'mistake-describe-right.tsx', why: 'The page described the shortcut, and its `aria-describedby` replaced the tooltip’s. Anyone who sees the tooltip still gets it. A screen reader says only “Shortcut: B”. Join the ids.' },
    { title: 'Merging by hand in each handler', kind: 'maintainability', wrong: 'mistake-copies-wrong.tsx', right: 'mistake-copies-right.tsx', why: 'Four handlers, four copies of the same lines, and one forgot to call the page. The help never goes away when the button loses the focus. One helper, `callAll`, cannot forget.' },
  ],

  assessment: [
    { id: 'what', kind: 'single', objective: 0, prompt: 'What does a prop getter return?', options: [
      { text: 'The props for one element: the hook’s, together with those the page passed in', correct: true, because: 'The page calls it with its own props, and spreads what comes back.' },
      { text: 'A component with the props already applied', correct: false, because: 'The page writes the element itself. That is why it needs a getter.' },
      { text: 'The state of the hook', correct: false, because: 'The state may decide some of the props, but the getter returns props.' },
      { text: 'A function that draws the element', correct: false, because: 'That is a render prop. A getter returns props, and draws nothing.' },
    ] },
    { id: 'order', kind: 'predict', objective: 1, prompt: 'The Zoom button gets the focus. What is logged, and is the tooltip shown?', sample: 'question-order.tsx', options: [
      { text: '“page”, and the tooltip stays hidden', correct: true, because: 'The page’s handler runs first and calls `preventDefault`, so the hook leaves its own out.' },
      { text: '“page”, and the tooltip is shown', correct: false, because: 'The hook checks whether the page said no, and it did.' },
      { text: 'Nothing, and the tooltip is shown', correct: false, because: 'The getter calls the page’s handler. It is not lost.' },
      { text: 'An error, because a focus event cannot be cancelled', correct: false, because: 'The browser cannot cancel it, and React still marks its own event as prevented.' },
    ] },
    { id: 'after', kind: 'spot-bug', objective: 1, prompt: 'The help appears when Rotate gets the focus, and the tooltip does not. Which line is to blame?', sample: 'mistake-after-wrong.tsx', line: 10, because: '`onFocus` comes after the spread and replaces the getter’s. Pass it into `getTriggerProps`.' },
    { id: 'collection', kind: 'boolean', objective: 0, prompt: 'With a prop collection, a page can add its own `onFocus` and keep the hook’s.', answer: false, because: 'Spreading an object and writing `onFocus` keeps only one of them, whichever comes last.' },
    { id: 'again', kind: 'boolean', objective: 1, prompt: 'A getter should be called again at every render.', answer: true, because: 'What it returns depends on the state of that render, such as whether the tooltip is hidden.' },
    { id: 'same', kind: 'scenario', objective: 2, prompt: 'Every page shows the same tool button, with the same tooltip and no props of its own. What do you give them?', options: [
      { text: 'A component that uses the getters inside', correct: true, because: 'The pages need no freedom here. One line each is enough.' },
      { text: 'The hook, so that each page calls the getters itself', correct: false, because: 'Each page repeats the same wiring, for freedom that nobody uses.' },
      { text: 'A prop collection', correct: false, because: 'It still leaves the wiring to every page.' },
      { text: 'A state reducer', correct: false, because: 'Nobody wants to change what the hook decides.' },
    ] },
    { id: 'join', kind: 'identify', objective: 1, prompt: 'The page and the hook both give a value for the same prop. Which of these should the getter join?', options: [
      { text: '`aria-describedby`', correct: true, because: 'It is a list of ids, and both descriptions belong to the element.' },
      { text: '`role`', correct: false, because: 'An element has one role. If the page gives another, it means it.' },
      { text: '`title`', correct: false, because: 'Two titles joined make a sentence that nobody wrote.' },
      { text: '`id`', correct: false, because: 'An id is one word. Joined, it matches nothing.' },
    ] },
    { id: 'wish', kind: 'scenario', objective: 1, prompt: 'A new page needs Crop to show its help on focus, and keep the tooltip. What does it do?', options: [
      { text: 'Pass its `onFocus` to `getTriggerProps`', correct: true, because: 'The getter calls both, the page’s first.' },
      { text: 'Ask for an option `onTriggerFocus` in the hook', correct: false, because: 'That is one more option for one more wish, which getters make unneeded.' },
      { text: 'Write `onFocus` after `{...getTriggerProps()}`', correct: false, because: 'It replaces the getter’s, and the tooltip no longer opens on focus.' },
      { text: 'Copy the hook for this page', correct: false, because: 'The copy misses every later repair.' },
    ] },
  ],

  challenge: {
    title: 'Getters for a slideshow', kind: 'refactor', objective: 1,
    brief: 'An estate agent shows the photos of a house in a slideshow. `useSlideshow` hands out fixed props, and the agency’s page wants its own: it counts which photos people look at, and adds classes and names. With its own `onClick`, the buttons stop moving. Turn the props into getters.',
    instructions: [
      'Replace the fixed props with getters: `getRegionProps(props)`, `getPrevProps(props)`, `getNextProps(props)` and `getSlideProps(index, props)`. `current` stays.',
      'Everything that works now still works: Previous and Next go round, one photo is shown at a time, and the arrow keys move inside the slideshow.',
      'When the page gives a handler, it is called first, and the slideshow still moves. When the page calls `preventDefault`, it does not move.',
      'Every other prop of the page reaches its element.',
      'Two slideshows on one page keep their own photos, keys and ids.',
      'Change `HousePhotos` to use the getters. The checks use a page of their own, so try this part yourself.',
    ],
    hints: [
      'A getter is a function that takes the page’s props for one element. What does each element need from the hook, and what may it get from the page?',
      'Write `callAll(page, own)`: it calls the page’s handler, and then your own unless `event.defaultPrevented`.',
      'In each getter, take the page’s handler out of its props: `{ onClick, ...props }`. Spread `props`, then add what the hook must own, such as `id` and `hidden`, and finally the merged handler.',
      '`getPrevProps` and `getNextProps` differ only in the step. One helper, `getButtonProps(step, label, props)`, can make both.',
    ],
    starter: ['challenge/starter/slideshow.tsx', 'challenge/starter/app.tsx'],
    solution: ['challenge/solution/slideshow.tsx'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'The slideshow still decides the same things. What changed is **who may add to each element**: now the page can, through the getter, and nothing it adds can take the slideshow’s behaviour away.' },
      { type: 'code', sample: 'challenge/solution/slideshow.tsx', marks: [6, 14] },
      { type: 'prose', text: 'Each getter follows the same order: the hook’s defaults, the page’s props, what the hook must own, and the merged handler.' },
      { type: 'code', sample: 'challenge/solution/slideshow.tsx', marks: [21, 40] },
    ],
  },

  references: [
    { title: 'Kent C. Dodds: How to give rendering control to users with prop getters', url: 'https://kentcdodds.com/blog/how-to-give-rendering-control-to-users-with-prop-getters' },
    { title: 'Downshift: useSelect and its prop getters', url: 'https://www.downshift-js.com/use-select' },
    { title: 'WAI-ARIA: Tooltip pattern', url: 'https://www.w3.org/WAI/ARIA/apg/patterns/tooltip/' },
    { title: 'WAI-ARIA: Carousel pattern', url: 'https://www.w3.org/WAI/ARIA/apg/patterns/carousel/' },
  ],
}
