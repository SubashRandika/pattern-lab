import { useState } from 'react'
import { Metronome } from './metronome'

export function PracticeRoom() {
  const [bpm, setBpm] = useState(120)
  const [volume, setVolume] = useState(5)
  return (
    <section>
      <label>
        Tempo: {bpm}<br />
        <input type="range" min={40} max={200} value={bpm}
          onChange={(event) => setBpm(Number(event.target.value))} />
      </label>
      <br />
      <label>
        Volume: {volume}<br />
        <input type="range" min={0} max={100} value={volume}
          onChange={(event) => setVolume(Number(event.target.value))} />
      </label>
      <Metronome bpm={bpm} volume={volume} />
    </section>
  )
}
