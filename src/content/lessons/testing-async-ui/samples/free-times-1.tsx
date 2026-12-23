import { useEffect, useState } from 'react'

export function FreeTimes() {
  const [times, setTimes] = useState<string[] | null>(null)

  useEffect(() => {
    async function load() {
      const response = await fetch('/api/times')
      if (response.ok) setTimes(await response.json())
    }
    void load()
  }, [])

  if (!times) return <p>Loading times…</p>
  return <ul>{times.map((time) => <li key={time}>{time}</li>)}</ul>
}
