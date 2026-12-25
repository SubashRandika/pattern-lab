import { useEffect, useState } from 'react'

export function useCountdown(seconds: number) {
  const [left, setLeft] = useState(seconds)
  const over = left === 0

  useEffect(() => {
    if (over) return
    const timer = setInterval(() => setLeft((left) => left - 1), 1000)
    return () => clearInterval(timer)
  }, [over])

  return left
}

export function SingerScreen({ onSing }: { onSing: () => void }) {
  const left = useCountdown(20)
  return (
    <>
      <p>{left ? `Your song starts in ${left}` : 'Your turn!'}</p>
      <button disabled={left > 0} onClick={onSing}>Sing</button>
    </>
  )
}
