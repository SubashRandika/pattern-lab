import { useState } from 'react'

type StretchesProps = { names: string[]; onDone: () => void }

export function Stretches({ names, onDone }: StretchesProps) {
  const [index, setIndex] = useState(0)

  if (index === names.length) {
    onDone()
    return <p>All stretched</p>
  }
  return <button onClick={() => setIndex(index + 1)}>Next: {names[index]}</button>
}
