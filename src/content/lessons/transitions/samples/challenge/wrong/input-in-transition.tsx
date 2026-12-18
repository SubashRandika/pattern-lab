import { memo, useState, useTransition, type ComponentType } from 'react'

export type Photo = { id: number; title: string }

export function createPhotoLibrary(photos: Photo[], PhotoTile: ComponentType<{ photo: Photo }>) {
  const Grid = memo(function Grid({ filter }: { filter: string }) {
    const shown = photos.filter((p) => p.title.toLowerCase().includes(filter.toLowerCase()))
    return <ul aria-label="Photos">{shown.map((p) => <PhotoTile key={p.id} photo={p} />)}</ul>
  })

  return function PhotoLibrary() {
    const [text, setText] = useState('')
    const [filter, setFilter] = useState('')
    const [isPending, startTransition] = useTransition()

    function change(value: string) {
      startTransition(() => {
        setText(value)
        setFilter(value)
      })
    }

    return (
      <>
        <label>Filter <input value={text} onChange={(e) => change(e.target.value)} /></label>
        <p role="status">{isPending ? 'Updating the photos…' : ''}</p>
        <div aria-busy={isPending}>
          <Grid filter={filter} />
        </div>
      </>
    )
  }
}
