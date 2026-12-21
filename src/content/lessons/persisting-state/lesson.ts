import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'persisting-state',
  cast: { frame: ['Crossword'], square: ['usePuzzle'], circle: ['readSave'], triangle: ['writeSave'], ring: ['answers'], bar: ['storage'] },

  recap: {
    idea: 'State is gone when the page closes. To keep it, save a small text with a version, and treat everything you read back as a guess: it may be missing, broken, old, or refused. The page has to work in each case.',
    sample: 'recap.tsx',
    use: ['Settings, such as a theme', 'Work somebody has not finished', 'Small things that may stay in one browser'],
    avoid: ['Secrets, such as a sign-in token', 'What must not be lost: that belongs on a server', 'What can be worked out or loaded again'],
    remember: [
      'Check what you read. Fall back to an empty start, never to a broken page.',
      'Save a version, and move old saves to the new shape.',
      'Save after a pause, and when the page is hidden.',
      'Another tab saves too. Add your changes to what is there.',
    ],
  },

  discover: [
    { type: 'prose', text: 'A newspaper puts its crossword online. A puzzle takes some people a week, a few answers at a time, on the train and at breakfast. After the first weekend, the complaints are all the same: “I closed the page, and it was empty.”' },
    { type: 'evolution', steps: [
      { label: '1. Save everything, always', note: 'An effect saves the answers, and the state starts with what is saved. The puzzle comes back. But it writes **at every key**, and once when the page opens, although nothing has changed. When the storage is full, the error in the effect **takes the whole page away**.', sample: 'crossword-1.tsx', marks: [7, 8] },
      { label: '2. An update', note: 'The next version keeps the answers by clue, and works in every test. Then it goes online, and **everyone who had started a puzzle sees a white page**. Their save is still a list, and the new code trusts it. Loading the page again does not help, because the old save is still there.', sample: 'crossword-2.tsx', marks: [6, 7] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**You read what an older app wrote.** Every shape you have ever saved is still in somebody’s browser.',
      '**It can refuse.** A storage has a limit, and some browsers and settings allow none at all.',
      '**The page can close at any moment.** What waits to be saved is then lost.',
      '**There may be two of you.** The same puzzle is open in two tabs, and both save.',
    ] },
    { type: 'prose', text: 'How do you keep state, without trusting what you find?' },
  ],

  concept: [
    { type: 'prose', text: 'Persisting state means keeping it somewhere that outlives the page. First decide **what is worth keeping**. Leave out what can be worked out, as Derived State shows, and what the server owns, as in Server State and Client State. Then decide where.' },
    { type: 'list', items: [
      '**State** lasts until the page closes. Right for an open menu.',
      '**The address of the page** lasts as long as the link. Right for filters and tabs that people share or go back to.',
      '**`sessionStorage`** lasts until the tab closes. Right for the steps of a form in this tab.',
      '**`localStorage`** lasts until somebody clears it. Right for settings and small unfinished work, up to about 5 MB of text.',
      '**IndexedDB** lasts as long, and holds large or structured data, and files.',
      '**A server** keeps what must not be lost, or is needed on other devices.',
    ] },
    { type: 'heading', text: 'Reading: trust nothing' },
    { type: 'prose', text: '`localStorage` keeps text, and anyone can change it: an older version of your app, an extension, the person at the keyboard. `readSave` therefore looks at what it finds. It returns `answers` the page can show, or none, and it never throws.' },
    { type: 'code', sample: 'save.ts', marks: [10, 25] },
    { type: 'prose', text: 'The save has a **version**. When the shape changes, give the new one the next number, and keep the code that reads the old one. Here the first version was a list. Moving it to the new shape is one line; forgetting it costs everyone their puzzle. JSON changes some values on the way: a `Date` comes back as text, a `Map` as an empty object, and `undefined` disappears.' },
    { type: 'heading', text: 'Writing: once, and in time' },
    { type: 'prose', text: 'Writing to `localStorage` stops the page until it is done, so do not do it at every key. `usePuzzle` waits until nothing has changed for half a second. But then the last letters are still waiting when somebody closes the page, so it also saves when the page is **hidden**. On a phone, that is often the last thing a page hears.' },
    { type: 'code', sample: 'use-puzzle.ts', marks: [13, 40] },
    { type: 'prose', text: '`writeSave` runs where the change happens, and not in an effect that watches the `answers`. So opening the puzzle writes nothing. When it fails, the changes stay in line for the next try, and the page says “Not saved”. The puzzle goes on.' },
    { type: 'heading', text: 'Two tabs' },
    { type: 'prose', text: 'When one tab saves, the browser sends a `storage` event to the **other** tabs of the same site, never to the tab that saved. `usePuzzle` listens, and shows the new answers. It also adds its own changes to what is saved now, instead of writing all it knows: otherwise the tab that saves last would erase the work of the first.' },
    { type: 'heading', text: 'When the server renders the page' },
    { type: 'prose', text: 'The server has no `localStorage`. If the first render in the browser reads it, the page differs from the one the server sent, and React reports a hydration error. Render the same as the server first, and read the save right after. The last implementation shows it, and External Stores explains the hook.' },
    { type: 'callout', title: 'Never save secrets', text: 'Every script on the page can read `localStorage`, also one that somebody managed to smuggle in. Keep a sign-in in an `HttpOnly` cookie, which the server sets and no script can read.' },
    { type: 'callout', title: 'Pattern or API?', text: '`localStorage` and its event come from the **browser**. Keeping state safely across visits is a **state technique**. React has no API for it, and libraries such as Zustand bring helpers with the same parts: a key, a version and a function that moves old data.' },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['Work that is still there tomorrow', 'The freedom to change the shape without a thought'],
      ['No server and no account', 'Other devices: the save stays in one browser'],
      ['A page that starts where people stopped', 'Code for broken, old and refused saves'],
    ] },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Custom Hooks** builds `useStored`, the smallest version of this.',
      '**Server State and Client State** says what is yours to save.',
      '**Structuring State** finds a shape that will not have to change soon.',
      '**Effects** covers listening to the browser, and cleaning up.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'One small value', sample: 'simple-save.tsx',
      notes: [
        { lines: [4, 10], text: 'Reading can fail, even for a name. An empty one is a fine start.' },
        { lines: [15, 20], text: 'The state changes first. Saving is a bonus, and may fail.' },
      ],
    },
    {
      stage: 'improved', title: 'A save with a version', sample: 'save.ts',
      notes: [
        { lines: [12, 13], text: 'The first version was a list. The code that reads it stays, as long as somebody may still have one.' },
        { lines: [14, 15], text: 'Only the exact shape counts. Anything else is not a save.' },
        { lines: [30, 31], text: 'The changes are added to what is saved at this moment, perhaps by another tab.' },
      ],
    },
    {
      stage: 'recommended', title: 'A hook that saves in time', sample: 'use-puzzle.ts',
      notes: [
        { lines: [15, 18], text: 'Without changes, nothing is written. After a failure, the changes stay for the next try.' },
        { lines: [22, 25], text: 'The page changes at once. Each letter starts the pause again.' },
        { lines: [29, 32], text: 'Save when the page is hidden. Read again when another tab has saved, and keep what still waits here.' },
        { lines: [35, 39], text: 'Leaving the puzzle inside the app saves too.' },
      ],
    },
    {
      stage: 'typescript', title: 'A storage you can replace', sample: 'storage.ts',
      notes: [
        { lines: [2, 2], text: 'The puzzle needs two methods of the browser’s `Storage`. `Pick` names them, so anything with those two will do.' },
        { lines: [5, 8], text: 'Asking for `localStorage` can throw by itself, so it happens inside the methods, where the errors are caught.' },
        { lines: [11, 23], text: 'A pretend storage for tests, for this lesson’s playground, and for trying out a full one.' },
      ],
    },
    {
      stage: 'real-world', title: 'A page that the server renders', sample: 'on-the-server.tsx',
      notes: [
        { lines: [8, 8], text: 'The third function answers on the server and in the first render in the browser, and the second one after that.' },
        { lines: [15, 15], text: 'Both first renders say “Opening your puzzle…”, so they match. The puzzle then reads its save in the browser.' },
      ],
    },
  ],

  playground: {
    files: ['use-puzzle.ts', 'save.ts', 'crossword.tsx', 'app.tsx', 'storage.ts', 'clues.ts'], entry: 'app.tsx', component: 'App',
    tryThis: [
      'Fill in an answer and open the app again. Then look at what is saved.',
      'Open it with an old save, change one answer, and look again. Which version is it now?',
      'Fill the storage, and type. What does the page say, and when does it stop?',
    ],
  },

  applications: [
    { title: 'Settings', why: 'A theme, a language, the size of a panel. One small value for each, and a sensible start when there is none.' },
    { title: 'Unfinished work', why: 'A long comment, a form in many steps, a puzzle. People expect it to be there after a phone call.' },
    { title: 'Baskets without an account', why: 'A shop can keep the basket in the browser until someone signs in, and then hand it to the server.' },
    { title: 'Apps that work offline', why: 'Notes and maps keep their data in IndexedDB, and send the changes when the connection is back.' },
  ],

  mistakes: [
    { title: 'Throwing old saves away', kind: 'maintainability', wrong: 'mistake-version-wrong.ts', right: 'mistake-version-right.ts', why: 'The version is checked, so nothing breaks. But every save from an older app counts as nothing, and the next change writes over it. For the reader, the update deleted a week of work. Read the old shape, and return the new one.' },
    { title: 'The last tab wins', kind: 'implementation', wrong: 'mistake-tabs-wrong.ts', right: 'mistake-tabs-right.ts', why: 'Each tab saves all it knows. The second tab was opened before the first one saved DAY, so when it saves PEN, DAY is gone. Add each change to what is saved now.' },
    { title: 'A sign-in token in the storage', kind: 'assumption', wrong: 'mistake-token-wrong.ts', right: 'mistake-token-right.ts', why: 'It works, and any script on the page can read the token and send it away: an advert, a library that was tampered with, a comment that was not cleaned. Let the server set an `HttpOnly` cookie.' },
  ],

  assessment: [
    { id: 'event', kind: 'boolean', objective: 2, prompt: 'After `localStorage.setItem`, the `storage` event also arrives in the tab that called it.', answer: false, because: 'It goes to the other tabs of the same site. The tab that saved knows about its change already.' },
    { id: 'old', kind: 'predict', objective: 1, prompt: 'The storage holds `["DAY","PEN",""]`, saved by the first version. What does `readSave` return?', sample: 'save.ts', options: [
      { text: 'DAY for 1 across, PEN for 2 down and an empty text for 3 across', correct: true, because: 'The first version was a list in the order of the clues. `answersIn` gives each text to its clue.' },
      { text: 'No answers, because there is no version', correct: false, because: 'A list is the first version. It is known, and read.' },
      { text: 'The list as it is', correct: false, because: 'The page needs answers by clue, so the list is turned into the new shape.' },
      { text: 'It throws a `TypeError`', correct: false, because: 'It never throws. That is what makes the page safe.' },
    ] },
    { id: 'last', kind: 'spot-bug', objective: 2, prompt: 'Somebody types the last letter and leaves the puzzle at once. The next day the letter is missing. Which line causes it?', sample: 'question-bug.ts', line: 10, because: 'Line 10 stops the timer when the component leaves, and the save that was waiting never happens. Save in the cleanup, and when the page is hidden.' },
    { id: 'where', kind: 'single', objective: 0, prompt: 'People want to send each other a link to a list with the same filters. Where should the filters be kept?', options: [
      { text: 'In the address of the page', correct: true, because: 'The link then holds them, and the back button works too.' },
      { text: 'In `localStorage`', correct: false, because: 'That stays in one browser. The friend would see the list without filters.' },
      { text: 'In state', correct: false, because: 'State is gone when the page closes, and a link cannot hold it.' },
      { text: 'In a context', correct: false, because: 'A context shares state inside the page, and not between people.' },
    ] },
    { id: 'which', kind: 'identify', objective: 0, prompt: 'Which of these belongs in `localStorage`?', options: [
      { text: 'Whether the sidebar is folded in', correct: true, because: 'It is small, it is about this browser, and losing it does no harm.' },
      { text: 'The token of the signed-in user', correct: false, because: 'Every script on the page could read it.' },
      { text: 'The number of ticked rows', correct: false, because: 'It can be counted from the rows.' },
      { text: 'The only copy of a contract somebody wrote', correct: false, because: 'It would be lost with the browser’s data. Send it to a server.' },
    ] },
    { id: 'shape', kind: 'scenario', objective: 1, prompt: 'Your app saves `{ size: "large" }`. The next version needs a number of pixels. What should you do?', options: [
      { text: 'Save the new shape with a new version, and turn an old save into it when reading', correct: true, because: 'Everyone keeps their setting, whenever they come back.' },
      { text: 'Clear the storage when the new version starts', correct: false, because: 'Everyone loses their setting, and nobody learns why.' },
      { text: 'Use a new key, and ignore the old one', correct: false, because: 'The old setting is lost all the same, and its text stays in the browser for good.' },
      { text: 'Read `size` as a number', correct: false, because: 'For an old save that gives `NaN`, and a broken page.' },
    ] },
    { id: 'first', kind: 'single', objective: 2, prompt: 'The server renders the page. Why should the first render in the browser not read `localStorage`?', options: [
      { text: 'It would differ from the page the server sent', correct: true, because: 'The server has no storage. React compares the two, and reports a hydration error when the text differs.' },
      { text: '`localStorage` does not exist yet at that moment', correct: false, because: 'In the browser it is there from the start.' },
      { text: 'Reading it would send the saved data to the server', correct: false, because: 'It stays in the browser. Only cookies are sent by themselves.' },
      { text: 'React may only read a storage in an effect', correct: false, because: 'React has no such rule. A page made in the browser alone can read it in the first render.' },
    ] },
  ],

  challenge: {
    title: 'A crossword that survives', kind: 'fix', objective: 1,
    brief: 'The crossword saves its answers at every key, and reads them back without a second look. A save from the first version, a broken one or a storage that refuses takes the page down, and an answer typed in another tab is never seen. Make it survive all of that.',
    instructions: [
      'Save `{"version":2,"answers":{…}}` under the key `crossword`, with the answers by clue, such as `"1a":"DAY"`.',
      'The first version saved a list in the order of the clues, such as `["DAY","PEN",""]`. Such a save still opens.',
      'Broken data, or anything else that is not a save, opens an empty puzzle that works.',
      'Save once, when nothing has changed for `delay` milliseconds, and at once when the page is hidden.',
      'When the storage refuses, the puzzle goes on, and the element with `role="status"` says “Not saved”.',
      'When another tab has saved, show its answers.',
      'Keep `Crossword({ storage, delay })` and the labels. The checks give it a storage of their own, so use `storage` and not `localStorage`.',
    ],
    hints: [
      'Write one function that reads and one that writes. Put `try` and `catch` inside them, so that nothing else has to know what can fail.',
      '`Array.isArray` recognises the first version. Return the answers by clue: the first text is `1a`, the second `2d`, the third `3a`.',
      'Keep the changes that wait in a ref, and start a timer again at each one. When it ends, save and empty the ref.',
      'Listen to `visibilitychange` on the `document`, and save when `document.visibilityState` is `hidden`. Listen to `storage` on the `window`, and read the save again.',
    ],
    starter: ['challenge/starter/crossword.tsx', 'challenge/starter/app.tsx'],
    solution: ['challenge/solution/crossword.tsx'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'Two functions stand between the page and the storage. One returns answers whatever it finds, and the other says whether it could save. Nothing else has to be careful.' },
      { type: 'code', sample: 'challenge/solution/crossword.tsx', marks: [13, 30] },
      { type: 'prose', text: 'The changes wait in a ref. A pause, a hidden page or a puzzle that is left saves them, and another tab’s answers never erase them.' },
      { type: 'code', sample: 'challenge/solution/crossword.tsx', marks: [38, 70] },
    ],
  },

  references: [
    { title: 'MDN: Window localStorage', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage' },
    { title: 'MDN: Window storage event', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Window/storage_event' },
    { title: 'MDN: Document visibilitychange event', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Document/visibilitychange_event' },
    { title: 'React: hydrateRoot', url: 'https://react.dev/reference/react-dom/client/hydrateRoot' },
    { title: 'OWASP: HTML5 security, local storage', url: 'https://cheatsheetseries.owasp.org/cheatsheets/HTML5_Security_Cheat_Sheet.html' },
  ],
}
