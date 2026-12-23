'use client'

import { useState } from 'react'
import { RouteNotes } from './route-notes'

export function RouteFold({ route }: { route: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div>
      <button aria-expanded={open} onClick={() => setOpen(!open)}>
        The way up
      </button>
      {open && <RouteNotes text={route} />}
    </div>
  )
}
