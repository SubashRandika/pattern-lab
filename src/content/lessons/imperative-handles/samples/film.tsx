import { useImperativeHandle, useRef } from 'react'
import type { ComponentRef, Ref } from 'react'

type FilmHandle = Pick<HTMLVideoElement, 'play' | 'pause'>
type FilmProps = { ref?: Ref<FilmHandle>; src: string }

export function Film({ ref, src }: FilmProps) {
  const video = useRef<HTMLVideoElement>(null)

  useImperativeHandle(ref, () => ({
    play: () => video.current?.play() ?? Promise.resolve(),
    pause: () => video.current?.pause(),
  }), [])

  return <video ref={video} src={src} aria-label="How to open a locker" />
}

export function HelpPage() {
  const film = useRef<ComponentRef<typeof Film>>(null)

  return (
    <main>
      <Film ref={film} src="/open-a-locker.mp4" />
      <button onClick={() => film.current?.play()}>Play</button>
      <button onClick={() => film.current?.pause()}>Pause</button>
    </main>
  )
}
