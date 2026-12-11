/** The nine sections every lesson has, in order. */
export const sections = [
  { id: 'discover', title: 'Discover the problem' },
  { id: 'concept', title: 'Understand the concept' },
  { id: 'visualize', title: 'Visualize the pattern' },
  { id: 'implementation', title: 'Explore the implementation' },
  { id: 'playground', title: 'Code Playground' },
  { id: 'applications', title: 'Real-world applications' },
  { id: 'mistakes', title: 'Common mistakes' },
  { id: 'assessment', title: 'Knowledge assessment' },
  { id: 'challenge', title: 'Mastery challenge' },
] as const

export type SectionId = (typeof sections)[number]['id']
