import type { Topic } from './schema'

export const categoryLabels: Record<Topic['category'], string> = {
  composition: 'Composition', communication: 'Communication', state: 'State and logic', architecture: 'Architecture',
  advanced: 'Advanced React', performance: 'Performance', scale: 'Scalable frontend',
}
export const difficultyLabels: Record<Topic['difficulty'], string> = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced', expert: 'Expert' }
