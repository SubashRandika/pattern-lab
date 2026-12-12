import { allSections } from '@/lib/sections'
import type { Topic } from './schema'

const full = [...allSections]

export const topics: Topic[] = [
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
]
