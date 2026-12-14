import type { Guide } from '@/content/schema'

const state = 'useState'
const reducer = 'useReducer'

export const guide: Guide = {
  id: 'state-or-reducer', slug: 'state-or-reducer', title: 'useState or useReducer?',
  summary: 'Should each value have its own setter, or should one function decide every change?',
  figure: [
    { shape: 'ring', box: [6, 8, 34, 34] }, { shape: 'ring', box: [6, 48, 34, 34] }, { shape: 'ring', box: [6, 88, 34, 34] },
    { shape: 'triangle', box: [100, 6, 40, 34] }, { arrow: [120, 46, 120, 64] }, { shape: 'circle', box: [98, 70, 44, 44] },
    { arrow: [148, 92, 160, 92] }, { shape: 'ring', box: [164, 74, 34, 34] },
  ],
  reviewed: '2026-12-14',
  cast: { ring: ['filters'], circle: ['filtersReducer'], triangle: ['action'], square: ['FilterPanel'] },

  scenario: [
    { type: 'prose', text: 'A shop has a `FilterPanel`: a search field, a category, a price range and “In stock only”. Five values, each with its own `useState`. So far, each field changes only itself.' },
    { type: 'code', sample: 'filters-start.tsx', marks: [5, 9] },
    { type: 'prose', text: 'Now two rules arrive. Prices differ between categories, so choosing another category clears the range. And a new button, “Clear filters”, resets everything. Both rules change several values at once.' },
  ],

  approaches: [
    {
      name: state, sample: 'filters-state.tsx', marks: [11, 20], lesson: 'state-basics',
      solves: 'Each value keeps its own setter. The rules go into the handlers that need them: `choose` sets three values, and `clear` sets all five. React applies all the changes of one click together.',
      limits: [
        'A rule lives in every handler that needs it. A sixth filter has to be added to `clear` by hand, and is easily forgotten.',
        'To test a rule, you render the panel and click.',
        'Reading a handler does not tell you which other values must change with it.',
      ],
    },
    {
      name: reducer, sample: 'filters-reducer.tsx', marks: [10, 21], lesson: 'reducers',
      solves: 'The handlers only say what happened, such as `category_chosen`. `filtersReducer` decides what that means for all five values, in one place. “Clear” is one line, because the empty filters are one value.',
      limits: [
        'More code: a type for the actions, and a case for each.',
        'To see what a click does, you look in the reducer, one step away from the button.',
        'For a field that only changes itself, the action is a detour.',
      ],
    },
  ],

  differences: [
    { about: 'Where the rules live', values: ['In each handler that needs them', 'In one function'] },
    { about: 'One event that changes several values', values: ['Several setters, in each handler', 'One action, and one case'] },
    { about: 'A value that only changes itself', values: ['One line', 'A type, an action and a case'] },
    { about: 'Testing the rules', values: ['Render the component and click', 'Call the reducer with a state and an action'] },
    { about: 'Performance', values: ['The same: the component renders when the state changes', 'The same'] },
  ],

  decide: [
    { id: 'together', ask: 'Does one event change several values at once?', answers: [
      { text: 'No, each value changes on its own', choose: state, because: 'Separate values with separate setters are the simplest code there is. A reducer would only add a detour.', approaches: [state] },
      { text: 'Yes, some events do', to: 'handlers' },
    ] },
    { id: 'handlers', ask: 'Do several handlers change the same values, following rules?', answers: [
      { text: 'Yes, and the rules grow', choose: reducer, because: 'Each rule is then written once, in the reducer, and every handler only says what happened.', approaches: [reducer] },
      { text: 'No, one handler changes them, and that is all', to: 'test' },
    ] },
    { id: 'test', ask: 'Do you want to test those rules without rendering the component?', answers: [
      { text: 'Yes', choose: reducer, because: 'A reducer is a plain function. Each rule becomes a call with a state and an action.', approaches: [reducer] },
      { text: 'No, testing through the page is enough', choose: `${state}, with the values in one object`, because: 'Values that change together can be one object in one state. One setter then changes them in one step, without a reducer.', approaches: [state] },
    ] },
  ],

  recommendation: [
    { type: 'prose', text: 'For the filters, **`useReducer`**. Two events already change several values, and every new filter would have to be added to `clear`. The reducer keeps the rules in one place, and “Clear” cannot forget anything.' },
    { type: 'prose', text: 'That does not make every value in the component part of it. Whether the panel is folded away on a phone has nothing to do with the filters, so it keeps its own `useState`. Both often live side by side in one component.' },
    { type: 'code', sample: 'filters-both.tsx', marks: [7, 8] },
  ],
  unless: [
    'If the panel had only a search field, `useState` would be enough.',
    'If the filters had to be in the address of the page, so that people can share a link, they would be read from the URL instead of kept in state.',
    'If several pages used the same filters, the reducer would move into a custom hook that each page calls.',
  ],

  references: [
    { title: 'React: Comparing useState and useReducer', url: 'https://react.dev/learn/extracting-state-logic-into-a-reducer#comparing-usestate-and-usereducer' },
    { title: 'React: useReducer', url: 'https://react.dev/reference/react/useReducer' },
    { title: 'React: Choosing the state structure', url: 'https://react.dev/learn/choosing-the-state-structure' },
  ],
}
