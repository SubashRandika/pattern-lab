import { useEffect, useState } from 'react'

export function Points({ step }: { step: number }) {
  const [points, setPoints] = useState(0)
  useEffect(() => {
    const timer = setInterval(() => setPoints((p) => p + step), 1000)
    return () => clearInterval(timer)
  }, [step])
  return <p>{points} points</p>
}
