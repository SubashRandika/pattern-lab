import { useEffect, useRef } from 'react'
import type { Connect } from './types'

export function Live({ connect }: { connect: Connect }) {
  const started = useRef(false)
  useEffect(() => {
    if (started.current) return
    started.current = true
    return connect('Final', () => {})
  }, [connect])
  return <p>Live</p>
}
