import type { ReactNode } from 'react'
import type { Readings } from './plugin'
import { usePlugins } from './registry'

type Render = (props: { readings: Readings }) => ReactNode

export function Tiles({ readings }: { readings: Readings }) {
  return usePlugins().map(({ id, parts }) => {
    const tile = parts.tile as Render
    return <div key={id}>{tile({ readings })}</div>
  })
}
