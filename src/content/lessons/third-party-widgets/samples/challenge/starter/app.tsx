import { useState } from 'react'
import { SongBox, type Player } from './song-box'

const songs = ['blackbird', 'robin', 'wren']

/** A small stand-in for a player library: ten notes, and then the end. */
function makePlayer(box: HTMLElement): Player {
  let song = '', speed = 1, note = 0
  let ended = () => {}
  let timer: ReturnType<typeof setTimeout>
  const line = document.createElement('p')
  const draw = () => {
    line.textContent = `▶ ${song}, note ${note} of 10, speed ${speed}`
  }
  const next = () => {
    if (note === 10) return ended()
    note++
    draw()
    timer = setTimeout(next, 500 / speed)
  }
  box.replaceChildren(line)
  return {
    load(name) {
      clearTimeout(timer)
      song = name
      note = 0
      next()
    },
    setSpeed(value) {
      speed = value
      draw()
    },
    onEnd(listener) {
      ended = listener
    },
    destroy() {
      clearTimeout(timer)
      box.replaceChildren()
    },
  }
}

export function App() {
  const [index, setIndex] = useState(0)
  const [speed, setSpeed] = useState(1)
  const next = () => setIndex((index + 1) % songs.length)
  return (
    <>
      <h1>Songs of the morning</h1>
      <SongBox song={songs[index]!} speed={speed} onEnd={next}
        makePlayer={makePlayer} />
      <button onClick={next}>Next song</button>
      <button onClick={() => setSpeed(speed === 1 ? 2 : 1)}>
        Speed: {speed}
      </button>
    </>
  )
}
