'use client'

import { useEffect, useState } from 'react'
import type { Sailing } from './company'
import { SailingList } from './sailing-list'

export default function TimetablePage() {
  const [sailings, setSailings] = useState<Sailing[] | null>(null)

  useEffect(() => {
    const controller = new AbortController()
    fetch('/api/timetable', { signal: controller.signal })
      .then((response) => response.json())
      .then(setSailings, () => {})
    return () => controller.abort()
  }, [])

  if (sailings === null) return <p>Loading…</p>
  return <SailingList sailings={sailings} />
}
