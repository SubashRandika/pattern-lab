import type { Lesson, Question, Topic } from './schema'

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
export const challengeLabels: Record<Lesson['challenge']['kind'], string> = { build: 'Build', fix: 'Fix', refactor: 'Refactor' }
export const questionLabels: Record<Question['kind'], string> = {
  single: 'Choose one answer', identify: 'Identify the pattern', scenario: 'Choose the best approach', predict: 'Predict what happens', boolean: 'True or false', 'spot-bug': 'Find the line that causes it',
}
