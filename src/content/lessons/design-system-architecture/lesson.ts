import type { Lesson } from '@/content/schema'

export const lesson: Lesson = {
  id: 'design-system-architecture',
  cast: { frame: ['PassportPage', 'PermitPage'], square: ['DateField'], circle: ['stories'], triangle: ['catalogue'], ring: ['status'], bar: ['OldDateField'] },

  recap: {
    idea: 'A design system is a library and an agreement: what belongs in it, how a component gets in and out, and where everybody can see it.',
    sample: 'recap.tsx',
    use: ['Several teams build pages that should look and work alike', 'The same component is written again and again'],
    avoid: ['One team builds everything. A folder of shared components is enough', 'Nobody has time to look after it'],
    remember: [
      'The system knows no team. Special wishes stay with the team that has them.',
      'Each component has a status: trial, stable or leaving.',
      'Make the list from the stories, never by hand.',
      'Going out needs a successor, a date and a count.',
      'A rule finds what it can read. The rest needs people.',
    ],
  },

  discover: [
    { type: 'prose', text: 'A town hall has a React library with buttons, notices and a `DateField`. It has been there for a year. Still, the passport office, the parking office and the wedding office have five kinds of date field between them.' },
    { type: 'evolution', steps: [
      { label: '1. Nobody knew', note: 'The parking office never heard of `DateField`, so `PermitPage` has a field of its own. Somebody types 03/04/2027, the third of April, and reads **“Valid until 4 March 2027”**: `new Date` takes the month first. The field has no name for screen readers either.', sample: 'offices/parking/permit-page-1.tsx', marks: [6, 10] },
      { label: '2. Everybody is welcome', note: 'So the library invites all offices, and says yes to every wish. Now `DateField` knows passports, parking zones and weddings. A page of a fourth office reads **“Valid from, zone undefined”**. A change for one office is a risk for the others.', sample: 'system/mistake-everything-wrong.tsx', marks: [5, 14] },
      { label: '3. A list of what there is', note: 'Then somebody writes a list. Half a year later, **each of its entries is wrong**, and `Notice` is missing. `TimeField` was never finished. After the second disappointment, people stop looking.', sample: 'system/list-by-hand.ts', marks: [2, 6] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**A library cannot be found by itself.** To write a field again takes an hour. To find out whether there is one, and whether it is any good, can take longer.',
      '**Nobody decides.** Without an agreement, the answer to each wish depends on who was asked.',
      '**Old parts stay for ever,** because nobody knows who still uses them.',
    ] },
    { type: 'prose', text: 'The code of the library was fine. What was missing around it?' },
  ],

  concept: [
    { type: 'prose', text: 'A **design system** is what several teams have agreed on, so that their pages look and work alike: names for colours and distances, components, and rules for changing them. The library is the part that a computer can run. The architecture is about the rest: who may add what, where it is shown, and how it leaves.' },
    { type: 'heading', text: 'What belongs in it' },
    { type: 'table', head: ['In the system', 'In the office'], rows: [
      ['Something that two offices need already', 'Something that one office needs, or that somebody may need one day'],
      ['`DateField`, which asks for a day', 'The day on which a passport is ready'],
      ['It makes sense without naming any office', 'Its name has “passport” or “parking” in it'],
    ] },
    { type: 'prose', text: 'An office builds on the system, and adds what only it knows. Imports point one way: offices import the system, and the system never imports an office.' },
    { type: 'code', sample: 'offices/passports/pick-up-date.tsx', marks: [10, 13] },
    { type: 'heading', text: 'How a component gets in' },
    { type: 'prose', text: 'Agree on a short list, the same for everybody. This one is our advice:' },
    { type: 'list', items: [
      '**Two offices need it**, and both have seen it.',
      '**Its states are shown**: empty, filled, wrong, with a long text.',
      '**It works with the keyboard and a screen reader.** Each office gets that for nothing, or a mistake for nothing.',
      '**Somebody answers for it.** This is a name, and not “the team”.',
    ] },
    { type: 'heading', text: 'What a status promises' },
    { type: 'table', head: ['Status', 'What an office can expect'], rows: [
      ['trial', 'It works, but its props may still change. Try it, and say what is missing'],
      ['stable', 'Changes follow the version numbers. Use it everywhere'],
      ['leaving', 'It still works. It has a successor, and a day on which it goes'],
    ] },
    { type: 'heading', text: 'One place to look' },
    { type: 'prose', text: 'A **story** shows a component in one state. The tests need the `stories` anyway, so they stay right. Make the list from them: then a component is in the `catalogue` with the states that it really has.' },
    { type: 'code', sample: 'system/catalogue.ts', marks: [7, 13] },
    { type: 'prose', text: 'Storybook can show the stories as pages. A page of your own can do it too, and add what your offices ask for: the `status`, the name of the person, and when to use something else.' },
    { type: 'heading', text: 'How a component gets out' },
    { type: 'list', items: [
      '**Name the successor.** Without one, an office copies the old code, and you have a sixth date field.',
      '**Name the day.** “Soon” is never.',
      '**Count.** A lint rule finds every use. When the count is zero, remove the component with the next large version.',
    ] },
    { type: 'heading', text: 'Rules that a tool can check' },
    { type: 'table', head: ['The rule finds', 'It does not see'], rows: [
      ['The colour `#a33c00` in a page', '`rgb(163 60 0)`, the word `red`, or a colour in a template string'],
      ['`type="date"` in a page', '`type={kind}`, or a text field that asks for a date'],
      ['An import of `OldDateField`', 'A copy of its code'],
    ] },
    { type: 'prose', text: 'Such a rule reads the code, and does not understand it. The one of this lesson also reports a link to `#cafe`, because that could be a colour. Rules catch what happens by accident. For the rest, look at the pages together now and then.' },
    { type: 'heading', text: 'Who does the work?' },
    { type: 'table', head: ['Who', 'Good', 'Bad'], rows: [
      ['One team for the system', 'One style, and clear answers', 'Offices wait for it'],
      ['People from all offices', 'It fits real pages', 'Everyone has other work first'],
      ['Both: a small team that reviews, and offices that propose', 'Offices do not wait, and somebody decides', 'It takes time for conversations'],
    ] },
    { type: 'heading', text: 'When is this too much?' },
    { type: 'prose', text: 'With one team and one app, ask across the table. Start with a shared folder, tokens for the colours, and five components that everybody needs. Add a status and a way out when somebody you do not know uses them.' },
    { type: 'callout', title: 'Pattern or agreement?', text: 'This is an **architecture approach**, and most of it is not code. React has no part in it. Storybook and ESLint are tools of their own, and other tools can do the same work.' },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Component Library Architecture** is about the package in which the components travel.',
      '**Tokens and Theming** gives the colours their names.',
      '**Visual and Accessibility Testing** turns stories into tests.',
      '**Component Variants** keeps the looks of one component few.',
    ] },
  ],

  implementation: [
    {
      stage: 'basic', title: 'A component that knows no office', sample: 'system/date-field.tsx',
      notes: [
        { lines: [5, 10], text: 'What every office needs of a day. Nothing here says what the day is for.' },
        { lines: [6, 6], text: 'One way to write a day, said where people look. The parking office could not confuse the month any more.' },
        { lines: [17, 21], text: 'The name and the hint are connected to the field. All offices get this together with the component.' },
      ],
    },
    {
      stage: 'improved', title: 'Its states and its status', sample: 'system/date-field.stories.tsx',
      notes: [
        { lines: [8, 8], text: 'The `status` is a tag, beside the component. Whoever changes one sees the other.' },
        { lines: [15, 19], text: 'Three states that anybody can open. The name of each export is the name of the state.' },
      ],
    },
    {
      stage: 'recommended', title: 'A list that cannot be out of date', sample: 'system/catalogue.ts',
      notes: [
        { lines: [7, 12], text: 'Takes the files of stories, and gives the name, the `status` and the states. In Vite, `import.meta.glob` with `eager` collects the files.' },
        { lines: [16, 20], text: 'What the system exports without a story or without a `status`. Let a test expect an empty list: then nothing gets in unseen.' },
      ],
    },
    {
      stage: 'real-world', title: 'Rules for all offices', sample: 'lint-rules.ts',
      notes: [
        { lines: [3, 10], text: 'Two selectors, for a colour in the code and for a bare date field. The message says what to use, not only what is wrong.' },
        { lines: [11, 14], text: 'The way out: the successor and the day, in the editor of everyone who still uses it.' },
        { lines: [22, 23], text: 'A new colour is an error, and stops the change. The old field is a warning: it still works. The number of warnings of an office is what it has left to do.' },
        { lines: [25, 27], text: 'The other direction. If the system imports from an office, the rule stops it.' },
      ],
    },
  ],

  mistakes: [
    { title: 'Every wish becomes a prop', kind: 'overengineering', wrong: 'system/mistake-everything-wrong.tsx', right: 'offices/passports/pick-up-date.tsx', why: 'The system now changes whenever an office does, and each office carries the props of the others. A wish of one office is a component in that office, built on `DateField`. If a second one needs the same, talk about it again.' },
    { title: 'A list that somebody has to remember', kind: 'maintainability', wrong: 'system/list-by-hand.ts', right: 'system/catalogue.ts', why: 'Nothing happens when the list is wrong, so it becomes wrong. This one calls `OldDateField` stable, so offices went on choosing it. What can be read from the code should not be written twice.' },
    { title: '“The rules are green”', kind: 'assumption', wrong: 'offices/parking/mistake-silent-wrong.tsx', right: 'offices/parking/mistake-silent-right.tsx', why: 'This page has a colour of its own, and a date field without a name, and the rules report nothing. They look for a few forms of a mistake, and not for the mistake. Zero reports means that nobody went past the system by accident. It does not mean that the page uses it.' },
    { title: 'Removed from one day to the next', kind: 'maintainability', wrong: 'system/mistake-removed-wrong.ts', right: 'system/old-date-field.tsx', why: 'The next version has no `OldDateField`, so the wedding office cannot take it. It stays on the old one, and misses every repair. Keep the old name for a while as a thin layer over the new component: its pages get the better field at once, and each change is small.' },
  ],

  assessment: [
    { id: 'zone', kind: 'scenario', objective: 0, prompt: 'The parking office needs a field that shows on a map in which zone a street lies. No other office deals with zones. Where does it go?', options: [
      { text: 'Into the parking office, built from parts of the system', correct: true, because: 'One office needs it, and its name says which. The colours and the buttons still come from the system.' },
      { text: 'Into the system, because it could be useful one day', correct: false, because: 'Then the system has to look after something that nobody else has asked for.' },
      { text: 'Into the system, with the status trial', correct: false, because: 'Trial is for something that several offices are going to use, and that is not finished.' },
      { text: 'Into `DateField`, as a prop', correct: false, because: 'A street is not a day. And each prop for one office is carried by all.' },
    ] },
    { id: 'spot', kind: 'spot-bug', objective: 0, prompt: 'This component stands in the system. Which line does not belong there?', sample: 'system/question-spot.tsx', line: 3, because: 'The system imports from an office. When the passport fee changes, a component of all offices changes with it. The page should hand over the amount.' },
    { id: 'rules', kind: 'predict', objective: 2, prompt: 'The rules of this lesson check this page. What do they report?', sample: 'offices/weddings/question-rules.tsx', options: [
      { text: 'A warning for `OldDateField`, and an error for the border', correct: true, because: 'The border has a colour that begins with a hash. The word `gold` is a colour too, but the rule does not know words.' },
      { text: 'A warning for `OldDateField`, and two errors for the colours', correct: false, because: '`gold` is not seen. The rule looks for a hash and numbers.' },
      { text: 'Only an error for the border', correct: false, because: 'The import of `OldDateField` gets a warning.' },
      { text: 'Nothing, because the page uses the system', correct: false, because: 'It does, and still has a colour of its own and a component that is leaving.' },
    ] },
    { id: 'trial', kind: 'single', objective: 1, prompt: 'What does the status “trial” tell an office?', options: [
      { text: 'You can use it, but its props may still change', correct: true, because: 'So the office can decide whether to try it now, or to wait.' },
      { text: 'It has mistakes, so do not use it', correct: false, because: 'It works. What is open is its shape, and for that somebody has to use it.' },
      { text: 'It will be removed soon', correct: false, because: 'That is “leaving”.' },
      { text: 'Only the team of the system may use it', correct: false, because: 'Then nobody would find out what is missing.' },
    ] },
    { id: 'made', kind: 'single', objective: 1, prompt: 'Why is the catalogue made from the stories?', options: [
      { text: 'It shows what is really there, and nobody has to remember it', correct: true, because: 'A new story appears by itself, and a component that is gone disappears.' },
      { text: 'Because stories are faster than a list', correct: false, because: 'Speed does not matter here. Whether it is right does.' },
      { text: 'Because Storybook allows no other list', correct: false, because: 'It has nothing against one. The list would only be wrong soon.' },
      { text: 'So that no component needs a status any more', correct: false, because: 'It still does. A person decides it, and it stands beside the stories.' },
    ] },
    { id: 'ready', kind: 'boolean', objective: 0, prompt: 'When the library is published, the design system is finished.', answer: false, because: 'The town hall had a library for a year, and five kinds of date field. People also need to find it, trust it, and know how to change it.' },
    { id: 'gone', kind: 'identify', objective: 2, prompt: 'Which of these shows best that `OldDateField` can be removed?', options: [
      { text: 'The rule finds no import of it in any office', correct: true, because: 'It counts what is used. Then the next large version can leave it out.' },
      { text: 'Its day in June 2027 has come', correct: false, because: 'The day is a promise to the offices, and does not say that all of them are ready.' },
      { text: 'Nobody has asked about it for months', correct: false, because: 'People ask about what does not work. This one works.' },
      { text: '`DateField` is stable', correct: false, because: 'That is needed before the old one starts to leave. It says nothing about who still uses it.' },
    ] },
  ],

  references: [
    { title: 'Storybook: Tags', url: 'https://storybook.js.org/docs/writing-stories/tags' },
    { title: 'Storybook: Documentation', url: 'https://storybook.js.org/docs/writing-docs' },
    { title: 'ESLint: no-restricted-syntax', url: 'https://eslint.org/docs/latest/rules/no-restricted-syntax' },
    { title: 'Vite: Glob import', url: 'https://vite.dev/guide/features.html#glob-import' },
  ],
}
