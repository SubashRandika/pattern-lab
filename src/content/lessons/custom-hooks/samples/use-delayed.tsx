import { useEffect, useState } from 'react'

export function useDelayed<T>(value: T, ms: number) {
  const [delayed, setDelayed] = useState(value)
  useEffect(() => {
    const timer = setTimeout(() => setDelayed(value), ms)
    return () => clearTimeout(timer)
  }, [value, ms])
  return delayed
}

export function Search({ find }: { find: (text: string) => void }) {
  const [text, setText] = useState('')
  const delayed = useDelayed(text, 300)
  useEffect(() => { if (delayed !== '') find(delayed) }, [delayed, find])
  return <label>Search <input value={text} onChange={(event) => setText(event.target.value)} /></label>
}
