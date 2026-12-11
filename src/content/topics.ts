import type { Topic } from './schema'

export const topics: Topic[] = [
  {
    id: 'compound-components', slug: 'compound-components', title: 'Compound Components',
    summary: 'Let related components share state without passing it through props.',
    aliases: ['Flexible Compound Components', 'Compound Component Architecture'],
    category: 'composition', classification: 'component-pattern', difficulty: 'intermediate', minutes: 45,
    prerequisites: ['Passing children', 'useState', 'Basic context'],
    objectives: ['Spot a component that has outgrown its props', 'Share state between related components with context', 'Type the context and fail helpfully when it is misused'],
    related: ['render-props', 'state-reducer'],
  },
  {
    id: 'render-props', slug: 'render-props', title: 'Render Props',
    summary: 'Share behaviour while the caller decides what to render.',
    aliases: ['Function as Children'],
    category: 'communication', classification: 'component-pattern', difficulty: 'intermediate', minutes: 40,
    prerequisites: ['Passing functions as props'],
    objectives: ['Separate behaviour from rendering', 'Recognise function as children as the same idea', 'Choose between a render prop and a custom hook'],
    related: ['compound-components', 'state-reducer'],
  },
  {
    id: 'state-reducer', slug: 'state-reducer', title: 'State Reducer',
    summary: 'Let callers change how a hook updates its state.',
    aliases: ['State Reducer Pattern'],
    category: 'state', classification: 'component-pattern', difficulty: 'advanced', minutes: 50,
    prerequisites: ['useReducer', 'Custom hooks'],
    objectives: ['Explain inversion of control', 'Let callers change state transitions without copying the hook', 'Design a typed set of actions'],
    related: ['render-props', 'compound-components'],
  },
]
