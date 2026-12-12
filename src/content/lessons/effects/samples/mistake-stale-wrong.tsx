import { useEffect, useState } from 'react'

export function Points({ step }: { step: number }) {
  const [points, setPoints] = useState(0)
  useEffect(() => {
    const timer = setInterval(() => setPoints(points + step), 1000)
    return () => clearInterval(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return <p>{points} points</p>
}
