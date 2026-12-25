import type { Guide } from '@/content/schema'

const controlled = 'Controlled'
const uncontrolled = 'Uncontrolled'
const both = 'Both in one component'

export const guide: Guide = {
  id: 'controlled-or-uncontrolled', slug: 'controlled-or-uncontrolled', title: 'Controlled or uncontrolled components?',
  summary: 'You write a component that holds a choice. Should the page keep the value, the component, or should each page decide?',
  figure: [
    { shape: 'circle', box: [8, 12, 44, 44] }, { arrow: [58, 34, 74, 46] }, { shape: 'bar', box: [8, 84, 48, 18] },
    { arrow: [62, 92, 74, 82] }, { shape: 'square', box: [82, 36, 56, 56] }, { arrow: [144, 64, 156, 64] }, { shape: 'triangle', box: [158, 46, 38, 34] },
  ],
  reviewed: '2026-12-25',
  cast: { square: ['PitchPicker'], circle: ['value'], triangle: ['onChange'], bar: ['defaultValue'], ring: ['own'], frame: ['BookingForm'] },

  scenario: [
    { type: 'prose', text: 'A campsite takes bookings online. You wrote a `PitchPicker` for the `BookingForm`. Nobody needs the pitch before the form is sent, so the radio buttons keep it, and the form reads it.' },
    { type: 'code', sample: 'booking-form.tsx', marks: [5, 11] },
    { type: 'prose', text: 'Now two more pages want the picker. One shows a map, and marks the chosen pitch at once. The other has a button, “Surprise me”, that chooses a pitch for the guest. The picker as it is can do neither. What should it become?' },
  ],

  approaches: [
    {
      name: controlled, sample: 'picker-controlled.tsx', marks: [12, 14], lesson: 'controlled-uncontrolled',
      solves: 'The page keeps the pitch. The map reads it, and “Surprise me” sets it. `PitchPicker` has no state, so there is only one way in which it can work.',
      limits: [
        'Every page needs a state, even a form that only sends the pitch.',
        'The page runs at each choice. Here that costs nothing. On a large page it can.',
        'A page that ignores `onChange` has a picker that does not move.',
      ],
    },
    {
      name: uncontrolled, sample: 'picker-own.tsx', marks: [9, 10], lesson: 'building-forms',
      solves: 'The radio buttons keep the pitch, and a form finds it under their `name`. Neither the page nor the picker needs a state, and a choice runs no component.',
      limits: [
        'The map does not learn about a choice.',
        '“Surprise me” can only start the picker again, with a new `key` and another `defaultValue`.',
        'If the picker also reported each choice, the page would have a copy. Changing the copy would not change the picker.',
      ],
    },
    {
      name: both, sample: 'picker-both.tsx', marks: [11, 17], lesson: 'controlled-uncontrolled',
      solves: 'A page that gives a `value` decides. In every other page, the picker keeps the pitch in `own`. Each page writes only what it needs.',
      limits: [
        'Two ways to work means that each change has to be tested in both.',
        'A page that has no `value` yet, because it is still loading, gets an uncontrolled picker without asking for one. A choice made then is lost when the value arrives.',
        'The props allow mixes that make no sense, unless the types forbid them.',
      ],
    },
  ],

  differences: [
    { about: 'Who keeps the pitch', values: ['The page', 'The radio buttons', 'The page if it gives a value, or else the picker'] },
    { about: 'Code in a form that only sends it', values: ['A state and two props', 'Nothing, or a starting value', 'Nothing, or a starting value'] },
    { about: 'A button that chooses a pitch', values: ['Sets the state', 'Starts the picker again', 'Sets the state, if the page gives the value'] },
    { about: 'What runs at a choice', values: ['The page and the picker', 'No component', 'The page and the picker, or the picker alone'] },
    { about: 'Ways to test', values: ['One', 'One', 'Two, and the change between them'] },
  ],

  decide: [
    { id: 'early', ask: 'Does any page need the value before the form is sent, or have to change it?', answers: [
      { text: 'No', choose: uncontrolled, because: 'The browser keeps the value, and the form reads it once. You can still change the picker on the day that a page needs more.', approaches: [uncontrolled] },
      { text: 'Yes, at least one', to: 'known' },
    ] },
    { id: 'known', ask: 'Can you change all the pages that use the component?', answers: [
      { text: 'Yes, they are in our app', to: 'plain' },
      { text: 'No, it is in a library for other teams', choose: both, because: 'You do not know what their pages need, and they cannot change your component. The extra code is written once, and saves work in many places.', approaches: [both] },
    ] },
    { id: 'plain', ask: 'Do many of these pages only send the value?', answers: [
      { text: 'No, only a few', choose: controlled, because: 'One state in each of those pages is a small price for a component that works in one way only.', approaches: [controlled] },
      { text: 'Yes, most of them', choose: `${controlled}, with a small field around it`, because: 'The field keeps the state for the plain pages. The picker inside stays simple, and the other pages use it directly.', approaches: [controlled] },
    ] },
  ],

  recommendation: [
    { type: 'prose', text: 'For the campsite, **controlled**. Two of the three pages need the pitch at once, and all three are in the same app. The form pays with one line of state. It can still read the pitch when it is sent, because the radio buttons have a `name`.' },
    { type: 'prose', text: 'If more plain forms come, do not teach `PitchPicker` a second way. Put a small component around it that keeps the state:' },
    { type: 'code', sample: 'pitch-field.tsx', marks: [4, 7] },
    { type: 'prose', text: 'Now there are two components, and the name says which one keeps the value. Nobody can get the wrong one because a `value` was missing.' },
  ],
  unless: [
    'If the map and the button had never come, the first picker would have been right. Do not make a component controlled just in case.',
    'If the picker went into a library for many teams, both ways in one component would be worth the work. People know the pair of props from form fields.',
    'If the page only wanted to forbid some pitches, it would not need the value. A list of the pitches that are taken would be enough.',
  ],

  references: [
    { title: 'React: Controlled and uncontrolled components', url: 'https://react.dev/learn/sharing-state-between-components#controlled-and-uncontrolled-components' },
    { title: 'React DOM: input', url: 'https://react.dev/reference/react-dom/components/input' },
    { title: 'MDN: FormData', url: 'https://developer.mozilla.org/en-US/docs/Web/API/FormData' },
  ],
}
