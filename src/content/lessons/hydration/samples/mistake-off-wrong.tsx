'use client'

import { Suspense, use } from 'react'
import { browser } from 'react-dom'

function Talk({ starts }: { starts: string }) {
  use(browser())
  return (
    <section>
      <h2>Saturn and its rings</h2>
      <p>A talk by Marta, with a telescope for everyone.</p>
      <p>{new Date(starts).toLocaleTimeString()}, your time</p>
    </section>
  )
}

export function TalkTonight({ starts }: { starts: string }) {
  return (
    <Suspense fallback={<p>Loading…</p>}>
      <Talk starts={starts} />
    </Suspense>
  )
}
