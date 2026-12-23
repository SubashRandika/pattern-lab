import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'browser-apis',
  cast: { frame: ['LongReadPage'], square: ['useCurrentSection'], circle: ['watch'], ring: ['current'], bar: ['IntersectionObserver', 'observer'], triangle: ['useShare'] },

  recap: {
    idea: 'Give each browser API the shape React needs. A watcher for elements starts in a ref callback and stops in its cleanup. A request to the person starts in a click, asks whether the API exists, and has an answer for no.',
    sample: 'recap.tsx',
    use: ['A part follows where elements are, how big they are, or what the browser allows', 'Several components need the same browser API: wrap it in a hook'],
    avoid: ['CSS can do it, such as a container query for a layout that depends on the width'],
    remember: [
      'One observer can watch many elements. Make it once.',
      'A ref callback written in the JSX runs again after every render.',
      'A closed share sheet rejects with `AbortError`. It is not a failure.',
      'Read what the browser keeps with `useSyncExternalStore`.',
    ],
  },

  discover: [
    { type: 'prose', text: 'A science magazine publishes long reads on its website and in its app. Beside the article, a contents list should mark the section the reader is in. Under the title, Share should hand the article to the phone’s share sheet.' },
    { type: 'evolution', steps: [
      { label: '1. Measure at every scroll', note: 'The contents follows the reader. But **every scroll event measures every section**, and a page that scrolls sends a great many of them: for four sections, or for forty.', sample: 'contents-1.tsx', marks: [8, 13] },
      { label: '2. An observer', note: '`IntersectionObserver` says when an element enters a part of the window, so nothing has to measure. You start it in an effect, and hand it the sections on the page. **The contents never marks anything**: the effect runs when the page appears, and the sections arrive from the server afterwards.', sample: 'contents-2.ts', marks: [7, 13] },
      { label: '3. Share', note: 'Share works on the phone. On a browser without a share sheet, in a frame where the browser refuses, and when the reader closes the sheet without choosing, it says the same: **“Sharing failed”**. Only one of those is a failure, and none of them helps the reader.', sample: 'share-1.tsx', marks: [6, 13] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**The browser works on its own time.** An observer reports when it is ready. You only listen.',
      '**Elements come and go.** A watcher has to start for each element that appears, and stop for each one that leaves, not just once.',
      '**Some APIs need the person.** Sharing, copying and location can be missing, refused or cancelled, and each needs another answer.',
    ] },
    { type: 'prose', text: 'You need to know which shape each kind of browser API takes in React.' },
  ],

  concept: [
    { type: 'prose', text: 'The browser offers a great many APIs. In React they come in four shapes, and the shape decides where the code goes.' },
    { type: 'list', items: [
      '**A value that announces its changes**, such as `matchMedia`, `navigator.onLine` or `document.fullscreenElement`: read it with `useSyncExternalStore`.',
      '**Something to start and stop**, such as the wake lock, `watchPosition` or a timer: an effect with a cleanup.',
      '**A watcher for elements**, such as `IntersectionObserver`, `ResizeObserver` or `MutationObserver`: a ref callback with a cleanup.',
      '**A request to the person**, such as `share`, the clipboard, location or notifications: an event handler, and an answer for no.',
    ] },
    { type: 'prose', text: 'The first two have lessons of their own: **External Stores** and **Effects**. This lesson is about the last two.' },
    { type: 'heading', text: 'A watcher for elements' },
    { type: 'prose', text: 'An observer is made once, and told which elements to watch. React makes the elements one by one, as they appear, and a ref callback is called exactly then: with the element when it appears, and its cleanup when it leaves.' },
    { type: 'list', items: [
      '**Make the observer once.** One `IntersectionObserver` can watch many elements, and reports only those that changed.',
      '**Keep the ref callback the same function.** One written in the JSX runs again after every render, and a new observer reports at once.',
      '**Do not look for elements in an effect.** It runs once, before the elements that arrive later exist.',
    ] },
    { type: 'prose', text: 'An observer reports each element it begins to watch once, in view or not, and after that each change. `observe(null)` throws a `TypeError`. In a frame from another origin, such as an embedded page or this playground, the browser ignores `rootMargin` unless `root` is the frame’s own `document`.' },
    { type: 'heading', text: 'A request to the person' },
    { type: 'list', items: [
      '**Start it in a click.** The person should know why the browser asks. `share` works only right after one.',
      '**Ask whether it exists.** `\'share\' in navigator` is false in a browser without a share sheet.',
      '**Answer every no.** `AbortError` means the person closed the sheet: say nothing. `NotAllowedError` means the browser refused: offer another way, such as copying the link.',
    ] },
    { type: 'callout', title: 'In the playground', text: 'The playground runs your code in a frame that may not share, copy, ask for a location or fill the screen. There, `share` and the clipboard reject with `NotAllowedError`. It is a good place to see your answers for no.' },
    { type: 'callout', title: 'Pattern or API?', text: 'Wrapping a browser API in a hook is a **logic reuse pattern**. The APIs themselves come from the browser, not from React.' },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**External Stores** reads values that the browser keeps, with `useSyncExternalStore`.',
      '**Effects** starts and stops what lives as long as a component.',
      '**Refs** explains ref callbacks and their cleanups.',
      '**Custom Hooks** wraps logic like this for other components.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'One element, one watcher', sample: 'use-in-view.tsx',
      notes: [
        { lines: [7, 7], text: '`useCallback` keeps `watch` the same function, so React calls it once for the figure.' },
        { lines: [8, 8], text: 'React never calls a ref callback that returns a cleanup with `null`. The check is for TypeScript.' },
        { lines: [9, 11], text: 'The figure has appeared: start a watcher for it, and return how to stop it.' },
        { lines: [18, 21], text: 'The diagram moves only while someone can see it.' },
      ],
    },
    {
      stage: 'improved', title: 'One watcher for many elements', sample: 'use-current-section.ts',
      notes: [
        { lines: [6, 6], text: 'One observer for the page, made the first time a section needs it.' },
        { lines: [10, 12], text: 'The observer reports what changed. `rootMargin` shrinks the window to its top 30%: a section that enters it is the one being read. `root: document` keeps that true inside a frame.' },
        { lines: [13, 15], text: 'Each section is handed over when it appears, and taken away when it leaves.' },
      ],
    },
    {
      stage: 'recommended', title: 'A request to the person', sample: 'share-button.tsx',
      notes: [
        { lines: [21, 21], text: 'No share sheet in this browser: copy the link instead.' },
        { lines: [22, 26], text: 'A closed sheet is not a failure. Anything else is: offer to copy.' },
        { lines: [9, 17], text: 'Copying can be refused too. Then the address bar is the way round.' },
        { lines: [36, 38], text: 'Everything starts in a click. The status says what happened.' },
      ],
    },
    {
      stage: 'typescript', title: 'What a no means', sample: 'share-errors.ts',
      notes: [
        { lines: [2, 2], text: '`catch` gives `unknown`. The function says what it can mean.' },
        { lines: [3, 3], text: '`instanceof DOMException` lets TypeScript read `name`. A missing `share` throws a `TypeError`, which counts as failed.' },
        { lines: [4, 5], text: 'The two answers a person, or the browser, can give.' },
      ],
    },
  ],

  playground: {
    files: ['long-read.tsx', 'use-current-section.ts', 'share-button.tsx', 'share-errors.ts', 'sections.ts'], entry: 'long-read.tsx', component: 'LongReadPage',
    tryThis: [
      'Scroll the article, and watch the contents. Log the entries in the observer’s callback: what does it report when the sections arrive?',
      'Press Share. The playground’s frame refuses it: what does the page offer, and what happens when you take it?',
      'Log in `watch`. How often is it called while you scroll, and how many observers does the page make?',
    ],
  },

  applications: [
    { title: 'Images and videos near the view', why: 'Images load late with `loading="lazy"` and no JavaScript. An observer is for what HTML cannot do, such as pausing a video that leaves the view.' },
    { title: 'Lists that load more', why: 'An observer on an element at the end of the list loads the next page when it comes into view.' },
    { title: 'Charts that fit their box', why: 'A chart that draws itself to its width needs `ResizeObserver`. A layout that only changes columns needs a container query.' },
    { title: 'Share and copy buttons', why: 'A click, a check that the API exists, and an answer for each no.', sample: 'share-button.tsx' },
    { title: 'Reading mode', why: 'Whether the page fills the screen is a value the browser keeps. Read it, and listen for `fullscreenchange`.' },
  ],

  mistakes: [
    { title: 'An observer made at every render', kind: 'performance', wrong: 'mistake-observer-wrong.tsx', right: 'mistake-observer-right.tsx', why: 'The ref callback is written in the JSX, so it is a new function at every render. React stops the old observer and calls the new callback, which makes a new observer, and a new observer reports at once. While the diagram is in view, the count climbs about 60 times a second, without end. `useCallback` makes the callback once.' },
    { title: 'An observer where CSS would do', kind: 'overengineering', wrong: 'mistake-css-wrong.tsx', right: 'mistake-css-right.tsx', why: 'The hook measures the box, and React draws again. The first render has no width, so it shows one column, and only the next one shows two. A container query does it in the browser’s own layout, from the first frame, without JavaScript.' },
    { title: 'A copy of what the browser knows', kind: 'assumption', wrong: 'mistake-copy-wrong.tsx', right: 'mistake-copy-right.tsx', why: 'Escape takes the page out of full screen without asking React. The copy in state still says full, so the button still says Leave reading mode. Read `document.fullscreenElement` with `useSyncExternalStore`, and listen for `fullscreenchange`.' },
    { title: 'The current section in colour only', kind: 'accessibility', wrong: 'mistake-colour-wrong.tsx', right: 'mistake-colour-right.tsx', why: 'A colour says nothing to a screen reader, and little to people who see colours differently. `aria-current="true"` tells assistive technology which link is the current one, and bold shows it without colour.' },
  ],

  assessment: [
    { id: 'first', kind: 'predict', objective: 1, prompt: 'Both items are far below the window. What does the observer log as soon as it starts?', sample: 'question-first.tsx', options: [
      { text: '`hive false, comb false`, once', correct: true, because: 'An observer reports each element it begins to watch, in view or not, in one call. After that it reports only changes.' },
      { text: 'Nothing, until the reader scrolls', correct: false, because: 'It reports at the start too, so code that runs on each report must expect it.' },
      { text: '`hive true, comb true`', correct: false, because: '`isIntersecting` says whether the element is in view, and these are not.' },
      { text: 'An error, because the items are not in view', correct: false, because: 'An observer may watch any element on the page, wherever it is.' },
    ] },
    { id: 'null', kind: 'boolean', objective: 1, prompt: '`observer.observe(null)` does nothing, so it is safe to call before the element exists.', answer: false, because: 'It throws a `TypeError`: the argument is not an `Element`. Hand the element over when React has it, from a ref callback.' },
    { id: 'many', kind: 'boolean', objective: 1, prompt: 'One `IntersectionObserver` can watch many elements.', answer: true, because: 'Call `observe` for each of them. Each report says which element it is about, in `entry.target`.' },
    { id: 'late', kind: 'spot-bug', objective: 1, prompt: 'The footnotes are never marked as read. Which line misses them?', sample: 'question-late.tsx', line: 12, because: 'The effect runs once, while “Loading the notes…” is shown, so `list.current` is `null`, and nothing is observed. A ref callback on the `<ol>` would start the observer when the list appears.' },
    { id: 'shape', kind: 'identify', objective: 0, prompt: 'The page should follow `matchMedia(\'(prefers-reduced-motion: reduce)\')`, which the reader can change at any time. Which shape fits?', options: [
      { text: '`useSyncExternalStore`', correct: true, because: 'It is a value that the browser keeps, and it announces its changes.' },
      { text: 'A ref callback', correct: false, because: 'There is no element to watch.' },
      { text: 'An event handler', correct: false, because: 'Nothing is clicked. The browser changes the value.' },
      { text: 'An effect that reads it once', correct: false, because: 'It would miss every later change.' },
    ] },
    { id: 'ask', kind: 'scenario', objective: 2, prompt: 'The magazine wants to show events near the reader. When should the page ask the browser for the location?', options: [
      { text: 'When the reader presses “Events near me”', correct: true, because: 'The browser asks the reader, who then knows why. A no needs a way round, such as choosing a town.' },
      { text: 'As soon as the article opens', correct: false, because: 'The reader does not know why yet, and is more likely to say no.' },
      { text: 'Once a day, in the background', correct: false, because: 'A request to the person belongs to a moment when the person is there and has asked for something.' },
      { text: 'After every render, in an effect', correct: false, because: 'It would ask again and again, for a reader who did nothing.' },
    ] },
    { id: 'cancel', kind: 'single', objective: 2, prompt: 'The reader taps Share, and closes the share sheet without choosing. `navigator.share` rejects. What should the page show?', options: [
      { text: 'Nothing', correct: true, because: 'The rejection is an `AbortError`: the reader changed their mind.' },
      { text: '“Sharing failed”', correct: false, because: 'Nothing failed.' },
      { text: 'A button to copy the link', correct: false, because: 'That is the answer for a refusal, `NotAllowedError`.' },
      { text: 'The share sheet again', correct: false, because: 'The reader has just closed it.' },
    ] },
  ],

  challenge: {
    title: 'A contents list that follows the reader', kind: 'fix', objective: 1,
    brief: 'The long read’s contents never marks a section: its observer starts before the sections arrive, and nothing ever stops it. Share says “Sharing failed” in every browser without a share sheet, and whenever a reader closes the sheet.',
    instructions: [
      'The contents marks the section in view with `aria-current="true"` on its link.',
      'Sections that arrive after the page are watched too.',
      'One `IntersectionObserver` watches every section, and the page makes it once.',
      'When the article leaves, nothing is watched any more.',
      'Share hands the title and the address to `navigator.share`.',
      'Where there is no `navigator.share`, Share copies the address with `navigator.clipboard.writeText`, and says “Link copied”.',
      'Closing the share sheet shows nothing. When the browser refuses, offer a button that copies the link, such as “Copy the link instead”.',
    ],
    hints: [
      'The sections arrive one render after the page. What does React call each time an element with a `ref` appears?',
      'Give each `<section>` `ref={watch}`, and make `watch` with `useCallback`. Keep the observer in a ref: `observer.current ??= new IntersectionObserver(…)`.',
      'Return `() => watching.unobserve(section)` from `watch`. React calls it when the section leaves.',
      'Before sharing, ask `\'share\' in navigator`. In `catch`, compare the error’s `name` with `\'AbortError\'`.',
    ],
    starter: ['challenge/starter/long-read.tsx', 'challenge/starter/app.tsx'],
    solution: ['challenge/solution/long-read.tsx'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'Two shapes, each in its place. The observer is a watcher for elements, so a ref callback hands it each section as it appears, and takes it back as it leaves. Sharing is a request to the person, so it starts in the click, and each no has an answer of its own.' },
      { type: 'code', sample: 'challenge/solution/long-read.tsx', marks: [5, 20] },
      { type: 'prose', text: 'The observer is made in `watch`, the first time a section appears, and not in an effect: when the page appears, there may be no section yet.' },
    ],
  },

  references: [
    { title: 'MDN: Intersection Observer API', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API' },
    { title: 'MDN: Navigator.share()', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Navigator/share' },
    { title: 'MDN: Clipboard.writeText()', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Clipboard/writeText' },
    { title: 'MDN: Element fullscreenchange event', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Element/fullscreenchange_event' },
    { title: 'MDN: Container queries', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries' },
    { title: 'React DOM: The ref callback function', url: 'https://react.dev/reference/react-dom/components/common#ref-callback' },
  ],
}
