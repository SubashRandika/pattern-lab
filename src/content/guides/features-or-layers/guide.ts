import type { Guide } from '@/content/schema'

const layers = 'Folders by layer'
const features = 'Folders by feature'

export const guide: Guide = {
  id: 'features-or-layers', slug: 'features-or-layers', title: 'Feature-based or layered architecture?',
  summary: 'Layers sort code by what it knows, features by what it is about. A large app usually needs both: features outside, and layers inside each of them.',
  figure: [
    { shape: 'frame', box: [6, 10, 86, 110] }, { shape: 'square', box: [32, 24, 34, 24] }, { shape: 'triangle', box: [34, 54, 30, 24] }, { shape: 'circle', box: [36, 84, 26, 26] },
    { shape: 'frame', box: [108, 10, 86, 110] }, { shape: 'square', box: [134, 24, 34, 24] }, { shape: 'triangle', box: [136, 54, 30, 24] }, { shape: 'circle', box: [138, 84, 26, 26] },
  ],
  reviewed: '2026-12-24',
  cast: { square: ['RehearsalCard'], triangle: ['waitsForBreak'], circle: ['reportLate'] },

  scenario: [
    { type: 'prose', text: 'A choir has an app with four screens: rehearsals, songs, singers and concerts. Its folders are called `components`, `rules` and `data`, and everybody finds everything.' },
    { type: 'prose', text: 'Then other choirs want to use it. A year later there are forty screens, and a second team builds the sale of tickets. One evening, a singer asks for something small: **to say that they will be late for a rehearsal**. That needs three things:' },
    { type: 'list', items: [
      '**Something to click on:** the form in `RehearsalCard`.',
      '**A rule of the choir:** `waitsForBreak`, for those who are more than 15 minutes late.',
      '**A request to the server:** `reportLate`.',
    ] },
    { type: 'prose', text: 'Three files, among a few hundred others. Do you leave the folders as they are, or sort them by rehearsals, songs and tickets?' },
  ],

  approaches: [
    {
      name: layers, sample: 'layers/components/rehearsal-card.tsx', marks: [4, 5], lesson: 'layers-and-data-access',
      solves: 'The folders say **what a file may know**. Everything that talks to the server is in `data`, and every rule is in `rules`. A component that calls the server by itself stands out.',
      limits: [
        'One small wish touches three folders, and each of them is full of other subjects.',
        'Nothing says which files belong to the rehearsals. To remove them, you have to search.',
        'Two teams work in the same folders, and can use everything that the other one writes.',
      ],
    },
    {
      name: features, sample: 'features/rehearsals/card.tsx', marks: [4, 5], lesson: 'feature-based-architecture',
      solves: 'The folders say **what the app is about**. The card, the rule and the request are next to each other. Each team has folders of its own, and an `index.ts` names what the others may use.',
      limits: [
        'Somebody has to decide where a subject ends. Is a concert ticket about concerts or about tickets?',
        'The folder alone does not keep the request out of the component. That still needs an agreement inside each feature.',
        'With four screens, you get many folders with two files in each.',
      ],
    },
  ],

  differences: [
    { about: 'What the first folders are called', values: ['`components`, `rules`, `data`', '`rehearsals`, `songs`, `tickets`'] },
    { about: 'Being late for a rehearsal', values: ['3 files in 3 folders', 'The same 3 files in 1 folder'] },
    { about: 'A new address for the server', values: ['1 file, in `data`', '1 file, in `shared`, if every feature asks through it'] },
    { about: 'Taking a subject out of the app', values: ['Search in every folder', 'Delete its folder, and what imports it'] },
    { about: 'What a lint rule can watch', values: ['Which layer may call the server', 'Which files of a feature others may use'] },
  ],

  decide: [
    { id: 'size', ask: 'How many screens does the app have, or will it surely have soon?', answers: [
      { text: 'A handful', choose: 'Folders by layer, and few of them', because: 'You still see everything at once. Start with `components` and `data`. Changing the folders later is mostly moving files.', approaches: [layers] },
      { text: 'Many', to: 'teams' },
    ] },
    { id: 'teams', ask: 'Do several teams work in it?', answers: [
      { text: 'Yes', to: 'far' },
      { text: 'No, one team', to: 'change' },
    ] },
    { id: 'change', ask: 'What did your last ten changes touch?', answers: [
      { text: 'Mostly one subject, from the screen to the server', to: 'far' },
      { text: 'Mostly one layer, in many subjects', choose: layers, because: 'What changes together is already together. This is rare in an app with many screens, so look again in half a year.', approaches: [layers] },
    ] },
    { id: 'far', ask: 'Is there much between the screen and the server: other names, rules, answers with a meaning?', answers: [
      { text: 'Yes', choose: 'Features outside, layers inside', because: 'Each feature has its components, its rules and its data in files of their own. That is what this choir needs.', approaches: [features, layers] },
      { text: 'No, the app shows what the server sends', choose: features, because: 'One file for the requests is enough in each feature. Add a file for the rules when there is a rule.', approaches: [features] },
    ] },
  ],

  recommendation: [
    { type: 'prose', text: 'Use both, in this order: **features outside, layers inside**. The two answer different questions. A feature says which files belong together, and a layer says what each file may know.' },
    { type: 'prose', text: 'So `rehearsals` gets one folder. In it, `RehearsalCard`, `waitsForBreak` and `reportLate` keep a file each, and the component still does not know the address of the server. The other features see only this:' },
    { type: 'code', sample: 'features/rehearsals/index.ts' },
    { type: 'heading', text: 'Getting there' },
    { type: 'prose', text: 'Do not move three hundred files in one week. Put the next new subject, the tickets, into a feature. Then move an old one when you work on it anyway. In the example of this guide, only the imports are different: the code in the files stayed the same.' },
    { type: 'heading', text: 'Not too early' },
    { type: 'prose', text: 'The app with four screens did nothing wrong. Folders for forty screens would have made it harder to read, and nobody knew yet that tickets would become a subject.' },
  ],
  unless: [
    'If the app stays small, keep the few folders by layer.',
    'If a feature grows to dozens of files, give it folders for its layers. Until then, files are enough.',
    'If several apps use the same part, a folder is not enough. Make it a package of its own.',
    'If one team looks after everything about the server, and another one after the screens, layers follow the teams. Ask first whether each wish then has to wait for both.',
  ],

  references: [
    { title: 'Next.js: Project structure', url: 'https://nextjs.org/docs/app/getting-started/project-structure' },
    { title: 'Martin Fowler: Presentation Domain Data Layering', url: 'https://martinfowler.com/bliki/PresentationDomainDataLayering.html' },
  ],
}
