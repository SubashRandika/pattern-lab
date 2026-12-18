import { type KeyboardEvent, useId, useState } from 'react'

export function useSlideshow(count: number) {
  const [current, setCurrent] = useState(0)
  const id = useId()
  const move = (step: number) => setCurrent((index) => (index + step + count) % count)

  return {
    current,
    regionProps: {
      role: 'region', 'aria-roledescription': 'carousel', id,
      onKeyDown: (event: KeyboardEvent) => {
        if (event.key === 'ArrowRight') move(1)
        if (event.key === 'ArrowLeft') move(-1)
      },
    },
    prevProps: { 'aria-label': 'Previous photo', 'aria-controls': id, onClick: () => move(-1) },
    nextProps: { 'aria-label': 'Next photo', 'aria-controls': id, onClick: () => move(1) },
    slideProps: (index: number) => ({ role: 'group', 'aria-roledescription': 'slide', 'aria-label': `${index + 1} of ${count}`, hidden: index !== current }),
  }
}

// The agency counts which photos people look at. With its own onClick, the buttons stop moving.
export function HousePhotos({ photos, onView }: { photos: string[]; onView: (photo: string) => void }) {
  const { current, regionProps, prevProps, nextProps, slideProps } = useSlideshow(photos.length)
  return (
    <section {...regionProps} aria-label="Photos of the house" className="photos">
      {photos.map((photo, index) => <figure key={photo} {...slideProps(index)} className="photo">{photo}</figure>)}
      <button {...prevProps} onClick={() => onView(photos.at(current - 1)!)}>‹</button>
      <button {...nextProps} onClick={() => onView(photos[(current + 1) % photos.length]!)}>›</button>
    </section>
  )
}
