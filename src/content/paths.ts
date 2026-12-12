import type { LearningPath } from './schema'

export const paths: LearningPath[] = [
  {
    id: 'react-foundations', slug: 'react-foundations', title: 'React Foundations',
    summary: 'How a component remembers, renders, chooses and responds. Everything else in React uses this.',
    prerequisites: ['JavaScript functions, arrays and objects', 'Components and props'],
    objectives: ['Give a component state, and change it without surprises', 'Say what React runs, and what changes on the screen', 'Show the right thing for every case', 'Respond to people, with the mouse and the keyboard'],
    lessons: ['state-basics', 'how-react-renders', 'conditional-rendering', 'events', 'rules-of-react'],
  },
  {
    id: 'react-design-patterns-foundations', slug: 'react-design-patterns-foundations', title: 'React Design Patterns Foundations',
    summary: 'The patterns that everything else builds on, from passing content to sharing behaviour.',
    prerequisites: ['Components and props', 'useState', 'useEffect'],
    objectives: ['Build components that other pages can use without changing them', 'Decide who looks after a value', 'Share behaviour with a hook, and know when a component does it better'],
    lessons: ['children-composition', 'controlled-uncontrolled', 'custom-hooks', 'compound-components', 'render-props'],
  },
  {
    id: 'advanced-react-patterns', slug: 'advanced-react-patterns', title: 'Advanced React Patterns',
    summary: 'Three ways to make components flexible, from sharing state to handing over control.',
    prerequisites: ['Components and props', 'useState', 'Writing a custom hook'],
    objectives: ['Choose the right kind of flexibility for a component', 'Build each pattern in TypeScript'],
    lessons: ['compound-components', 'render-props', 'state-reducer'],
  },
]
