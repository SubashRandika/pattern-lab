import { useEffect, useState } from 'react'

export function SaveButton() {
  const [times, setTimes] = useState(0)

  useEffect(() => {
    if (times === 0) return
    const timer = setTimeout(() => setTimes(0), 2000)
    return () => clearTimeout(timer)
  }, [times])

  return <button onClick={() => setTimes(times + 1)}>{times > 0 ? 'Saved' : 'Save'}</button>
}
