import { useEffect, useState } from 'react'
import { LongRead, type Section } from './long-read'

const sections: Section[] = [
  { id: 'dance', heading: 'The waggle dance', text: 'A forager tells the hive where the flowers are by dancing.' },
  { id: 'maps', heading: 'Maps in a small brain', text: 'Bees that are carried somewhere new still find the way home.' },
  { id: 'counting', heading: 'Counting to four', text: 'Bees learned to choose the card with the right number of shapes.' },
  { id: 'future', heading: 'What comes next', text: 'Can a hive choose between two places to live?' },
]

/** The sections arrive from the magazine’s server after the page. */
export function App() {
  const [loaded, setLoaded] = useState<Section[]>([])

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(sections), 600)
    return () => clearTimeout(timer)
  }, [])

  return <LongRead title="What the bees know" url="https://magazine.example/what-the-bees-know" sections={loaded} />
}
