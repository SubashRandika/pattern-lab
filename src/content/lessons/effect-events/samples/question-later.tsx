import { useEffect, useEffectEvent } from 'react'

export function SongPage({ song }: { song: string }) {
  const onOpened = useEffectEvent((opened: string) => {
    console.log(opened, song)
  })

  useEffect(() => {
    setTimeout(() => onOpened(song), 1000)
  }, [song])

  return <h2>{song}</h2>
}
