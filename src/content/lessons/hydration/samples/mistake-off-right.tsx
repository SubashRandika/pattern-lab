'use client'

import { Suspense, use } from 'react'
import { browser } from 'react-dom'

function YourTime({ starts }: { starts: string }) {
  use(browser())
  return <p>{new Date(starts).toLocaleTimeString()}, your time</p>
}

export function TalkTonight({ starts }: { starts: string }) {
  return (
    <section>
      <h2>Saturn and its rings</h2>
      <p>A talk by Marta, with a telescope for everyone.</p>
      <Suspense fallback={<p>After dark</p>}>
        <YourTime starts={starts} />
      </Suspense>
    </section>
  )
}
