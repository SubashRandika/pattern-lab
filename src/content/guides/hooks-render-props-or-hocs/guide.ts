import type { Guide } from '@/content/schema'

const hook = 'Custom hook'
const renderProp = 'Render prop'
const hoc = 'Higher-order component'

export const guide: Guide = {
  id: 'hooks-render-props-or-hocs', slug: 'hooks-render-props-or-hocs', title: 'Custom hook, render prop or higher-order component?',
  summary: 'Several components need the same behaviour. There are three ways to share it, and old code uses all of them.',
  figure: [
    { shape: 'square', box: [14, 45, 38, 38] },
    { shape: 'bar', box: [66, 40, 56, 48] }, { shape: 'circle', box: [79, 49, 30, 30], cut: true },
    { shape: 'triangle', box: [134, 34, 60, 60] }, { shape: 'circle', box: [150, 62, 28, 28], cut: true }, { shape: 'circle', box: [154, 66, 20, 20] },
  ],
  reviewed: '2026-12-25',
  cast: { square: ['useCountdown'], bar: ['Countdown'], triangle: ['withCountdown'], circle: ['SingerScreen'], frame: ['LightDesk'], ring: ['left'] },

  scenario: [
    { type: 'prose', text: 'A karaoke bar gives each singer 20 seconds to reach the stage. The screen for the singer counts them, and opens the button at zero:' },
    { type: 'code', sample: 'singer-screen.tsx', marks: [4, 11] },
    { type: 'prose', text: 'Now two more places need the same countdown. The screen behind the bar shows it with the name of the next singer. And the desk for the lights has to switch them on at zero: that page is a class from 2017, and it works. How do you share these eight lines?' },
  ],

  approaches: [
    {
      name: hook, sample: 'use-countdown.tsx', marks: [17, 17], lesson: 'custom-hooks',
      solves: 'The lines move into a function, and `SingerScreen` calls it. `left` is an ordinary value with a name that the screen chooses, and it can be used anywhere in the component.',
      limits: [
        'A class cannot call it. React throws “Invalid hook call”.',
        'It gives values only. If the screens also share something that they draw, you need a component as well.',
      ],
    },
    {
      name: renderProp, sample: 'countdown.tsx', marks: [12, 19], lesson: 'render-props',
      solves: '`Countdown` counts, and calls your function to find out what to draw. It can draw something around it too, such as a ring, and decide where your part goes.',
      limits: [
        '`left` exists only inside the function. An effect of `SingerScreen` cannot use it.',
        'Two of them stand one inside the other, and soon that is hard to read.',
        'The function may not call hooks.',
      ],
    },
    {
      name: hoc, sample: 'with-countdown.tsx', marks: [23, 24], lesson: 'higher-order-components',
      solves: '`withCountdown` wraps a component and gives it `left` as a prop. It does not matter whether the component inside is a function or a class.',
      limits: [
        'The page does not say where `left` comes from.',
        'Two wrappers that give the same prop replace each other, without an error. In our test, a countdown of 60 seconds was lost.',
        'The seconds are fixed when the file loads, unless the wrapper reads them from the props.',
        'The types are the hardest of the three.',
      ],
    },
  ],

  differences: [
    { about: 'Where the value appears', values: ['In a line of your component', 'As a parameter of your function', 'As a prop, from outside'] },
    { about: 'Where you can use it', values: ['Anywhere in the component', 'Only in what the function returns', 'Anywhere in the component inside'] },
    { about: 'It can draw something', values: ['No', 'Yes', 'Yes'] },
    { about: 'In a class', values: ['No', 'Yes, but only in `render`', 'Yes, in every method'] },
    { about: 'Two countdowns on one screen', values: ['Two lines, two names', 'One inside the other', 'The same prop twice: one is lost'] },
    { about: 'What runs each second', values: ['The component that calls it', '`Countdown` and your function', 'The wrapper and the component inside'] },
  ],

  decide: [
    { id: 'what', ask: 'What do the components share?', answers: [
      { text: 'Values and functions, such as the seconds that are left', to: 'who' },
      { text: 'Something on the page too, such as a ring around the number', to: 'inside' },
      { text: 'Only the look', choose: 'An ordinary component', because: 'There is no behaviour to share. Give it props, or `children` for what is different.', approaches: [] },
    ] },
    { id: 'inside', ask: 'Does the part inside need a value from the shared component?', answers: [
      { text: 'No, it only stands there', choose: 'A component with `children`', because: 'What stands inside does not depend on the shared part, so there is nothing to hand over.', approaches: [] },
      { text: 'Yes, it changes with it', choose: `${renderProp}, with the hook inside`, because: 'The component draws its own part, and your function draws the rest with the value. The counting itself stays in a hook, so others can have it without the ring.', approaches: [renderProp, hook] },
    ] },
    { id: 'who', ask: 'Who has to use it?', answers: [
      { text: 'Function components', choose: hook, because: 'It is the shortest of the three, and everybody can see where the value comes from.', approaches: [hook] },
      { text: 'Classes as well', to: 'classes' },
    ] },
    { id: 'classes', ask: 'How many classes need it?', answers: [
      { text: 'One or two', choose: `${hook}, and a small function around each class`, because: 'The function calls the hook and gives the class a prop. You can read both without knowing a pattern.', approaches: [hook] },
      { text: 'Many, or they already use a wrapper', choose: `${hoc}, with the hook inside`, because: 'One wrapper serves all of them, and the logic is in the hook, where new components find it.', approaches: [hoc, hook] },
    ] },
  ],

  recommendation: [
    { type: 'prose', text: 'For the bar, **a custom hook**. The screens share a number, and nothing that they draw. `SingerScreen` and the screen behind the bar call `useCountdown`, and each shows the number in its own way.' },
    { type: 'prose', text: 'The desk for the lights is a class, and stays one. A small function calls the hook for it:' },
    { type: 'code', sample: 'light-desk.tsx', marks: [18, 20] },
    { type: 'prose', text: 'The class gets `left` as a prop, so it can also use it in `componentDidUpdate`, where it switches on the lights. A render prop could not do that: in a class, its value never leaves `render`.' },
    { type: 'prose', text: 'In new code, the answer is nearly always the hook. The other two are worth knowing because you will meet them, and because each still has one job that a hook cannot do.' },
  ],
  unless: [
    'If all screens had the same shrinking ring, with something different in the middle, a render prop would be right. The ring would belong to `Countdown`, and the middle to the screen.',
    'If 40 old classes needed the number, one `withCountdown` would be less work than 40 small functions.',
    'If a library gives you only a render prop or a wrapper, use what it gives. You can still call your own hooks beside it.',
  ],

  references: [
    { title: 'React: Reusing logic with custom hooks', url: 'https://react.dev/learn/reusing-logic-with-custom-hooks' },
    { title: 'React (old documentation): Render props', url: 'https://legacy.reactjs.org/docs/render-props.html' },
    { title: 'React (old documentation): Higher-order components', url: 'https://legacy.reactjs.org/docs/higher-order-components.html' },
  ],
}
