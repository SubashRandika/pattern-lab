import { useEffect } from 'react'
import type { Connect } from './types'

type StadiumProps = { match: string; sound: string; connect: Connect; play: (sound: string) => () => void }

export function Stadium({ match, sound, connect, play }: StadiumProps) {
  useEffect(() => connect(match, () => {}), [match, connect])
  useEffect(() => play(sound), [sound, play])
  return <p>{match}</p>
}
