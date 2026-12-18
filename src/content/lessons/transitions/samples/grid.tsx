import { memo } from 'react'
import { drawSlowly, matches, type Photo } from './photos'

function PhotoTile({ photo }: { photo: Photo }) {
  drawSlowly()
  return <li>{photo.title}</li>
}

export const Grid = memo(function Grid({ photos, filter }: { photos: Photo[]; filter: string }) {
  const shown = photos.filter((p) => matches(p, filter))
  if (shown.length === 0) return <p>No photos match “{filter}”.</p>
  return <ul aria-label="Photos">{shown.map((p) => <PhotoTile key={p.id} photo={p} />)}</ul>
})
