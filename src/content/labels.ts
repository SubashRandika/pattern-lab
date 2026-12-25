import type { Challenge, Lesson, Question, Topic } from './schema'

export const categoryLabels: Record<Topic['category'], string> = {
  composition: 'Composition', communication: 'Communication and logic reuse', state: 'State', apis: 'Hooks and React APIs', async: 'Async UI and resilience',
  server: 'Server and client rendering', performance: 'Rendering and performance', forms: 'Forms and interaction', architecture: 'Architecture and integration',
  'design-systems': 'Component libraries and design systems', testing: 'Testing', legacy: 'Legacy React',
}
/** Easiest first. */
export const difficultyLabels: Record<Topic['difficulty'], string> = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced', expert: 'Expert' }
export const classificationLabels: Record<Topic['classification'], string> = {
  'design-pattern': 'Design pattern', 'component-pattern': 'Component pattern', 'logic-reuse': 'Logic reuse pattern', 'state-technique': 'State technique', 'react-api': 'React API',
  'rendering-technique': 'Rendering technique', 'performance-practice': 'Performance practice', architecture: 'Architecture approach', 'engineering-practice': 'Engineering practice',
}
export const standingLabels: Record<Topic['standing'], string> = {
  recommended: 'Recommended for new code', situational: 'Right in some cases, which the lesson names', legacy: 'Legacy: for reading existing code, not for writing new code',
}
export const sourceLabels: Record<Topic['source']['from'], string> = { react: 'React', 'react-dom': 'React DOM', next: 'Next.js', browser: 'the browser', library: 'a library' }
export const stageLabels: Record<Lesson['implementation'][number]['stage'], string> = {
  basic: 'First attempt', improved: 'Improved', typescript: 'TypeScript', recommended: 'Recommended', 'real-world': 'Real world',
}
export const mistakeLabels: Record<Lesson['mistakes'][number]['kind'], string> = {
  implementation: 'Implementation', assumption: 'Wrong assumption', overengineering: 'Overengineering',
  performance: 'Performance', accessibility: 'Accessibility', maintainability: 'Maintainability',
}
export const challengeLabels: Record<Challenge['kind'], string> = { build: 'Build', fix: 'Fix', refactor: 'Refactor' }
export const questionLabels: Record<Question['kind'], string> = {
  single: 'Choose one answer', identify: 'Identify the pattern', scenario: 'Choose the best approach', predict: 'Predict what happens', boolean: 'True or false', 'spot-bug': 'Find the line that causes it',
}
