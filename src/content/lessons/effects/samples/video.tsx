import { useEffect, useRef, useState } from 'react'

export function Video({ file }: { file: string }) {
  const [playing, setPlaying] = useState(false)
  const video = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    if (playing) void video.current?.play()
    else video.current?.pause()
  }, [playing])

  return (
    <>
      <video ref={video} src={file} />
      <button onClick={() => setPlaying(!playing)}>{playing ? 'Pause' : 'Play'}</button>
    </>
  )
}
