import { useEffect, useState } from 'react'

export function useSaved() {
  const [times, setTimes] = useState(0)

  useEffect(() => {
    if (times === 0) return
    const timer = setTimeout(() => setTimes(0), 2000)
    return () => clearTimeout(timer)
  }, [times])

  return { saved: times > 0, save: () => setTimes(times + 1) }
}

export function SaveButton() {
  const { saved, save } = useSaved()
  return <button onClick={save}>{saved ? 'Saved' : 'Save'}</button>
}
