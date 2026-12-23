'use client'

import { Suspense, use } from 'react'
import { browser } from 'react-dom'

function Local({ opens }: { opens: string }) {
  use(browser())
  const time = new Date(opens).toLocaleTimeString([], { timeStyle: 'short' })
  return <p>{time}, your time</p>
}

export function YourTime({ opens }: { opens: string }) {
  return (
    <Suspense fallback={<p>21:00, island time</p>}>
      <Local opens={opens} />
    </Suspense>
  )
}
