import { useState, type ComponentType } from 'react'

export type Photo = { id: number; title: string }

export function createPhotoLibrary(photos: Photo[], PhotoTile: ComponentType<{ photo: Photo }>) {
  function Grid({ filter }: { filter: string }) {
    const shown = photos.filter((p) => p.title.toLowerCase().includes(filter.toLowerCase()))
    return <ul aria-label="Photos">{shown.map((p) => <PhotoTile key={p.id} photo={p} />)}</ul>
  }

  return function PhotoLibrary() {
    const [filter, setFilter] = useState('')
    return (
      <>
        <label>Filter <input value={filter} onChange={(e) => setFilter(e.target.value)} /></label>
        <div>
          <Grid filter={filter} />
        </div>
      </>
    )
  }
}
