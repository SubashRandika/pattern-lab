import { useEffect } from 'react'
import type { Connect } from './types'

export function Live({ connect }: { connect: Connect }) {
  useEffect(() => connect('Final', () => {}), [connect])
  return <p>Live</p>
}
