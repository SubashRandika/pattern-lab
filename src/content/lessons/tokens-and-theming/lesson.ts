import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'tokens-and-theming',
  cast: { frame: ['DeskPage'], square: ['ThemePicker'], ring: ['tokens'], circle: ['ShowPanel'], triangle: ['LampMenu'], bar: ['FoyerScreen'] },

  recap: {
    idea: 'Components use names for colours, and one place gives the names their values. A theme is another set of values, and one attribute chooses it.',
    sample: 'recap.tsx',
    use: ['The app has a dark look, or may get one', 'The same colour has several jobs'],
    avoid: ['A value has one place and one job. A name would only hide it', 'A component has to calculate with the theme. Hand it over as a prop'],
    remember: [
      'Name a token after its job, such as `--page`, and not after its colour.',
      '`color-scheme` also changes text fields and scroll bars.',
      'A part with its own theme says `color` and `background` again.',
      'A portal has the theme of the page, and not of its parent.',
      'Check the contrast of every pair in every theme.',
    ],
  },

  discover: [
    { type: 'prose', text: 'The control desk of a planetarium stands right under the dome. By day, its white screen is easy to read. During a show, the same screen lights up the whole ceiling, and the stars are gone. So the desk needs a dark look.' },
    { type: 'evolution', steps: [
      { label: '1. Colours in the components', note: 'Every component says its own colours. The desk looks right, and anybody can read the code. Nothing is wrong here, until somebody asks for a second look.', sample: 'desk-1.tsx', marks: [3, 3] },
      { label: '2. A prop for the dark', note: 'The panel now gets `dark`, and chooses between two sets of colours. **The menu of the lamps is still white**, because nobody thought of it. The button is still blue.', sample: 'desk-2.tsx', marks: [14, 14] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**One colour has many jobs.** White is the ground of the page, and also the writing on a button. Search and replace cannot tell them apart.',
      '**Every component has to join in.** The one that was forgotten lights up the dome.',
      '**Every further look goes through all the files again:** a second house with its own colours, or a version for printing.',
    ] },
    { type: 'prose', text: 'A component does not need to know two colours. It needs a **name** for one.' },
  ],

  concept: [
    { type: 'prose', text: 'A **token** is a name for a decision about the look, such as the colour of the page. In the browser, it is a custom property of CSS: a name that begins with two dashes. You give it a value in one place, and `var(--page)` reads it everywhere else.' },
    { type: 'heading', text: 'Named after the job' },
    { type: 'prose', text: 'Ask what a colour is **for**, and not what it looks like. If two jobs have the same colour today, they still get two names, because in the next theme they may differ.' },
    { type: 'table', head: ['The job', 'The name'], rows: [
      ['The ground of the page', '`--page`'],
      ['What you read on it', '`--text`'],
      ['The edge of a panel', '`--line`'],
      ['The most important button', '`--action`'],
      ['The writing on that button', '`--on-action`'],
    ] },
    { type: 'heading', text: 'A theme is another set of values' },
    { type: 'prose', text: 'The names stay, and the values change. An attribute such as `data-theme` says which set counts, for its element and for everything inside. Every element takes a token from the nearest element above it that has a value. So the page can be dark, and one part of it light.' },
    { type: 'code', sample: 'sets.tsx', marks: [4, 6] },
    { type: 'heading', text: 'Both values in one line' },
    { type: 'prose', text: 'For light and dark, CSS has a shorter way. `light-dark(#ffffff, #0b0d12)` holds both colours. The property `color-scheme` decides which one counts, and it is handed on to everything inside. It also tells the browser how to paint its own parts, such as **text fields and scroll bars**.' },
    { type: 'heading', text: 'Who decides?' },
    { type: 'list', items: [
      '**The computer,** as long as nobody has chosen. `color-scheme: light dark` means that both are fine, and that the browser takes the one the system asks for.',
      '**The person,** who chooses in `ThemePicker`. The attribute on the page then wins against the computer.',
      '**A part** that always has the same look, such as `FoyerScreen`. Its own attribute wins against the page.',
    ] },
    { type: 'heading', text: 'What is left for React' },
    { type: 'prose', text: 'Very little. React keeps the choice, and writes it on `<html>`. The browser does the rest, and **no component runs because of a new colour**. A component needs to know the theme only for what CSS cannot do:' },
    { type: 'table', head: ['The part', 'Does it need to know?'], rows: [
      ['A panel, a button, a menu in a portal', 'No. The names are enough'],
      ['An SVG drawing', 'No. `currentColor` is the colour of the text around it'],
      ['A drawing on a canvas', 'Yes. Somebody has to draw it again'],
      ['The picker', 'Yes. It shows what is chosen'],
    ] },
    { type: 'heading', text: 'Can everybody read it?' },
    { type: 'prose', text: 'Look at every pair of colours in every theme. Text needs a contrast of at least 4.5 to 1. Large text, and the edge of a text field, need 3 to 1. **A grey that is fine on white can be too faint on black.**' },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['A new theme changes one file', 'Somebody has to find good names, and explain them'],
      ['No component runs when the theme changes', 'A misspelt name in CSS is silent'],
      ['A part can have a look of its own', 'From the code to the colour, it is one more step'],
    ] },
    { type: 'callout', title: 'React or CSS?', text: 'Tokens, `light-dark()` and `color-scheme` are **CSS**. The large browsers have had `light-dark()` since 2024. React only writes an attribute. Which names there are, and where they get their values, is a question of **architecture**.' },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Component Variants** decides which class a component gets. The tokens decide what this class looks like.',
      '**Persisting State** keeps the choice until tomorrow.',
      '**Hydration** writes a saved choice on the page before it is painted, so that no white page flashes up.',
      '**Portals** explains why the menu is in the body.',
      '**Context Provider** hands the theme to the few parts that have to know it.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'Two sets of values', sample: 'sets.tsx',
      notes: [
        { lines: [4, 5], text: 'The same names, with two sets of values. A third theme would be a third line.' },
        { lines: [6, 6], text: 'This rule knows names only. It is written once, for all themes.' },
        { lines: [12, 12], text: 'The attribute counts for everything inside this element, and for nothing outside of it. Still missing: text fields stay white, and nobody asks the computer.' },
      ],
    },
    {
      stage: 'improved', title: 'Both values in one line', sample: 'tokens.ts',
      notes: [
        { lines: [4, 4], text: 'Both are fine, so the computer decides.' },
        { lines: [5, 9], text: 'The two values stand side by side, so nobody forgets one of them.' },
        { lines: [11, 12], text: 'These rules are as strong as `:root`, and they come later. So they win on `<html>`, and in a part of the page too.' },
        { lines: [13, 13], text: 'A part with its own theme says its colours again. Otherwise it would inherit the writing of the page, already worked out.' },
      ],
    },
    {
      stage: 'recommended', title: 'The picker', sample: 'theme-picker.tsx',
      notes: [
        { lines: [6, 6], text: 'At first, nobody has chosen. Starting with “light” would ignore the computer.' },
        { lines: [9, 9], text: 'The component does not render `<html>`, so an Effect writes on it. No rule is called “system”, and so `:root` counts again.' },
        { lines: [13, 14], text: 'One of three is always chosen: that is a group of radio buttons, and it has a name.' },
      ],
    },
    {
      stage: 'typescript', title: 'Names that are checked', sample: 'typed-tokens.tsx',
      notes: [
        { lines: [2, 4], text: '`typeof light` asks for the same names. If one is missing in the dark, this is an error.' },
        { lines: [9, 9], text: 'A misspelt name is an error here. In plain CSS, nobody would say anything.' },
        { lines: [11, 13], text: 'The CSS is made from the two lists, so there is still one place for the values.' },
      ],
    },
    {
      stage: 'real-world', title: 'A drawing that has to know', sample: 'sky-map.tsx',
      notes: [
        { lines: [11, 11], text: '`color` is a finished colour. The token itself is only the text `light-dark(…)`, and a canvas ignores that.' },
        { lines: [13, 13], text: 'This is all the theme is needed for: to know when to draw again. If the page follows the computer, listen to `matchMedia` too.' },
        { lines: [22, 22], text: 'The attribute is in the JSX, so it is there before the Effect reads the colour. If a parent wrote it in an Effect, it would be too late, because the Effects of a child run first.' },
      ],
    },
  ],

  playground: {
    files: ['desk-page.tsx', 'tokens.ts', 'theme-picker.tsx', 'desk-parts.tsx', 'styles.ts'], entry: 'desk-page.tsx', component: 'DeskPage',
    tryThis: [
      'Give `--page` another second value, such as `#10243a`. Open the lamps and choose Dark. How many files did you change?',
      'Take `data-theme="light"` away from `FoyerScreen`. What does it look like in the dark?',
      'Write `console.log(\'panel\')` into `ShowPanel`. Does it appear when you change the theme?',
    ],
  },

  applications: [
    { title: 'Drawings', why: 'A small chart as SVG takes the colour of the text around it. It follows every theme, and needs no code for it.', sample: 'star-chart.tsx' },
    { title: 'One app for several houses', why: 'Two planetariums use the same app, each with its own colours and corners. The house is another question than the theme, so it gets an attribute of its own.', sample: 'houses.tsx' },
    { title: 'Compact or roomy', why: 'Tokens are not only for colours. One for the gaps lets the staff see more rows, and leaves the visitors their space.', sample: 'density.tsx' },
    { title: 'Printing', why: 'A dark page wastes ink. With both values in every token, one rule prints everything in the light theme.', sample: 'print.ts' },
    { title: 'Design systems', why: 'Designers and developers agree on the names. A value can then change without a talk about every page.' },
  ],

  mistakes: [
    { title: 'A name that says the colour', kind: 'maintainability', wrong: 'mistake-names-wrong.tsx', right: 'mistake-names-right.tsx', why: 'In the dark theme, `--white` is black. That is confusing, and here it does harm too: the same name was the ground of the page **and** the writing on the button. Now there is black writing on blue, which is hard to read. Two jobs need two names.' },
    { title: 'A token made from another one, only once', kind: 'assumption', wrong: 'mistake-once-wrong.tsx', right: 'mistake-once-right.tsx', why: '`--button` is worked out where it is written: on `:root`, and there `--accent` is blue. The dark part inherits this finished blue. The title is right, and the button is not. With the theme on `<html>` it seems to work, because that is `:root` as well. Write such a token for every element that has a theme. With `light-dark()`, both colours are handed on, and the trap is gone.' },
    { title: 'Every component asks for the theme', kind: 'performance', wrong: 'mistake-context-wrong.tsx', right: 'mistake-context-right.tsx', why: 'A hall has 50 seats. With the context, **a new colour runs 50 components**, and each of them knows both colours. With the attribute, React runs no seat at all. Keep the context for parts that CSS cannot help, such as a drawing on a canvas.' },
    { title: 'A white field on a dark desk', kind: 'implementation', wrong: 'mistake-field-wrong.tsx', right: 'mistake-field-right.tsx', why: 'The browser paints text fields and scroll bars by itself, and does not know your tokens. `color-scheme: dark` tells it that this part is dark.' },
    { title: 'A menu that leaves its theme behind', kind: 'assumption', wrong: 'mistake-portal-wrong.tsx', right: 'mistake-portal-right.tsx', why: 'The foyer is always light. Its menu goes into the body, though, and gets the theme of the page: during a show, a dark menu opens above a light part. For React, the menu is still inside the section. CSS follows the elements of the page. Say the theme again on the element that goes through the portal.' },
    { title: 'A button without an edge', kind: 'accessibility', wrong: 'mistake-edge-wrong.tsx', right: 'mistake-edge-right.tsx', why: 'Some people let their system choose all colours, such as with a contrast theme in Windows. The browser then replaces your backgrounds, and a button that was only a blue area is gone. A transparent border changes nothing for the others, and becomes visible in that mode.' },
  ],

  assessment: [
    { id: 'name', kind: 'identify', objective: 0, prompt: 'The writing on a button is white in the light theme, and black in the dark one. Which name fits?', options: [
      { text: '`--on-action`', correct: true, because: 'It says what the colour is for: what stands on the action colour. That is true in every theme.' },
      { text: '`--white`', correct: false, because: 'In the dark theme, `--white` would be black.' },
      { text: '`--page`', correct: false, because: 'The page may have the same colour today. It is another job, and the two can part ways in the next theme.' },
      { text: '`--button-white-black`', correct: false, because: 'It lists the values. With a third theme, the name is wrong.' },
    ] },
    { id: 'inherit', kind: 'predict', objective: 2, prompt: 'The desk is dark, and the part for the foyer has its own light theme. How does “Next show: 20:00” look?', sample: 'question-inherit.tsx', options: [
      { text: 'Pink on white', correct: true, because: 'The section reads its own `--page`. It says nothing about `color`, so it inherits the finished pink from the desk.' },
      { text: 'Black on white', correct: false, because: 'That needs `color: var(--text)` on the section. A colour is inherited after it was worked out.' },
      { text: 'Pink on black', correct: false, because: 'The section does set its background, and there `--page` is white.' },
      { text: 'Black on black', correct: false, because: 'Neither fits: the ground is set again on the section, and the writing comes from the desk.' },
    ] },
    { id: 'misspelt', kind: 'predict', objective: 2, prompt: 'Which background does the notice have?', sample: 'question-misspelt.tsx', options: [
      { text: 'None. It is transparent', correct: true, because: 'There is no `--notcie`. The browser notices this too late to go back to silver, so the property counts as not set at all.' },
      { text: 'Silver', correct: false, because: 'The second line has already replaced the first when the browser looks for the token.' },
      { text: 'Gold', correct: false, because: 'The name is misspelt, and the browser does not guess.' },
      { text: 'None, and the console shows an error', correct: false, because: 'It has no background, but nobody says a word about it.' },
    ] },
    { id: 'system', kind: 'scenario', objective: 1, prompt: 'Somebody opens the desk for the first time, on a computer that is set to dark. What fits best?', options: [
      { text: 'Allow both in `color-scheme`, and let the browser follow the computer', correct: true, because: 'The first page is dark already. And if the computer changes in the evening, the page follows.' },
      { text: 'Start light, and offer the choice in the settings', correct: false, because: 'The person has already chosen, for the whole computer. A bright page is a surprise.' },
      { text: 'Read the setting once, and save “dark” as their choice', correct: false, because: 'Nobody has chosen “dark” here. When the computer changes to light, the page would stay dark.' },
      { text: 'Ask in a dialog before the desk opens', correct: false, because: 'The answer is there already, and the dialog is in the way.' },
    ] },
    { id: 'runs', kind: 'boolean', objective: 1, prompt: 'If the attribute on `<html>` changes, React runs every component that uses a token.', answer: false, because: 'React does not even know who uses a token. The browser gives the elements their new colours.' },
    { id: 'spot', kind: 'spot-bug', objective: 1, prompt: 'The operator chooses “Dark”, and later “As the computer”. The computer is light, and the page stays dark. Which line causes it?', sample: 'question-spot.tsx', line: 7, because: 'For “system”, this line does nothing, so the old attribute stays on the page. Write “system” too, or take the attribute away.' },
    { id: 'faint', kind: 'single', objective: 0, prompt: 'Dates use the token `--quiet`. On the light page they are easy to read. In the dark, their contrast is only 2.9 to 1. What do you do?', options: [
      { text: 'Give `--quiet` a brighter value in the dark theme', correct: true, because: 'The name stays, and the light theme too. This is what a second value is for.' },
      { text: 'Use a brighter `--quiet` in both themes', correct: false, because: 'Then the dates are too faint on the light page.' },
      { text: 'Make the dates bold in the dark', correct: false, because: 'The contrast stays the same, and 4.5 to 1 is needed for small bold text as well.' },
      { text: 'Use `--text` for the dates', correct: false, because: 'They can be read then, but they are no longer quiet, in any theme.' },
    ] },
    { id: 'who', kind: 'identify', objective: 2, prompt: 'Which part has to get the theme from React?', options: [
      { text: 'A map of the sky, drawn on a canvas', correct: true, because: 'What is drawn stays as it is. The component has to draw it again, so it must learn about the change.' },
      { text: 'A menu in a portal', correct: false, because: 'It is inside `<html>`, and uses the same tokens. Only a part with a theme of its own has to say it again.' },
      { text: 'A symbol, drawn as SVG', correct: false, because: 'With `currentColor`, it takes the colour of the text around it.' },
      { text: 'A text field', correct: false, because: '`color-scheme` tells the browser how to paint it.' },
    ] },
  ],

  challenge: {
    title: 'The menu that lights up the dome', kind: 'fix', objective: 2,
    brief: 'The desk has a dark theme, but it is not finished. **Open the lamps and choose Dark: the menu stays white.** Four more things are wrong. Repair the theme, so that the whole desk follows it, and only the part for the foyer stays light.',
    instructions: [
      '“Dark” makes the desk dark, and a second click makes it light again. This works already.',
      'The button “Start the show” takes the accent of the theme.',
      'The menu of the lamps always has the theme of the desk.',
      'The part for the foyer stays light: its ground, its writing and its button.',
      'In the dark, the text field is dark too, and its text can be read.',
      'The hint about the doors has a contrast of at least 4.5 to 1 in both themes.',
      'Change `--hint` as you like, and keep all other colours. The checks compare them.',
    ],
    hints: [
      'Ask of each broken part where it gets its colours. The menu is not inside the desk. The field is painted by the browser. The foyer says “light”, and no rule knows that word.',
      '`--button` is made from another token, and it is worked out where it is written: once, on the page.',
      'Let the first rule count for `[data-theme=\'light\']` too, and write `--button` for every element that has a `data-theme`. The foyer also has to say its `color` again.',
      'What is left: `data-theme` on the element in the portal, `color-scheme` in both themes, and a brighter `--hint` in the dark one.',
    ],
    starter: ['challenge/starter/desk.tsx', 'challenge/starter/app.tsx'],
    solution: ['challenge/solution/desk.tsx'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'Most of it is in the CSS. The light theme now has a name, so a part can ask for it. `--button` is written wherever a theme begins, and the foyer says its writing again:' },
      { type: 'code', sample: 'challenge/solution/desk.tsx', marks: [5, 18] },
      { type: 'prose', text: '`color-scheme` is for the text field, and the hint has a value of its own in the dark. The menu goes into the body, outside of the desk, so it needs the attribute once more:' },
      { type: 'code', sample: 'challenge/solution/desk.tsx', marks: [36, 41] },
      { type: 'prose', text: 'Two other ways are just as good. You can write the theme on `<html>` in an Effect, and the menu follows by itself. And with `light-dark()`, each name has both values, and `--button` may be written once.' },
    ],
  },

  references: [
    { title: 'MDN: Using CSS custom properties', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_cascading_variables/Using_CSS_custom_properties' },
    { title: 'MDN: light-dark()', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/light-dark' },
    { title: 'MDN: color-scheme', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/color-scheme' },
    { title: 'W3C: Understanding contrast', url: 'https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html' },
    { title: 'React: Synchronizing with Effects', url: 'https://react.dev/learn/synchronizing-with-effects' },
  ],
}
