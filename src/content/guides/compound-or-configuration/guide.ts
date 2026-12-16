import type { Guide } from '@/content/schema'

const configuration = 'Configuration props'
const compound = 'Compound components'

export const guide: Guide = {
  id: 'compound-or-configuration', slug: 'compound-or-configuration', title: 'Compound Components or configuration props?',
  summary: 'Should a component take its content as data, or as parts that the page arranges?',
  figure: [
    { shape: 'square', box: [4, 22, 78, 86] }, { shape: 'circle', box: [25, 47, 36, 36], cut: true },
    { shape: 'square', box: [110, 8, 86, 114] }, { shape: 'bar', box: [122, 20, 62, 20] }, { shape: 'triangle', box: [122, 54, 28, 26] }, { shape: 'triangle', box: [156, 54, 28, 26] }, { shape: 'triangle', box: [122, 88, 28, 26] },
  ],
  reviewed: '2026-12-12',
  cast: { square: ['Menu'], bar: ['MenuButton'], triangle: ['MenuItem'], circle: ['actions'], ring: ['MenuContext', 'context'] },

  scenario: [
    { type: 'prose', text: 'You look after a `Menu` that fourteen products use. A page passes a label and a list of `actions`, and `Menu` draws the rest. Most menus need nothing more.' },
    { type: 'prose', text: 'Now the project page asks for three things: a link to the website, a line between two groups, and a short hint beside one item. You can add props for them, or you can split `Menu` into parts.' },
    { type: 'prose', text: 'This is how it looks with props. It works. But `href` quietly switches off `onSelect`, and the next request will be another prop.' },
    { type: 'code', sample: 'menu-request.tsx', marks: [3, 9] },
  ],

  approaches: [
    {
      name: configuration, sample: 'menu-config.tsx', marks: [5, 5], lesson: 'composition-over-configuration',
      solves: 'The page describes **what** it needs as data, and `Menu` decides how to show it. Using it takes one line, every menu looks the same, and nobody can put a part in the wrong place.',
      limits: [
        'A page can do only what a prop allows. Anything else needs a change to `Menu` and a new release.',
        'Optional props start to affect each other, and the combinations are hard to test.',
        'Markup does not fit well into data. A bold word in a label already needs a way round.',
      ],
    },
    {
      name: compound, sample: 'menu-compound.tsx', marks: [3, 14], lesson: 'compound-components',
      solves: 'The page writes the parts, and they share their state through `context`. The line, the link and the hint are ordinary JSX on the page that wants them, so `Menu` does not change.',
      limits: [
        'The simplest menu takes more lines, on every page.',
        'A page can leave a part out, or put it outside `Menu`. TypeScript does not notice. An error while running does.',
        'Pages now depend on the names and the order of the parts, so changing those breaks pages.',
      ],
    },
  ],

  differences: [
    { about: 'Who decides the layout', values: ['`Menu`', 'The page'] },
    { about: 'A menu with two actions', values: ['One line', 'One element for each part'] },
    { about: 'Something new on one page', values: ['A prop, and a release for everyone', 'JSX on that page'] },
    { about: 'What can go wrong', values: ['Props that cancel each other', 'Parts that are missing or misplaced'] },
    { about: 'Changing every menu at once', values: ['Easy: the markup is in one place', 'Harder: each page has its own arrangement'] },
    { about: 'Performance', values: ['Opening it renders the whole menu', 'Opening it renders `Menu` and the parts that read the `context`. The difference is too small to decide by'] },
  ],

  decide: [
    { id: 'layout', ask: 'Do some pages need a different layout, or something extra between the parts?', answers: [
      { text: 'No, it should look the same everywhere', choose: configuration, because: 'The component should own a layout that never changes. Data is shorter to write and cannot be arranged wrongly.', approaches: [configuration] },
      { text: 'Yes, some pages do', to: 'state' },
      { text: 'I do not know yet', choose: `${configuration}, for now`, because: 'Begin with the smaller choice. You can add parts later and build the old component from them, so pages that use it do not have to change.', approaches: [configuration] },
    ] },
    { id: 'state', ask: 'Do the parts share something that changes, such as which one is open or selected?', answers: [
      { text: 'Yes', to: 'usual' },
      { text: 'No, they only sit next to each other', choose: 'Neither: ordinary children', because: 'Without shared state, the parts have nothing to tell each other. Take `children`, and add small components for the pieces that repeat.', approaches: [] },
    ] },
    { id: 'usual', ask: 'Do most pages still want the standard version?', answers: [
      { text: 'Yes, only a few are special', choose: 'Both, one on top of the other', because: 'Build the parts first. Then make a small component that takes data and uses the parts. Most pages keep their one line, and special pages use the parts.', approaches: [compound, configuration] },
      { text: 'No, nearly every page is different', choose: compound, because: 'A standard version would hardly be used. Offer the parts, with good error messages for those that end up in the wrong place.', approaches: [compound] },
    ] },
  ],

  recommendation: [
    { type: 'prose', text: 'For this menu, **both**. Twelve of the fourteen products want a label and a list of `actions`, so they keep exactly that. The project page gets the parts.' },
    { type: 'prose', text: '`ActionMenu` is only a few lines, because the parts do the work. There is one place for the behaviour, and no page has to change today.' },
    { type: 'callout', title: 'Left out to keep the example short', text: 'A real menu also closes with Escape and when you click elsewhere. That belongs in `Menu`, whichever approach you choose.' },
    { type: 'code', sample: 'menu-both.tsx', marks: [5, 14] },
  ],
  unless: [
    'If only one page needed something special, we would leave `Menu` alone and let that page build its own.',
    'If the items came from a server as data, configuration would fit: the list is the content.',
    'If nearly every page arranged its menu differently, we would offer only the parts.',
    'If pages kept putting parts in the wrong place, we would go back to fewer, larger parts.',
  ],

  references: [
    { title: 'React: Passing JSX as children', url: 'https://react.dev/learn/passing-props-to-a-component#passing-jsx-as-children' },
    { title: 'React: Passing data deeply with context', url: 'https://react.dev/learn/passing-data-deeply-with-context' },
    { title: 'WAI-ARIA: Disclosure pattern', url: 'https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/' },
  ],
}
