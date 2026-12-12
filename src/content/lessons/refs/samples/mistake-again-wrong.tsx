import { useRef, useState } from 'react'

export function Player({ load }: { load: () => string }) {
  const song = useRef(load())
  const [loud, setLoud] = useState(false)
  const play = () => console.log(`Playing ${song.current}`)
  return <><button onClick={play}>Play</button><button onClick={() => setLoud(!loud)}>{loud ? 'Quieter' : 'Louder'}</button></>
}
