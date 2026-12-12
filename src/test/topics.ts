import { topics } from '@/content/topics'

/** Three known topics, so that publishing another lesson does not break tests about lists of them. */
export const threeTopics = ['compound-components', 'render-props', 'state-reducer'].map((id) => topics.find((t) => t.id === id)!)
export const threePath = { id: 'path', slug: 'path', title: 'Path', summary: 'A path.', prerequisites: [], objectives: ['Learn'], lessons: threeTopics.map((t) => t.id) }
