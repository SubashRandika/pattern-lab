/** The nine sections every lesson has, in order. */
export const sections = [
  { id: 'discover', title: 'Discover the problem', about: 'Meet a component that has become hard to change, and see why.' },
  { id: 'concept', title: 'Understand the concept', about: 'Learn how the pattern solves it, when to use it and when not to.' },
  { id: 'visualize', title: 'Visualize the pattern', about: 'Step through an animation of what React does.' },
  { id: 'implementation', title: 'Explore the implementation', about: 'Build it up from a first attempt to production TypeScript.' },
  { id: 'playground', title: 'Code Playground', about: 'Change the code and watch the result.' },
  { id: 'applications', title: 'Real-world applications', about: 'See where the pattern earns its place in real products.' },
  { id: 'mistakes', title: 'Common mistakes', about: 'Recognise what goes wrong and how to fix it.' },
  { id: 'assessment', title: 'Knowledge assessment', about: 'Check that you understood it.' },
  { id: 'challenge', title: 'Mastery challenge', about: 'Build it yourself and have its behaviour checked.' },
] as const

export type Section = (typeof sections)[number]
export type SectionId = Section['id']

export const findSection = (id: string | null | undefined): Section | undefined => sections.find((s) => s.id === id)
