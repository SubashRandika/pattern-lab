import { useEffect, useState } from 'react'

export function Picker({ onChoose }: { onChoose: (day: string) => void }) {
  const [day, setDay] = useState('Monday')
  useEffect(() => onChoose(day), [day, onChoose])
  return ['Monday', 'Friday'].map((d) => <button key={d} aria-pressed={d === day} onClick={() => setDay(d)}>{d}</button>)
}
