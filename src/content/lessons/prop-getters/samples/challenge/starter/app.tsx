import { HousePhotos } from './slideshow'

export function App() {
  return <HousePhotos photos={['Kitchen', 'Garden', 'Bathroom', 'Hall']} onView={(photo) => console.log(`Looked at: ${photo}`)} />
}
