import type { Lesson } from '@/content/schema'

export const lesson: Lesson = {
  id: 'layout-effects',
  cast: { frame: ['AquariumMap'], circle: ['tank'], square: ['TankLabel'], ring: ['side'], bar: ['useLayoutEffect'] },

  recap: {
    idea: '`useLayoutEffect` runs after React has changed the page and before the browser paints it. Measure there, set the state, and nobody sees the first try.',
    sample: 'tank-label.tsx',
    use: ['The place or size of a part depends on how big it turned out', 'A list has to be scrolled before anybody sees it'],
    avoid: ['CSS can do it, or you can tell without measuring', 'Nobody sees the result: sending, saving, preparing'],
    remember: [
      'The browser waits for a layout effect. Keep it short.',
      'Measure what your own change does not move.',
      'Give it a list, and set a number or a word, not a new object.',
      'It does not run on the server.',
      '`useInsertionEffect` is for libraries that add CSS.',
    ],
  },

  discover: [
    { type: 'prose', text: 'You are building the map of an aquarium. A visitor chooses a `tank`, and `TankLabel` says beside it what lives there. The label belongs on the right. Near the edge of the map there is no room, so there it has to go to the left.' },
    { type: 'prose', text: 'How much room it needs depends on the text, the font and the width of the map. Nobody knows that before the label is on the page.' },
    { type: 'evolution', steps: [
      { label: '1. Always on the right side', note: 'The label of the sharks **is cut off** at the edge of the map.', sample: 'code-1.tsx', marks: [4, 4] },
      { label: '2. Measured in an effect', note: 'The effect measures the label and sends it to the left. It ends in the right place, but **it jumps**. The browser has already painted it on the right, for a moment. On a slow phone, the moment is long.', sample: 'code-2.tsx', marks: [8, 13] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**You need the page to build the page.** The label has to be there to be measured, and measured to be placed.',
      '**It is easy to miss.** On a fast computer, the wrong picture lasts for a sixtieth of a second. Sometimes it does not come at all.',
      '**It adds up.** Menus, hints and tables that settle after they appear make a page feel restless.',
    ] },
    { type: 'prose', text: 'The label has to be measured after React has put it on the page, and before the browser shows it.' },
  ],

  concept: [
    { type: 'prose', text: 'React changes the page first. A moment later, the browser paints it. `useLayoutEffect` runs in between: the new elements are there and can be measured, but nobody has seen them.' },
    { type: 'prose', text: 'If it sets state, React renders again at once, still before the paint. So `TankLabel` renders twice when its `side` changes, and the visitor sees only the second.' },
    { type: 'heading', text: 'Three effects, three moments' },
    { type: 'table', head: ['The hook', 'When it runs, and what for'], rows: [
      ['`useInsertionEffect`', 'First, before new elements are in their refs. For libraries that add CSS'],
      ['`useLayoutEffect`', 'Next, with the refs filled, before the paint. For measuring and placing'],
      ['`useEffect`', 'Last, usually after the paint. For everything else'],
    ] },
    { type: 'prose', text: 'All three look the same: a function, a cleanup and a list of dependencies. Within each kind, the effects of children run before those of their parents.' },
    { type: 'callout', title: 'After a click', text: 'React often runs even `useEffect` before the paint after a click. That does not save the label: the state it sets waits for the next picture. So choose the hook by what must not be seen, and not by what your own computer shows.' },
    { type: 'heading', text: 'Do you have to measure?' },
    { type: 'list', items: [
      '**Can you tell without it?** If labels may always go left on the right half of the map, the place of the `tank` is enough.',
      '**Can CSS do it?** In newer browsers, anchor positioning places a label beside a button, and `position-try-fallbacks` turns it round at the edge. Check that your visitors’ browsers have it.',
      '**Otherwise, measure**, in `useLayoutEffect`.',
    ] },
    { type: 'heading', text: 'Measure well' },
    { type: 'list', items: [
      '**Measure what your change does not move.** The width of the label is the same on both sides. Where it stands is not.',
      '**List what the size depends on.** Here that is the `tank`. Without a list, it measures after every render.',
      '**The window can change too.** The list knows nothing about that. A `ResizeObserver` does, as in Browser APIs.',
    ] },
    { type: 'heading', text: 'What it costs' },
    { type: 'prose', text: 'The browser waits. A layout effect that takes 300 milliseconds holds back everything in that update for 300 milliseconds. Measuring makes the browser work out the layout early, and the second render comes on top. For one label that is nothing. For a thousand rows, look for another way.' },
    { type: 'heading', text: 'On the server' },
    { type: 'prose', text: 'No effect runs there, because there is nothing to measure. The HTML has the first `side`, and visitors see it until React takes over the page. A label that opens after a click is not in the HTML, so it has no such problem. One that is open from the start can stay hidden until it has been measured.' },
    { type: 'heading', text: 'And useInsertionEffect?' },
    { type: 'prose', text: 'Some libraries write CSS while the app runs. A rule that is added after a label was measured makes the measurement wrong. So `useInsertionEffect` runs first. It has no use for anything else: a new element is not in its ref yet, and it may not set state.' },
    { type: 'prose', text: 'An app with CSS files, CSS Modules or Tailwind never needs it. Since React 19, a `<style>` with `href` and `precedence` is another way: React puts it into the `<head>` once, and it works on the server too.' },
    { type: 'callout', title: 'Pattern or API?', text: 'All three are **React APIs**. `useLayoutEffect` came with React 16.8, and `useInsertionEffect` with React 18. Before React 19, React warned about `useLayoutEffect` on the server. It no longer does.' },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Effects** explains lists and cleanups, which are the same here.',
      '**Removing Unnecessary Effects** helps when nothing has to be measured.',
      '**Portals** takes a label out of a box that would cut it off.',
      '**Browser APIs** watches sizes that change.',
    ] },
  ],

  implementation: [
    {
      stage: 'basic', title: 'Scroll before anybody looks', sample: 'feeding-log.tsx',
      notes: [
        { lines: [6, 9], text: 'The list already has the new entry, so its height is right. It is scrolled before it is painted.' },
        { lines: [9, 9], text: 'Only a new list of entries scrolls it. Other renders leave the reader where they are.' },
      ],
    },
    {
      stage: 'improved', title: 'Measure, then place', sample: 'tank-label.tsx',
      notes: [
        { lines: [6, 6], text: 'The first try. It is right for most tanks, and those labels render once.' },
        { lines: [9, 11], text: 'The width of the label and of the map say where the label **would** end on the right. That is true on whichever side it stands now.' },
        { lines: [12, 12], text: 'If the `side` stays the same, React does nothing more. If not, it renders again before the paint.' },
        { lines: [13, 13], text: 'Another `tank` has another text, so it is measured again.' },
      ],
    },
    {
      stage: 'recommended', title: 'Open from the start', sample: 'open-label.tsx',
      notes: [
        { lines: [9, 9], text: '`null` means: not measured yet. That is what the server sends.' },
        { lines: [21, 21], text: 'Hidden this way, the label still takes up its size, so it can be measured. With `display: none` its width would be 0.' },
        { lines: [21, 21], text: 'It appears when React has taken over the page. If the text matters more than the place, show it at once and let it move.' },
      ],
    },
    {
      stage: 'real-world', title: 'A small style library', sample: 'use-css.tsx',
      notes: [
        { lines: [7, 7], text: 'The name comes from the CSS, so the same CSS always has the same class.' },
        { lines: [9, 15], text: 'The rule is on the page before any layout effect measures. A thousand signs add it once.' },
        { lines: [26, 29], text: 'On the server the class is in the HTML, but the rule is not. A real library also has to collect the rules there.' },
      ],
    },
  ],

  playground: {
    files: ['tank-label.tsx', 'aquarium-map.tsx', 'tanks.ts'], entry: 'aquarium-map.tsx', component: 'AquariumMap',
    tryThis: [
      'Choose tank 3, then 2. Give Rays a longer text in `tanks.ts`. Where is its label now?',
      'Make `TankLabel` slow: `for (const t = Date.now(); Date.now() - t < 400;);` as its first line. When does label 3 come?',
      'Now write `useEffect` in place of `useLayoutEffect`. What do you see first?',
    ],
  },

  mistakes: [
    { title: 'Work that nobody sees', kind: 'performance', wrong: 'mistake-unseen-wrong.tsx', right: 'mistake-unseen-right.tsx', why: 'Preparing the tour takes 300 milliseconds, and the name of the tank appears only after that. Changing to `useEffect` is not enough: after a click, React often runs that before the paint too. For fast work it is all you need. For slow work, wait for the next frame, start after it, and cancel it when another tank is chosen.' },
    { title: 'A new object after every render', kind: 'implementation', wrong: 'mistake-loop-wrong.tsx', right: 'mistake-loop-right.tsx', why: 'The page stops with “Maximum update depth exceeded”. Without a list, the effect runs after every render. It sets a new object, which is never equal to the last, so React renders again, for ever. Set the number itself, and list what it depends on. The lint rule for hooks warns about the missing list.' },
    { title: 'Measuring where the label is now', kind: 'assumption', wrong: 'mistake-place-wrong.tsx', right: 'tank-label.tsx', why: 'Choose tank 3, and its label goes to the left. Choose tank 1, and the label stays on the left, cut off at the other edge. It no longer passes the right edge, because it was moved. So the effect sees no problem. Work out from its width whether it **would** fit on the right.' },
    { title: 'CSS that comes after the measuring', kind: 'implementation', wrong: 'mistake-css-wrong.tsx', right: 'mistake-css-right.tsx', why: 'The letters are big, but the width is that of small ones. The sign is a child, so its layout effect ran first, before its parent added the rule. An insertion effect runs before all layout effects. Better still, put the rule into a CSS file, and there is nothing to run.' },
  ],

  assessment: [
    { id: 'order', kind: 'predict', objective: 1, prompt: '`AquariumMap` appears for the first time. In which order are the four lines logged?', sample: 'question-order.tsx', options: [
      { text: 'Label: layout, AquariumMap: layout, Label: effect, AquariumMap: effect', correct: true, because: 'All layout effects come before all effects, and within each kind the child comes first.' },
      { text: 'Label: layout, Label: effect, AquariumMap: layout, AquariumMap: effect', correct: false, because: 'React does not finish one component first. It finishes one kind of effect first, for all of them.' },
      { text: 'AquariumMap: layout, Label: layout, AquariumMap: effect, Label: effect', correct: false, because: 'The kinds are in the right order, but children run before their parents.' },
      { text: 'Label: effect, AquariumMap: effect, Label: layout, AquariumMap: layout', correct: false, because: 'That is the order in the code. The kind of effect decides, and layout effects run first.' },
    ] },
    { id: 'which', kind: 'identify', objective: 0, prompt: 'Which of these belongs in a layout effect?', options: [
      { text: 'Making a text smaller until it fits on its sign', correct: true, because: 'The size has to be measured, and nobody should see the text spill over first.' },
      { text: 'Loading the feeding times', correct: false, because: 'The answer comes long after the paint. There is nothing to wait for.' },
      { text: 'Counting how often a tank was chosen', correct: false, because: 'Nobody sees it, and the click is the place to count.' },
      { text: 'Showing the number of tanks on the map', correct: false, because: 'It can be calculated while rendering, from the list.' },
    ] },
    { id: 'spot', kind: 'spot-bug', objective: 1, prompt: 'A long text should go below its tank. When a label appears, it always has the class for beside. Which line is to blame?', sample: 'question-insertion.tsx', line: 8, because: 'In an insertion effect, a new element is not in its ref yet, so nothing is measured. Later, React does not allow it to set state either. `useLayoutEffect` can do both.' },
    { id: 'server', kind: 'boolean', objective: 2, prompt: 'For a page from the server, `useLayoutEffect` measures the label before the HTML is sent.', answer: false, because: 'No effect runs on the server. It runs in the browser, when React takes over the page, and until then visitors see the HTML as it came.' },
    { id: 'slow', kind: 'single', objective: 2, prompt: 'After a click, a layout effect takes half a second. What does the visitor see in that time?', options: [
      { text: 'The page as it was before the click', correct: true, because: 'The new page is ready, but the browser cannot paint it before the effect has finished.' },
      { text: 'The new page, with the label in its first place', correct: false, because: 'That would need a paint, and the layout effect holds it back.' },
      { text: 'A blank page', correct: false, because: 'The last picture stays on the screen until there is a new one.' },
      { text: 'The new page, except for the part with the effect', correct: false, because: 'The browser paints the page as a whole. All of it waits.' },
    ] },
    { id: 'hint', kind: 'scenario', objective: 0, prompt: 'A hint jumps from below its button to above it when there is no room. It is measured in an effect. What do you change?', options: [
      { text: 'Measure in `useLayoutEffect`, and set the state there', correct: true, because: 'React renders again before the paint, so only the last place is seen.' },
      { text: 'Fade the hint in, so that the jump is harder to see', correct: false, because: 'It still jumps, only half transparent, and now it also comes later.' },
      { text: 'Measure in `useInsertionEffect`, which runs even earlier', correct: false, because: 'It is too early: a new element is not in its ref, and state may not be set.' },
      { text: 'Wrap the hint in `memo`', correct: false, because: 'The second render is needed. It only has to come before the paint.' },
    ] },
    { id: 'styles', kind: 'scenario', objective: 1, prompt: 'Your app uses CSS Modules. A colleague wants to add a rule with `useInsertionEffect`, because it is the fastest effect. What do you say?', options: [
      { text: 'Put the rule into the CSS file', correct: true, because: 'Then it is there before React starts, also in a page from the server, and no effect has to run.' },
      { text: 'Good idea: it runs before the paint', correct: false, because: 'It is not faster, only earlier. And every visitor waits for React to get a rule that never changes.' },
      { text: 'Use `useLayoutEffect` for it', correct: false, because: 'Then the rule comes after children have measured themselves without it.' },
      { text: 'Use `useEffect`, so that it does not hold back the page', correct: false, because: 'Then the page can be painted without the rule first.' },
    ] },
  ],

  references: [
    { title: 'React: useLayoutEffect', url: 'https://react.dev/reference/react/useLayoutEffect' },
    { title: 'React: useInsertionEffect', url: 'https://react.dev/reference/react/useInsertionEffect' },
    { title: 'MDN: Using CSS anchor positioning', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_anchor_positioning/Using' },
  ],
}
