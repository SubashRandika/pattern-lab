import { useEffect, useState } from 'react'
import { useTimer } from './timer'
import { useWeek } from './week'

export function Total() {
  const week = useWeek()
  const running = useTimer()
  const [total, setTotal] = useState(0)
  useEffect(() => {
    setTotal((week ?? []).reduce((sum, entry) => sum + entry.minutes, 0) + (running?.minutes ?? 0))
  }, [week, running])
  return <p>This week: {total} min</p>
}
