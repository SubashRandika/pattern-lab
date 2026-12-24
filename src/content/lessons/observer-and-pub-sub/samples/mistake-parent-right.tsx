import { useState } from 'react'

type Props = { onChoose: (speed: number) => void }

function SpeedButton({ onChoose }: Props) {
  return <button onClick={() => onChoose(80)}>Fast</button>
}

export function Train({ name }: { name: string }) {
  const [speed, setSpeed] = useState(0)

  return <p>{name}: {speed} <SpeedButton onChoose={setSpeed} /></p>
}
