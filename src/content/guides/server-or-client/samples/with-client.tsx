'use client'

import { useZooTime } from './zoo-time'

export function FeedingTimes({ times }: { times: string[] }) {
  const now = useZooTime()
  const next = now && times.find((time) => time > now)

  return (
    <section>
      <h2>Feeding times</h2>
      <ul>
        {times.map((time) => (
          <li key={time}>
            {time === next ? <strong>{time}, next</strong> : time}
          </li>
        ))}
      </ul>
    </section>
  )
}
