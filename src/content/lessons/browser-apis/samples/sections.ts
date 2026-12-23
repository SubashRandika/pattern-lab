export type Section = { id: string; heading: string; text: string }

export const article = { title: 'What the bees know', url: 'https://magazine.example/what-the-bees-know' }

export const sections: Section[] = [
  { id: 'dance', heading: 'The waggle dance', text: 'A forager tells the hive where the flowers are by dancing: the angle gives the direction, the length the distance.' },
  { id: 'maps', heading: 'Maps in a small brain', text: 'Bees that are carried somewhere new still find the way home. They remember landmarks, and the position of the sun.' },
  { id: 'counting', heading: 'Counting to four', text: 'In tests with yellow cards, bees learned to choose the card with the right number of shapes, up to four.' },
  { id: 'future', heading: 'What comes next', text: 'Researchers now ask whether a hive can choose between two places to live, and how it decides.' },
]

/** Stands in for the magazine's server: the sections arrive after the page. */
export function loadSections(wait = 600): Promise<Section[]> {
  return new Promise((resolve) => setTimeout(() => resolve(sections), wait))
}
