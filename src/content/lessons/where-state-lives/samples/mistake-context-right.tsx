import { useState } from 'react'

const Add = ({ onAdd }: { onAdd: () => void }) => <button onClick={onAdd}>5 minutes more</button>
const Left = ({ minutes }: { minutes: number }) => <p>{minutes} minutes</p>

export function Timer() {
  const [minutes, setMinutes] = useState(10)
  return <><Add onAdd={() => setMinutes(minutes + 5)} /><Left minutes={minutes} /></>
}
