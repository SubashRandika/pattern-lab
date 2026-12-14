import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'list-virtualization',
  cast: { square: ['LogView'], ring: ['top'], circle: ['Row'], bar: ['visibleRows'] },

  recap: {
    idea: 'A long list puts every row on the page, although the box shows only a few. Draw only the rows in view, and a few on each side, inside a list as tall as all of them, so the page stays small however long the list grows.',
    sample: 'recap.tsx',
    use: ['Thousands of rows in a box that scrolls, measured as slow', 'Logs, chat history, long tables and pickers with many options'],
    avoid: ['A few dozen rows. Draw them all, and measure first', 'Lists that people search with the browser’s Find, or print'],
    remember: [
      'Keep the first row in view in state, not the pixels scrolled.',
      'Key each row by its item’s id, not by its place in the window.',
      'Make the list as tall as every row, and place each row at its own height.',
      'Give each row `aria-posinset` and `aria-setsize`, so a screen reader knows the whole length.',
    ],
  },

  discover: [
    { type: 'prose', text: 'A support tool shows the log of a web server: one line for each request, 10,000 lines in a box that scrolls. The box is tall enough for about twenty. Opening the log is slow, and so is everything after it.' },
    { type: 'evolution', steps: [
      { label: '1. Every line', note: 'React makes 10,000 `li` elements, and the browser lays out each one, **although only about twenty can be seen**. A longer log is more work still.', sample: 'log-1.tsx', marks: [7, 7] },
      { label: '2. Pages of 100', note: 'Now the page is small. But the reader has lost the scroll: to follow a request from one page to the next, they click Next and find their place again. The browser’s Find searches only the page shown.', sample: 'log-2.tsx', marks: [12, 16] },
      { label: '3. Show 200 more', note: 'It opens quickly, and the scroll is back. But each click adds 200 lines that never leave. After a long read, **the page is as big as the first version**.', sample: 'log-3.tsx', marks: [11, 13] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**The work grows with the list.** Every row is an element to make, lay out and keep, whether anyone sees it or not.',
      '**Rows grow too.** A row with a button, an icon and a time has several elements, so a long list has many times as many.',
      '**Data keeps arriving.** Logs, messages and search results get longer while the page is open.',
    ] },
    { type: 'prose', text: 'How can one box scroll through every line, and still keep only a few on the page?' },
  ],

  concept: [
    { type: 'prose', text: 'A virtual list, also called windowing, draws only a **window** of rows: those in view, and a few more on each side. The rest exist as data, and nothing on the page stands for them. As the box scrolls, the window moves, so rows that leave are removed and rows that arrive are drawn.' },
    { type: 'heading', text: 'Three parts make it work' },
    { type: 'table', head: ['Part', 'What it does', 'In the log'], rows: [
      ['A list as tall as every row', 'The scroll bar covers the whole list, so the box scrolls as if every row were there', 'The `ul` is `lines.length * rowHeight` pixels high'],
      ['Each row at its own height', 'A drawn row sits where it would be in the full list', '`position: absolute` and `top: index * rowHeight`'],
      ['The window from the scroll', 'The first row in view, and how many fit, give the rows to draw', '`visibleRows` and `topRow`'],
    ] },
    { type: 'code', sample: 'log-view.tsx', marks: [19, 29] },
    { type: 'prose', text: '`LogView` keeps `top`, the first line in view. A scroll of a few pixels within one line sets the same number, so no row runs. A scroll across a line moves the window by one: the rows that stay keep their key and props, `memo` skips them, and only the new rows run.' },
    { type: 'heading', text: 'Overscan' },
    { type: 'prose', text: 'The extra rows on each side are called overscan. Without them, a quick scroll can show an empty strip for a moment, before React draws the next rows. A few rows are enough: more overscan means more rows on the page.' },
    { type: 'heading', text: 'What it costs' },
    { type: 'list', items: [
      '**Find in page.** The browser can only find what is on the page. If people need to search, give the list a search box of its own.',
      '**Focus.** When the row that has the focus scrolls out of the window, React removes it, and the focus is lost.',
      '**Row heights.** This lesson’s list knows every row’s height before it draws it. Rows of different heights must be measured as they are drawn, and the positions corrected. Libraries such as TanStack Virtual can do this work.',
      '**Screen readers.** They count only the rows on the page, unless each row says its place with `aria-posinset` and the length with `aria-setsize`.',
    ] },
    { type: 'callout', title: 'A lighter step first', text: 'The CSS property `content-visibility: auto` lets the browser skip the layout and painting of rows that are off screen, while they stay on the page, so Find and screen readers still reach them. Give the rows an estimated size with `contain-intrinsic-size`. React still makes every element, so it helps when the browser’s work is the slow part. Measure which part is slow first, as **Measuring Performance** shows.' },
    { type: 'callout', title: 'Pattern or API?', text: 'React has no API for virtual lists. Drawing only the rows in view is a **performance practice**, built from state, keys and a little arithmetic. Like every performance practice, it is worth its cost only when measuring shows the list is slow.' },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['A page as small for 100,000 rows as for 100', 'The browser’s Find, and printing the whole list'],
      ['A quick first render, and quick scrolling', 'Focus and selection in rows that leave the window'],
      ['Memory that does not grow with the list', 'Known row heights, or code that measures them'],
    ] },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Keys and Identity** explains why rows must be keyed by their item, not their place.',
      '**Memoization** shows how `memo` skips the rows that stay in the window.',
      '**Measuring Performance** shows how to prove that a list is slow before you change it.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'Work out the window', sample: 'visible.ts',
      notes: [
        { lines: [5, 10], text: 'The rows in view, and `overscan` more on each side, kept inside the list. `last` is not included, so it can go straight to `slice`.' },
        { lines: [13, 13], text: 'The first row in view, from the pixels the box has scrolled.' },
      ],
    },
    {
      stage: 'improved', title: 'Draw only the lines in view', sample: 'window-list.tsx',
      notes: [
        { lines: [6, 7], text: 'The state is the first line in view. With no overscan, the window is exactly the lines that fit.' },
        { lines: [13, 13], text: 'The `ul` is as tall as every line, so the scroll bar covers the whole log.' },
        { lines: [14, 18], text: 'Each drawn line sits at its own height, and is keyed by its id.' },
      ],
    },
    {
      stage: 'recommended', title: 'A log of 10,000 lines', sample: 'log-view.tsx',
      notes: [
        { lines: [7, 16], text: '`Row` is wrapped in `memo`, so rows that stay in the window do not run. Each says its place with `aria-posinset` and `aria-setsize`.' },
        { lines: [19, 20], text: 'Three lines of overscan on each side, so a quick scroll finds them ready.' },
        { lines: [24, 24], text: '`top` changes only when a scroll crosses a line. Within one line it is the same number, and no row runs.' },
        { lines: [35, 39], text: 'The lines are made once, outside the component, so they are the same array at every render.' },
      ],
    },
    {
      stage: 'typescript', title: 'A virtual list for any item', sample: 'virtual-list.tsx',
      notes: [
        { lines: [4, 11], text: 'The props take any item type `T`. TypeScript works it out from `items`.' },
        { lines: [9, 10], text: '`getKey` must return a `Key`, a string or a number, and `renderRow` draws the inside of one row.' },
        { lines: [22, 29], text: 'The list keeps the parts that every virtual list needs: the place, the length, the key and the position.' },
      ],
    },
    {
      stage: 'real-world', title: 'Go to a line', sample: 'go-to-line.tsx',
      notes: [
        { lines: [11, 15], text: '`goTo` keeps the number inside the log, scrolls the box, and sets `top` at once, so the line is drawn straight away.' },
        { lines: [19, 22], text: 'A form, so that Enter works as well as the button.' },
      ],
    },
  ],

  playground: {
    files: ['log-view.tsx', 'lines.ts', 'visible.ts'], entry: 'log-view.tsx', component: 'App',
    tryThis: [
      'Add `console.log(\'row\', index)` at the top of `Row`, and scroll slowly. Which rows log?',
      'Give `Row` the key `i` instead of `line.id`, and scroll again. Which rows log now?',
      'Change the overscan from 3 to 0, and scroll quickly. What do you see at the bottom of the box?',
      'Make `App` show 100,000 lines. How many rows are on the page now?',
    ],
  },

  applications: [
    { title: 'Logs and event streams', why: 'Thousands of lines that keep arriving, read by scrolling. The page stays the same size however long the log grows.', sample: 'log-view.tsx' },
    { title: 'Long pickers', why: 'A list of every country, user or file, with a row drawn by the caller. A generic list keeps the windowing in one place.', sample: 'virtual-list.tsx' },
    { title: 'Code and text viewers', why: 'A file of many lines, where people jump to a line by its number.', sample: 'go-to-line.tsx' },
    { title: 'Chat history and tables', why: 'Long histories and tables of many rows. Messages differ in height, so they need a list that measures its rows, as libraries such as TanStack Virtual do.' },
  ],

  mistakes: [
    { title: 'Rows keyed by their place in the window', kind: 'implementation', wrong: 'mistake-keys-wrong.tsx', right: 'mistake-keys-right.tsx', why: 'Pin line 3, then scroll down five lines. Line 5 is pinned now, and line 3 is not. With `key={i}`, the key belongs to a place in the window, so when the window moves, the state of each row passes to another line. Key each row by its item’s id.' },
    { title: 'Counting on the browser’s Find', kind: 'assumption', wrong: 'log-view.tsx', right: 'mistake-find-right.tsx', why: 'Find in page searches only what is on the page, and most lines are not. If people search the log, give it a search box that filters the lines, and say how many it found.' },
    { title: 'A virtual list for forty settings', kind: 'overengineering', wrong: 'mistake-short-wrong.tsx', right: 'mistake-short-right.tsx', why: 'Forty rows are not slow to draw, and the virtual list hides most of them from Find, from printing and from screen readers. A plain list is simpler and works the same. Virtualize only a list that measuring shows is slow.' },
    { title: 'Keeping the pixels in state', kind: 'performance', wrong: 'mistake-scroll-wrong.tsx', right: 'log-view.tsx', why: 'A scroll event comes for almost every pixel, and each new `scrollTop` runs `LogView`, although the window changes only once a line. Keep the first line in view: within one line it is the same number, so no row runs.' },
    { title: 'Rows that do not say where they are', kind: 'accessibility', wrong: 'mistake-size-wrong.tsx', right: 'log-view.tsx', why: 'A screen reader counts only the rows on the page, and cannot tell that the log has 10,000 lines. Give each row `aria-posinset`, its place, and `aria-setsize`, the whole length.' },
  ],

  assessment: [
    { id: 'why', kind: 'single', objective: 0, prompt: 'What makes a virtual list faster than drawing every row?', options: [
      { text: 'It keeps the number of elements on the page small, whatever the length of the list', correct: true, because: 'React makes, and the browser lays out, only the rows in the window.' },
      { text: 'It makes each row render faster', correct: false, because: 'Each row does the same work. There are just far fewer of them.' },
      { text: 'It loads the rows from the server in parts', correct: false, because: 'That is loading in pages. A virtual list can have every row in memory.' },
      { text: 'It stops React from comparing the list', correct: false, because: 'React still compares the rows it draws.' },
    ] },
    { id: 'range', kind: 'predict', objective: 0, prompt: 'Which lines does `range` hold, counting the lines from 1?', sample: 'question-range.ts', options: [
      { text: 'Lines 39 to 46', correct: true, because: 'Four rows fit in 100 pixels, starting at row 40. Two more on each side give rows 38 to 45, counting from 0, so lines 39 to 46.' },
      { text: 'Lines 41 to 44', correct: false, because: 'Those are the lines in view. The overscan adds two on each side.' },
      { text: 'Lines 38 to 46', correct: false, because: '`first` is 38, counting from 0, which is line 39.' },
      { text: 'Lines 39 to 47', correct: false, because: '`last` is not included, as with `slice`.' },
    ] },
    { id: 'keys', kind: 'spot-bug', objective: 1, prompt: 'Pin line 3, then scroll down three lines. Now line 4 is pinned, and line 3 is not. Which line causes it?', sample: 'question-keys.tsx', line: 13, because: 'The key is the row’s place in the window. When the window moves, the same key holds another line, and keeps the state of the line before. Use `key={line.id}`.' },
    { id: 'find', kind: 'boolean', objective: 2, prompt: 'The browser’s Find in page finds a line of a virtual list that is not drawn.', answer: false, because: 'Find searches only what is on the page. Give the list a search box of its own.' },
    { id: 'height', kind: 'boolean', objective: 2, prompt: 'The list in this lesson must know the height of every row before it draws it.', answer: true, because: 'It works out the window and the list’s height from `rowHeight`. Rows of different heights must be measured as they are drawn.' },
    { id: 'tall', kind: 'identify', objective: 1, prompt: 'Which part makes the scroll bar cover the whole log, although only a few lines are drawn?', options: [
      { text: 'The `ul` with the height `lines.length * rowHeight`', correct: true, because: 'The box scrolls through that height, as if every line were there.' },
      { text: 'The `div` with `overflowY: \'auto\'`', correct: false, because: 'It makes the box scroll, but through only what it holds.' },
      { text: 'The overscan of three lines', correct: false, because: 'It adds a few rows to the window, and not the height of the rest.' },
      { text: '`aria-setsize` on each row', correct: false, because: 'It tells screen readers the length. It does not change the page’s layout.' },
    ] },
    { id: 'settings', kind: 'scenario', objective: 2, prompt: 'A settings page has thirty settings, and someone says it feels slow. What do you do first?', options: [
      { text: 'Measure it, to find what is slow', correct: true, because: 'Thirty rows are rarely the cause. The slow part may be a calculation, an effect or a large image.' },
      { text: 'Put the settings in a virtual list', correct: false, because: 'It hides most settings from Find and printing, and probably not what was slow.' },
      { text: 'Wrap every setting in `memo`', correct: false, because: 'Without measuring, you do not know that the settings run too often.' },
      { text: 'Split the settings into pages of ten', correct: false, because: 'People lose the overview, and the cause may be elsewhere.' },
    ] },
    { id: 'chat', kind: 'scenario', objective: 2, prompt: 'A chat history has 20,000 messages, measured as slow. Messages differ in height: one line, a long paragraph, a picture. What fits best?', options: [
      { text: 'A virtual list that measures each row as it is drawn, as libraries such as TanStack Virtual do', correct: true, because: 'The heights are known only once a message is drawn, so the list must measure them and correct the positions.' },
      { text: 'This lesson’s list, with the average height of a message', correct: false, because: 'Messages would overlap, or leave gaps, wherever they differ from the average.' },
      { text: 'This lesson’s list, with the height of the tallest message', correct: false, because: 'Most messages would sit in a large empty space.' },
      { text: 'Draw every message, as a virtual list cannot handle different heights', correct: false, because: 'It can, if it measures the rows.' },
    ] },
  ],

  challenge: {
    title: 'A log that keeps up', kind: 'build', objective: 1,
    brief: 'Drawing the whole log was too slow, so someone made it show only the first 50 lines. Make it show every line again, while only the lines in view are on the page.',
    instructions: [
      'Keep `LogView({ lines, height, rowHeight })`, the region “Log lines” and the Pin buttons. The checks give it 1,000 lines in a box 200 pixels high, 20 for each line.',
      'Put only the lines in view on the page, and a few more on each side.',
      'Make the list as tall as all its lines, so that the box scrolls to the last line.',
      'Give each line `aria-posinset` and `aria-setsize`, and keep a pinned line pinned while it is in view.',
    ],
    hints: [
      'Which line is at the top of the box? Divide `scrollTop` by `rowHeight`, round it down, and keep it in state, set in `onScroll`.',
      'From that line, the box shows `Math.ceil(height / rowHeight)` lines. Add three on each side, and keep the range inside the list.',
      'Give the `ul` `position: relative` and the height `lines.length * rowHeight`. Give each `li` `position: absolute` and `top: index * rowHeight`, where `index` is its place in the whole log.',
      'Key each row by `line.id`, not by its place in the window, and set `aria-posinset={index + 1}` and `aria-setsize={lines.length}`.',
    ],
    starter: ['challenge/starter/log.tsx', 'challenge/starter/app.tsx'],
    solution: ['challenge/solution/log.tsx'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: '`LogView` keeps the first line in view, and draws that line, the lines that fit, and three more on each side.' },
      { type: 'code', sample: 'challenge/solution/log.tsx', marks: [17, 24] },
      { type: 'prose', text: 'The `ul` is as tall as every line, so the box scrolls to the end. Each row sits at its own height, is keyed by its line, so its pin stays with it, and says its place in the whole log.' },
      { type: 'code', sample: 'challenge/solution/log.tsx', marks: [26, 29] },
      { type: 'code', sample: 'challenge/solution/log.tsx', marks: [10, 10] },
    ],
  },

  references: [
    { title: 'React: Rendering lists', url: 'https://react.dev/learn/rendering-lists' },
    { title: 'React: Preserving and resetting state', url: 'https://react.dev/learn/preserving-and-resetting-state' },
    { title: 'MDN: content-visibility', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/content-visibility' },
    { title: 'MDN: aria-setsize', url: 'https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-setsize' },
    { title: 'TanStack Virtual', url: 'https://tanstack.com/virtual/latest' },
  ],
}
