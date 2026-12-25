import type { ComponentType } from 'react'

export type Readings = Record<string, number>

/** The places of the panel, and what a part gets there. */
export type Places = {
  tile: { readings: Readings }
  alarm: { readings: Readings; openRoof: () => void }
}

/** What a maker writes. */
export type Plugin = {
  id: string
  name: string
  parts: { [P in keyof Places]?: ComponentType<Places[P]> }
}
