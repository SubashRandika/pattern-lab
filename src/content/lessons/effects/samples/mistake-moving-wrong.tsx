import { useEffect, useState } from 'react'

export function News({ news }: { news: string[] }) {
  const [position, setPosition] = useState(0)
  useEffect(() => {
    const timer = setInterval(() => setPosition((p) => (p + 1) % news.length), 3000)
    return () => clearInterval(timer)
  }, [news.length])
  return <p>{news[position]}</p>
}
