import { useEffect, useState } from 'react'

export function useStored<T>(key: string, start: T) {
  const [value, setValue] = useState<T>(() => {
    const saved = localStorage.getItem(key)
    return saved === null ? start : (JSON.parse(saved) as T)
  })
  useEffect(() => localStorage.setItem(key, JSON.stringify(value)), [key, value])
  return [value, setValue] as const
}

export function Notes() {
  const [note, setNote] = useStored('note', '')
  return <label>Note <input value={note} onChange={(event) => setNote(event.target.value)} /></label>
}
