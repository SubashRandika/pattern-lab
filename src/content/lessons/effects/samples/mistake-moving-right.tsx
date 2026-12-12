import { useEffect, useState } from 'react'

export function News({ news }: { news: string[] }) {
  const [position, setPosition] = useState(0)
  const [moving, setMoving] = useState(true)
  useEffect(() => {
    if (!moving) return
    const timer = setInterval(() => setPosition((p) => (p + 1) % news.length), 3000)
    return () => clearInterval(timer)
  }, [moving, news.length])
  return <><p>{news[position]}</p><button onClick={() => setMoving(!moving)}>{moving ? 'Pause' : 'Go on'}</button></>
}
