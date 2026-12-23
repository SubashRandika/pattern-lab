'use client'

import { Suspense, use } from 'react'
import { browser } from 'react-dom'

function LocalTime({ opens }: { opens: string }) {
  use(browser()) // From here on, only in the browser
  return <p>{new Date(opens).toLocaleTimeString()}</p>
}

export function OpeningTime({ opens }: { opens: string }) {
  return (
    // The server sends the fallback, so both sides agree
    <Suspense fallback={<p>Opens tonight</p>}>
      <LocalTime opens={opens} />
    </Suspense>
  )
}
