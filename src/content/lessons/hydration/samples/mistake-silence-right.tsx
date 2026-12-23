'use client'

import { useSyncExternalStore } from 'react'

const never = () => () => {}
const thisHour = () => Math.floor(Date.now() / 3_600_000)

export function Countdown({ opens }: { opens: string }) {
  const hour = useSyncExternalStore(never, thisHour, () => null)
  if (hour === null) return <p>Opens tonight</p>

  const hours = Math.ceil(new Date(opens).getTime() / 3_600_000) - hour
  return <p>Opens in {hours} hours</p>
}
