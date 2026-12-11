import type { Lesson, Topic } from './schema'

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
export const stageLabels: Record<Lesson['implementation'][number]['stage'], string> = {
  basic: 'First attempt', improved: 'Improved', typescript: 'TypeScript', recommended: 'Recommended', 'real-world': 'Real world',
}
export const mistakeLabels: Record<Lesson['mistakes'][number]['kind'], string> = {
  implementation: 'Implementation', assumption: 'Wrong assumption', overengineering: 'Overengineering',
  performance: 'Performance', accessibility: 'Accessibility', maintainability: 'Maintainability',
}
