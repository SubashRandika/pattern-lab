import type { Topic } from './schema'

export const categoryLabels: Record<Topic['category'], string> = {
  composition: 'Composition', communication: 'Communication', state: 'State and logic', architecture: 'Architecture',
  advanced: 'Advanced React', performance: 'Performance', scale: 'Scalable frontend',
}
/** Easiest first. */
export const difficultyLabels: Record<Topic['difficulty'], string> = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced', expert: 'Expert' }
export const classificationLabels: Record<Topic['classification'], string> = {
  'design-pattern': 'Design pattern', 'component-pattern': 'Component pattern', 'react-api': 'React API',
  'state-technique': 'State technique', 'performance-practice': 'Performance practice', architecture: 'Architecture approach',
}
