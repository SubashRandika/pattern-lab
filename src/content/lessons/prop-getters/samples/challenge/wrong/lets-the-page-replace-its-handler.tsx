import { type ButtonHTMLAttributes, type HTMLAttributes, type KeyboardEvent, useId, useState } from 'react'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement>

export function useSlideshow(count: number) {
  const [current, setCurrent] = useState(0)
  const id = useId()
  const move = (step: number) => setCurrent((index) => (index + step + count) % count)

  function getRegionProps(props: HTMLAttributes<HTMLElement> = {}) {
    return {
      role: 'region', 'aria-roledescription': 'carousel', id,
      onKeyDown: (event: KeyboardEvent) => {
        if (event.key === 'ArrowRight') move(1)
        if (event.key === 'ArrowLeft') move(-1)
      },
      ...props,
    }
  }

  function getButtonProps(step: number, label: string, props: ButtonProps = {}) {
    return { 'aria-label': label, 'aria-controls': id, onClick: () => move(step), ...props }
  }

  function getSlideProps(index: number, props: HTMLAttributes<HTMLElement> = {}) {
    return {
      role: 'group', 'aria-roledescription': 'slide', 'aria-label': `${index + 1} of ${count}`,
      ...props, hidden: index !== current,
    }
  }

  return {
    current,
    getRegionProps,
    getPrevProps: (props?: ButtonProps) => getButtonProps(-1, 'Previous photo', props),
    getNextProps: (props?: ButtonProps) => getButtonProps(1, 'Next photo', props),
    getSlideProps,
  }
}

export function HousePhotos({ photos, onView }: { photos: string[]; onView: (photo: string) => void }) {
  const { current, getRegionProps, getPrevProps, getNextProps, getSlideProps } = useSlideshow(photos.length)
  return (
    <section {...getRegionProps({ 'aria-label': 'Photos of the house', className: 'photos' })}>
      {photos.map((photo, index) => <figure key={photo} {...getSlideProps(index, { className: 'photo' })}>{photo}</figure>)}
      <button {...getPrevProps({ onClick: () => onView(photos.at(current - 1)!) })}>‹</button>
      <button {...getNextProps({ onClick: () => onView(photos[(current + 1) % photos.length]!) })}>›</button>
    </section>
  )
}
