'use client'

import { useSyncExternalStore } from 'react'

const minute = 60_000
const everyMinute = (tell: () => void) => {
  const timer = setInterval(tell, minute)
  return () => clearInterval(timer)
}
const now = () => Math.floor(Date.now() / minute) * minute
const onServer = () => null

export function Countdown({ opens }: { opens: string }) {
  const time = useSyncExternalStore(everyMinute, now, onServer)
  if (time === null) return <p>Opens tonight</p>

  const hours = Math.ceil((new Date(opens).getTime() - time) / 3_600_000)
  return <p>{hours > 0 ? `Opens in ${hours} hours` : 'Open now'}</p>
}
