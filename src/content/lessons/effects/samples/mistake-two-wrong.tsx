import { useEffect } from 'react'
import type { Connect } from './types'

type StadiumProps = { match: string; sound: string; connect: Connect; play: (sound: string) => () => void }

export function Stadium({ match, sound, connect, play }: StadiumProps) {
  useEffect(() => {
    const leave = connect(match, () => {})
    const silence = play(sound)
    return () => { leave(); silence() }
  }, [match, sound, connect, play])
  return <p>{match}</p>
}
