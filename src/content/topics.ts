import { allSections } from '@/lib/sections'
import type { Topic } from './schema'

const full = [...allSections]

export const topics: Topic[] = [
  {
    id: 'children-composition', slug: 'children-composition', title: 'Children Composition',
    summary: 'Let the page decide what goes inside a component.',
    pitch: '`Card` draws the frame. `App` fills it with `children`.',
    figure: [
      { shape: 'square', box: [84, 10, 110, 110] }, { shape: 'circle', box: [108, 34, 62, 62], cut: true },
      { shape: 'circle', box: [4, 38, 54, 54] }, { arrow: [64, 65, 82, 65] },
    ],
    aliases: ['Component Wrapping'],
    category: 'composition', classification: 'component-pattern', difficulty: 'beginner', minutes: 30,
    secondary: [], standing: 'recommended', source: { from: 'react' }, reviewed: '2026-12-12', sections: full,
    prerequisites: ['Components and props', 'useState'],
    objectives: ['Notice when props describe content that the page could write itself', 'Build a component that takes any content', 'Use composition to pass less data and run less code'],
    related: ['compound-components', 'render-props'],
  },
  {
    id: 'controlled-uncontrolled', slug: 'controlled-uncontrolled', title: 'Controlled and Uncontrolled Components',
    summary: 'Decide who looks after a value: the component, or the page that uses it.',
    pitch: 'With a `value`, the page decides what `Rating` shows. Without one, `Rating` keeps its `own`.',
    figure: [
      { shape: 'square', box: [6, 38, 80, 80] }, { shape: 'circle', box: [22, 54, 48, 48], cut: true }, { shape: 'ring', box: [28, 60, 36, 36] },
      { shape: 'square', box: [114, 38, 80, 80] }, { shape: 'circle', box: [130, 54, 48, 48], cut: true }, { shape: 'circle', box: [138, 2, 32, 32] }, { arrow: [154, 38, 154, 66] },
    ],
    aliases: ['Controlled Components', 'Uncontrolled Components', 'Controlled State', 'Uncontrolled State', 'State Initializer'],
    category: 'composition', classification: 'component-pattern', difficulty: 'beginner', minutes: 35,
    secondary: ['state-technique'], standing: 'recommended', source: { from: 'react' }, reviewed: '2026-12-12', sections: full,
    prerequisites: ['Components and props', 'useState', 'Event handlers'],
    objectives: ['Tell who decides what a component shows', 'Choose the right way for a field or a component', 'Build one component that works in both ways'],
    related: ['children-composition', 'compound-components', 'state-reducer'],
  },
  {
    id: 'compound-components', slug: 'compound-components', title: 'Compound Components',
    summary: 'Let related components share state without passing it through props.',
    pitch: '`Tabs` holds one value. Every `Tab` and `Panel` reads it from `context`.',
    figure: [
      { shape: 'square', box: [10, 4, 180, 122] }, { shape: 'circle', box: [40, 16, 44, 44] }, { shape: 'circle', box: [116, 16, 44, 44] },
      { shape: 'triangle', box: [30, 72, 64, 42] }, { shape: 'triangle', box: [106, 72, 64, 42] },
    ],
    aliases: ['Flexible Compound Components', 'Compound Component Architecture'],
    category: 'composition', classification: 'component-pattern', difficulty: 'intermediate', minutes: 45,
    secondary: [], standing: 'recommended', source: { from: 'react' }, reviewed: '2026-12-12', sections: full,
    prerequisites: ['Passing children', 'useState', 'Basic context'],
    objectives: ['Spot a component that has outgrown its props', 'Share state between related components with context', 'Type the context and fail helpfully when it is misused'],
    related: ['render-props', 'state-reducer'],
  },
  {
    id: 'render-props', slug: 'render-props', title: 'Render Props',
    summary: 'Share behaviour while the caller decides what to render.',
    pitch: '`Search` finds the results. `showResults` decides how they look.',
    figure: [
      { shape: 'square', box: [10, 14, 116, 102] }, { shape: 'circle', box: [38, 35, 60, 60], cut: true },
      { arrow: [138, 65, 74, 65] }, { shape: 'circle', box: [143, 38, 54, 54] },
    ],
    aliases: ['Function as Children'],
    category: 'communication', classification: 'component-pattern', difficulty: 'intermediate', minutes: 40,
    secondary: ['logic-reuse'], standing: 'situational', source: { from: 'react' }, reviewed: '2026-12-12', sections: full,
    prerequisites: ['Passing functions as props'],
    objectives: ['Separate behaviour from rendering', 'Recognise function as children as the same idea', 'Choose between a render prop and a custom hook'],
    related: ['compound-components', 'state-reducer'],
  },
  {
    id: 'state-reducer', slug: 'state-reducer', title: 'State Reducer',
    summary: 'Let callers change how a hook updates its state.',
    pitch: '`useToggle` proposes a change. `limitReducer` has the last word.',
    figure: [
      { shape: 'square', box: [6, 14, 96, 102] }, { shape: 'circle', box: [71, 34, 62, 62], cut: true }, { shape: 'circle', box: [77, 40, 50, 50] },
      { arrow: [136, 65, 157, 65] }, { shape: 'ring', box: [161, 47, 36, 36] },
    ],
    aliases: ['State Reducer Pattern'],
    category: 'state', classification: 'component-pattern', difficulty: 'advanced', minutes: 50,
    secondary: ['state-technique'], standing: 'situational', source: { from: 'react' }, reviewed: '2026-12-12', sections: full,
    prerequisites: ['useReducer', 'Custom hooks'],
    objectives: ['Explain inversion of control', 'Let callers change state transitions without copying the hook', 'Design a typed set of actions'],
    related: ['render-props', 'compound-components'],
  },
  {
    id: 'rules-of-react', slug: 'rules-of-react', title: 'Rules of React',
    summary: 'What React expects of every component, and what goes wrong when one does not keep to it.',
    pitch: 'React may run `OrderList` at any moment, and more than once. The same `orders` must always give the same list.',
    figure: [
      { shape: 'circle', box: [6, 36, 58, 58] }, { arrow: [72, 65, 100, 65] },
      { shape: 'square', box: [108, 10, 70, 70] }, { shape: 'square', box: [118, 40, 78, 78], cut: true }, { shape: 'square', box: [124, 46, 70, 70] },
    ],
    aliases: ['Rules of Hooks', 'Render Purity', 'Pure Components', 'Strict Mode', 'StrictMode'],
    category: 'apis', classification: 'engineering-practice', difficulty: 'beginner', minutes: 25,
    secondary: [], standing: 'recommended', source: { from: 'react' }, reviewed: '2026-12-12', sections: ['discover', 'concept', 'implementation', 'playground', 'mistakes', 'assessment'],
    prerequisites: ['Components and props', 'useState', 'Event handlers'],
    objectives: ['Tell whether a component is pure', 'Put each change in the right place', 'Call hooks so that React can keep track of them'],
    related: ['state-reducer', 'render-props'],
  },
]
