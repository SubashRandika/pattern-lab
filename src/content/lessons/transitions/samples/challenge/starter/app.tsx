import { createPhotoLibrary, type Photo } from './photo-library'

const places = ['Beach', 'Boat', 'Bridge', 'Castle', 'Harbour', 'Lake', 'Market', 'River']
const photos: Photo[] = places.flatMap((place, i) => [{ id: i * 2, title: `${place} at dawn` }, { id: i * 2 + 1, title: `${place} at dusk` }])

/** Drawing each photo takes 15 ms here, as a large one might. */
function PhotoTile({ photo }: { photo: Photo }) {
  const end = performance.now() + 15
  while (performance.now() < end) {
    // busy
  }
  return <li>{photo.title}</li>
}

const PhotoLibrary = createPhotoLibrary(photos, PhotoTile)

export function App() {
  return <PhotoLibrary />
}
