'use client'

import { useEffect, useState } from 'react'
import type { Hut } from './huts'
import { RouteNotes } from './route-notes'

export default function HutPage() {
  const [open, setOpen] = useState(false)
  const [hut, setHut] = useState<Hut | null>(null)

  useEffect(() => {
    const controller = new AbortController()
    fetch('/api/huts/stone', { signal: controller.signal })
      .then((response) => response.json())
      .then(setHut, () => {})
    return () => controller.abort()
  }, [])

  if (!hut) return <p>Loading…</p>
  return (
    <main>
      <h1>{hut.name}</h1>
      <p>{hut.beds} beds</p>
      <button aria-expanded={open} onClick={() => setOpen(!open)}>
        The way up
      </button>
      {open && <RouteNotes text={hut.route} />}
    </main>
  )
}
