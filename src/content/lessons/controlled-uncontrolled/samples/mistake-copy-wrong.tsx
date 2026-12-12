import { useState } from 'react'

function Volume({ value }: { value: number }) {
  const [volume] = useState(value)
  return <p>Volume: {volume}</p>
}

export function Player() {
  const [volume, setVolume] = useState(5)
  return <><Volume value={volume} /><button onClick={() => setVolume(0)}>Mute</button></>
}
