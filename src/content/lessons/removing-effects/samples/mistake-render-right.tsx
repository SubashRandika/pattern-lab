import { useState } from 'react'

type StretchesProps = { names: string[]; onDone: () => void }

export function Stretches({ names, onDone }: StretchesProps) {
  const [index, setIndex] = useState(0)

  function next() {
    setIndex(index + 1)
    if (index + 1 === names.length) onDone()
  }

  if (index === names.length) return <p>All stretched</p>
  return <button onClick={next}>Next: {names[index]}</button>
}
