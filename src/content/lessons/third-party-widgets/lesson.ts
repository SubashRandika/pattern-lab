import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'third-party-widgets',
  cast: { frame: ['SightingsPage'], square: ['SightingsMap'], circle: ['box'], triangle: ['TileMap'], ring: ['selected'], bar: ['onSelect'] },

  recap: {
    idea: 'Give the library an empty element, and leave the inside to it. One effect makes the widget and destroys it. Others pass on what changed, through its methods.',
    sample: 'map-basic.tsx',
    use: ['A map, an editor, a chart or a player that is not written for React', 'Older code of your own that changes the page by itself'],
    avoid: ['A good React component does the same', 'HTML or CSS can do it'],
    remember: [
      'React puts nothing into the element of the library.',
      'What must not start again goes into an effect of its own.',
      'Listen once, and call an effect event.',
      'Do not hand back to the widget what it has just told you.',
      'Offer another way for people who cannot use it.',
    ],
  },

  discover: [
    { type: 'prose', text: 'A birdwatching club shows on a map what its members see today. You chose a map library, `TileMap`. It is not written for React: you give it an element, and it draws there by itself. Ours is a small stand-in for a real one, so that you can read all of it in the playground. `SightingsPage` has the list of birds, and `SightingsMap` should show them.' },
    { type: 'evolution', steps: [
      { label: '1. Draw it again', note: 'An effect makes the map with all its birds, and lists everything it uses. Somebody zooms in on the pond and clicks on the heron. **The map jumps back** to where it began. The click rendered the page, `onSelect` was a new function, and the effect made a new map.', sample: 'map-1.tsx', marks: [10, 15] },
      { label: '2. Draw it once', note: 'With an empty list and the lint rule switched off, the zoom stays. But a member reports a swift, and **it never appears on the map**. The map knows only the birds it was made with.', sample: 'map-2.tsx', marks: [10, 16] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**Two sides change one page.** React has its elements, and the library has its own. Neither knows what the other does.',
      '**React describes, the library obeys.** You tell React what the page looks like. You tell a library what to do next.',
      '**The map remembers things.** The zoom is nowhere in your state. Whoever makes a new map loses it.',
    ] },
    { type: 'prose', text: 'The map has to live as long as the component, and still learn about every change. How do you divide the work?' },
  ],

  concept: [
    { type: 'prose', text: 'You write one component that stands between the two sides. To the page, `SightingsMap` looks like any other component, with props. To the library, it is the code that calls its methods.' },
    { type: 'code', sample: 'sightings-map.tsx', marks: [12, 26] },
    { type: 'heading', text: 'Four jobs' },
    { type: 'table', head: ['Job', 'Where'], rows: [
      ['Give it a place', 'An empty `<div>` with a ref: the `box`'],
      ['Make it, and destroy it', 'One effect, whose list holds only what the library cannot change later'],
      ['Tell it what changed', 'An effect for each thing that has a method, such as `setMarks`'],
      ['Hear what happened', 'A listener, added once, that calls an effect event'],
    ] },
    { type: 'prose', text: 'React runs the effects of a component in the order they are written. So the map is there when the second effect hands it the birds.' },
    { type: 'heading', text: 'Whose element is it?' },
    { type: 'prose', text: 'React leaves an empty element alone. It does not look inside, and does not remove what others put there. So the rule is simple: **the `box` belongs to React, and everything inside it to the library.**' },
    { type: 'list', items: [
      '**Put no children into the `box`.** The library throws them away, and React then fails when it wants to remove them.',
      '**Give a library an element of its own.** Some put a frame around the element you hand them. When React later removes that element, it is no longer where React left it. A `<div>` around it avoids this.',
      '**Style around it.** Libraries add classes to the `box`. When your `className` changes, React writes the whole attribute, and theirs are gone.',
    ] },
    { type: 'heading', text: 'React inside the widget' },
    { type: 'prose', text: 'Often the library opens a place that you would like to fill yourself, such as a popup. Ask it for the element, keep the element in state, and render into it with a portal. The content still belongs to your page, so context and events work as usual. Close the popup only through the library, and never empty it by hand.' },
    { type: 'heading', text: 'Who owns the view?' },
    { type: 'prose', text: 'The map keeps its own zoom, and that is good: moving it renders nothing. If the page has to know the zoom, listen for it. If the page has to change it, call a method. Do not do both with one state and an effect, because most libraries also announce the changes that you ask for.' },
    { type: 'heading', text: 'Loading it' },
    { type: 'prose', text: 'Such libraries can be large, and some read `window` as soon as they are imported. On a server there is none, and the page fails. In Next.js, load your component with `dynamic(() => import(…), { ssr: false })`, in a Client Component. The server then sends the placeholder you choose, and the library arrives as a file of its own.' },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['Years of work on maps, editors or charts', 'React’s view of what is inside: it cannot check or repair it'],
      ['One component that hides the library from your pages', 'Some work with every large update of the library'],
      ['The state of the widget survives your renders', 'Its first picture on the server'],
    ] },
    { type: 'callout', title: 'Pattern or API?', text: 'Wrapping a widget is a matter of **architecture**: where the border between two systems runs. It uses React’s refs, effects and portals. First look for a wrapper that the makers of the library offer.' },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Effect Events** explains why the listener is added only once.',
      '**Portals** puts React content into another element.',
      '**Imperative Handles** lets a page call `flyTo` or `play` on your component.',
      '**Code Splitting** loads a large library when it is needed.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'Make, change, destroy', sample: 'map-basic.tsx',
      notes: [
        { lines: [8, 15], text: 'The map is made when the component appears, and destroyed when it leaves. Nothing else makes a new one.' },
        { lines: [17, 19], text: 'New marks go to the map that is there. It works out by itself which ones to add and remove.' },
        { lines: [21, 21], text: 'The element has a ref and no children.' },
      ],
    },
    {
      stage: 'improved', title: 'Hear what happens', sample: 'sightings-map.tsx',
      notes: [
        { lines: [14, 14], text: 'The library keeps this one listener as long as the map lives.' },
        { lines: [10, 10], text: 'The event calls the newest `onSelect`. The page may write it as an inline function.' },
        { lines: [20, 20], text: 'So the list is honestly empty: the effect uses nothing that could change.' },
      ],
    },
    {
      stage: 'recommended', title: 'Your own content in its popup', sample: 'popup-map.tsx',
      notes: [
        { lines: [20, 20], text: 'This map can say when it is ready. Then it goes into state, and the effects below run again with it.' },
        { lines: [21, 21], text: 'The library opens an empty popup and moves it with the map. It announces the element, or `null` when the popup closes.' },
        { lines: [38, 38], text: 'React fills it. Whatever the page passes as children can use its context and its state.' },
        { lines: [32, 32], text: 'The library removes the popup as a whole. The content is still in it, and React takes it out safely.' },
      ],
    },
    {
      stage: 'real-world', title: 'A real editor: CodeMirror', sample: 'note-editor.tsx',
      notes: [
        { lines: [18, 25], text: 'The same shape: an element, an object that is made, and `destroy`.' },
        { lines: [28, 34], text: 'The page owns the text. The editor is changed only if it shows something else, so typing does not go round.' },
        { lines: [9, 11], text: 'The editor also announces the text that the page has just put in. That is not news, so the page does not hear of it.' },
        { lines: [17, 17], text: 'A name for screen readers. A widget has no `<label>`, so look for its own way.' },
      ],
    },
  ],

  playground: {
    files: ['sightings-map.tsx', 'sightings-page.tsx', 'tile-map.ts', 'sightings.ts'], entry: 'sightings-page.tsx', component: 'SightingsPage',
    tryThis: [
      'Zoom in, report a bird, and click on a bird. Does the zoom stay?',
      'List `sightings` in the first effect of `SightingsMap`. Zoom in, and report again.',
      'Write a word inside the `<div>` of `SightingsMap`. Where is it?',
    ],
  },

  applications: [
    { title: 'Maps', why: 'They load pictures, move and zoom by themselves. Your data goes in as marks, and clicks come out.', sample: 'sightings-map.tsx' },
    { title: 'Text and code editors', why: 'They handle the cursor, undo and huge texts. The page exchanges only the text with them.', sample: 'note-editor.tsx' },
    { title: 'Charts', why: 'Many draw on a canvas, where React has no elements at all. New numbers go through a method, so the chart can move from the old to the new.' },
    { title: 'Payment fields', why: 'The provider puts a frame of its own into your `<div>`, so that card numbers never touch your code. You hear only whether the card is valid.' },
    { title: 'Old parts of your own app', why: 'A page moves to React step by step. A part that still works by itself can stay in a `<div>` until its turn comes.' },
  ],

  mistakes: [
    { title: 'React and the library in one element', kind: 'implementation', wrong: 'mistake-loading-wrong.tsx', right: 'mistake-loading-right.tsx', why: 'The page stops with an error when the map is ready: “The node to be removed is not a child of this node”. The library emptied the element when it began, and React’s message went with it. Then React tries to remove a message that is no longer there. Put your own content beside the element.' },
    { title: 'Making it, and never destroying it', kind: 'maintainability', wrong: 'mistake-cleanup-wrong.tsx', right: 'mistake-cleanup-right.tsx', why: 'In development, Strict Mode starts the effect twice, and the library says “This box already has a map”. It has found a real fault: whenever the component leaves, its map goes on, with its timers and listeners. Return a cleanup that calls `destroy`.' },
    { title: 'Telling the map what it has just said', kind: 'assumption', wrong: 'mistake-echo-wrong.tsx', right: 'mistake-echo-right.tsx', why: 'The page goes round without end. The effect sets the view, the map announces it as a new object, the state changes, and the effect sets it again. Let the map own its view. Listen for what you want to show, and call a method when somebody asks for a change.' },
    { title: 'An object of options in the list', kind: 'performance', wrong: 'mistake-options-wrong.tsx', right: 'mistake-options-right.tsx', why: 'One more member goes out, and the map is made again, back at its first zoom. The options look the same, but the object is new at every render. Pass the values one by one, and list those. If the library can change one later, use its method.' },
    { title: 'Only the map', kind: 'accessibility', wrong: 'mistake-only-wrong.tsx', right: 'mistake-only-right.tsx', why: 'The birds on this map cannot be reached with the Tab key, and a screen reader does not know that they can be clicked. That is common for what a library draws. Try the widget with the keyboard before you choose it, and offer the same choice as a list beside it.' },
    { title: 'A library for what HTML does', kind: 'overengineering', wrong: 'mistake-details-wrong.tsx', right: 'mistake-details-right.tsx', why: 'Two refs, an effect and a library, to show and hide a sentence. Until the JavaScript has arrived, the button does nothing, and a screen reader never hears whether it is open. `<details>` does all of it by itself.' },
  ],

  assessment: [
    { id: 'new', kind: 'single', objective: 0, prompt: 'In `SightingsMap`, a member reports a new bird. What happens to the map?', options: [
      { text: 'The same map gets the new marks, and keeps its zoom', correct: true, because: 'Only the second effect lists `sightings`. It calls `setMarks` on the map that is there.' },
      { text: 'React makes a new map with all the birds', correct: false, because: 'The effect that makes the map has an empty list, so it does not run again.' },
      { text: 'React adds one element to the `box`', correct: false, because: 'React does not know what is in the `box`. The library adds the mark.' },
      { text: 'Nothing, until somebody moves the map', correct: false, because: 'The second effect runs right after the render.' },
    ] },
    { id: 'empty', kind: 'boolean', objective: 0, prompt: 'React removes what a library has put into an empty `<div>`, as soon as the component renders again.', answer: false, because: 'React compares its own descriptions, and the `<div>` had no children before and has none now. It does not look at the page.' },
    { id: 'class', kind: 'predict', objective: 0, prompt: 'The library adds the class `has-map` to its element. Somebody clicks Wide. Which classes does the element have then?', sample: 'question-class.tsx', options: [
      { text: '`map wide`', correct: true, because: '`className` has changed, so React writes the whole attribute, and the class of the library is gone.' },
      { text: '`map wide has-map`', correct: false, because: 'React does not know the class of the library, so it cannot keep it.' },
      { text: '`map has-map`', correct: false, because: 'The new `className` does arrive. It replaces everything.' },
      { text: '`has-map`', correct: false, because: 'React writes what `className` says. The class of the library is the one that is lost.' },
    ] },
    { id: 'again', kind: 'identify', objective: 0, prompt: 'Which value belongs in the list of the effect that **makes** the map?', options: [
      { text: 'An option that the library reads only when it is made', correct: true, because: 'There is no other way to change it, so a new map is needed.' },
      { text: 'The list of birds', correct: false, because: 'The library has a method for it, so it gets an effect of its own.' },
      { text: 'The function for a click on a bird', correct: false, because: 'An effect event reads the newest one. A new function is no reason for a new map.' },
      { text: 'The zoom that somebody has chosen', correct: false, because: 'The map keeps it by itself. A new map would lose it.' },
    ] },
    { id: 'frame', kind: 'spot-bug', objective: 0, prompt: 'The picker puts a frame around the field. When the form closes, the page stops with an error. Which line should give the library an element of its own?', sample: 'question-date.tsx', line: 12, because: 'React removes the `<input>` from where it had put it, but it is inside a frame now. With a `<div>` around the `<input>`, React removes the `<div>`, and everything goes with it.' },
    { id: 'popup', kind: 'scenario', objective: 1, prompt: 'The popup of the map should show your `<SightingCard>`, which reads the language from a context. What do you do?', options: [
      { text: 'Get the element of the popup from the library, and render into it with `createPortal`', correct: true, because: 'The card stays in your tree, so the context reaches it.' },
      { text: 'Make a root for it with `createRoot`', correct: false, because: 'It appears, but it is an app of its own. No context of the page reaches it, and you have to render and remove it by hand.' },
      { text: 'Turn the card into a string of HTML, and give that to the library', correct: false, because: 'Then its buttons do nothing, and it does not change with the language.' },
      { text: 'Render the card into the `box`, beside the map', correct: false, because: 'The `box` belongs to the library, and React must put nothing there.' },
    ] },
    { id: 'echo', kind: 'scenario', objective: 1, prompt: 'A slider of the page and a video player of a library both change the position in the film. The library announces every change of the position. How do you connect them?', options: [
      { text: 'Listen to the player for what the slider shows. When somebody moves the slider, call `seek` in its handler', correct: true, because: 'The player owns the position. Changes go one way in, and one way out.' },
      { text: 'Keep the position in state, and call `seek` in an effect whenever it changes', correct: false, because: 'Each announcement sets the state, and the effect sends the film back to where it was a moment ago.' },
      { text: 'Make a new player for each position', correct: false, because: 'The film would load again each time.' },
      { text: 'Read the position from the player while rendering', correct: false, because: 'React does not know when it changes, so the slider would stand still.' },
    ] },
    { id: 'choose', kind: 'scenario', objective: 2, prompt: 'Your page needs a menu that opens below a button. A colleague has found a popular library for it that is not written for React. What do you say?', options: [
      { text: 'Look for a React component first, or for what the browser can do', correct: true, because: 'A menu is made of buttons and state, which React does well. A wrapper would be more code than it saves.' },
      { text: 'Wrap it: popular libraries are safe', correct: false, because: 'It may be good, but you would have to keep two systems in step for a simple part.' },
      { text: 'Load it with `ssr: false`, and there is no problem', correct: false, because: 'That solves only the import on the server.' },
      { text: 'Copy its code into the project', correct: false, because: 'It would still change the page by itself, and now you have to look after it too.' },
    ] },
  ],

  challenge: {
    title: 'A song that is not interrupted', kind: 'fix', objective: 0,
    brief: 'The club plays the songs of its birds, with a player from a library. `SongBox` wraps it, and members complain. When they change the speed, the song starts again. When they leave the page, it plays on. And above the player there should be a title, which nobody has ever seen. The page passes `makePlayer`, so that the checks can use a player of their own.',
    instructions: [
      'One `SongBox` makes one player, and gives it the song and the speed.',
      'A new speed goes to the player, and the song goes on.',
      'A new song goes to the same player.',
      'When a song ends, the newest `onEnd` is called, once.',
      'When the box leaves, its player is destroyed. In Strict Mode, exactly one is left.',
      'The title, such as “Song of the robin”, is shown beside the player.',
    ],
    hints: [
      'One effect does three jobs. Which of them must happen only once, and which again when something changes?',
      'Keep the player in a ref. The first effect makes it, and its cleanup calls `destroy` and empties the ref. `load` and `setSpeed` each get an effect of their own.',
      '`onEnd` is a new function at every render. Give the player one listener, which calls an effect event.',
      'The player empties its element first. Put the title into an element of its own, before a `<div>` with the ref and no children.',
    ],
    starter: ['challenge/starter/song-box.tsx', 'challenge/starter/app.tsx'],
    solution: ['challenge/solution/song-box.tsx'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'The starter told the story as one thing: whenever anything changes, begin again. The solution has **one effect for the life of the player, and one for each thing that can change**.' },
      { type: 'code', sample: 'challenge/solution/song-box.tsx', marks: [24, 40] },
      { type: 'prose', text: '`load` and `setSpeed` need separate effects. In one effect with both in its list, a new speed would load the song again, and it would start from the beginning.' },
    ],
  },

  references: [
    { title: 'React: Synchronizing with effects', url: 'https://react.dev/learn/synchronizing-with-effects' },
    { title: 'React: createPortal', url: 'https://react.dev/reference/react-dom/createPortal' },
    { title: 'Next.js: Lazy loading', url: 'https://nextjs.org/docs/app/guides/lazy-loading' },
    { title: 'CodeMirror: System guide', url: 'https://codemirror.net/docs/guide/' },
  ],
}
