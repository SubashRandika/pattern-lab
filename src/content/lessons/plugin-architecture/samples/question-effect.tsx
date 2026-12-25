import { useEffect } from 'react'
import { Place } from './place'
import type { Plugin, Readings } from './plugin'
import { register } from './registry'

type Props = { plugin: Plugin; readings: Readings }

export function Preview({ plugin, readings }: Props) {
  useEffect(() => {
    register(plugin)
  }, [plugin])

  return (
    <section>
      <h2>Your tile</h2>
      <Place name="tile" give={{ readings }} />
    </section>
  )
}
