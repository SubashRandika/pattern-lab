'use client'

import { useZooTime } from './zoo-time'

export function NextFeeding({ times }: { times: string[] }) {
  const now = useZooTime()
  const today = times.find((time) => time > now)

  return (
    <p>Next feeding: {now ? (today ?? `tomorrow, ${times[0]}`) : '…'}</p>
  )
}
