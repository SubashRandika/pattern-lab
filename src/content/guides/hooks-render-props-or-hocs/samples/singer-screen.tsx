import { useEffect, useState } from 'react'

export function SingerScreen({ onSing }: { onSing: () => void }) {
  const [left, setLeft] = useState(20)
  const over = left === 0

  useEffect(() => {
    if (over) return
    const timer = setInterval(() => setLeft((left) => left - 1), 1000)
    return () => clearInterval(timer)
  }, [over])

  return (
    <>
      <p>{over ? 'Your turn!' : `Your song starts in ${left}`}</p>
      <button disabled={!over} onClick={onSing}>Sing</button>
    </>
  )
}
