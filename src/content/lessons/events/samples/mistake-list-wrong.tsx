import type { MouseEvent } from 'react'

export function Photos({ photos, open }: { photos: string[]; open: (photo: string) => void }) {
  const clicked = (event: MouseEvent) => {
    const item = (event.target as HTMLElement).closest('li')
    if (item?.dataset.photo) open(item.dataset.photo)
  }
  return <ul onClick={clicked}>{photos.map((photo) => <li key={photo} data-photo={photo}>{photo}</li>)}</ul>
}
