import type { LearningPath } from './schema'

export const paths: LearningPath[] = [
  {
    id: 'advanced-react-patterns', slug: 'advanced-react-patterns', title: 'Advanced React Patterns',
    summary: 'Three ways to make components flexible, from sharing state to handing over control.',
    prerequisites: ['Components and props', 'useState', 'Writing a custom hook'],
    objectives: ['Choose the right kind of flexibility for a component', 'Build each pattern in TypeScript'],
    lessons: ['compound-components', 'render-props', 'state-reducer'],
  },
]
