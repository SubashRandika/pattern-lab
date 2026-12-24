import { createContext, use } from 'react'
import type { Scale } from './scale'

export const ScaleContext = createContext<Scale | null>(null)

export function useScale() {
  const scale = use(ScaleContext)
  if (!scale) throw new Error('useScale needs a scale in ScaleContext')
  return scale
}
