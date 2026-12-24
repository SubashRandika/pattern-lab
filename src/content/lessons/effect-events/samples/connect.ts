type Play = () => void

/** Stands in for a connection that brings a note every second. */
export function connect(room: string, onNote: (play: Play) => void) {
  const play = () => console.log(`A note from ${room}`)
  const timer = setInterval(() => onNote(play), 1000)
  return () => clearInterval(timer)
}
