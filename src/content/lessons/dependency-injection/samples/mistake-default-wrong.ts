import { createContext, use } from 'react'
import { counterScale } from './counter-scale'
import type { Scale } from './scale'

export const ScaleContext = createContext<Scale>(counterScale)

export function useScale() {
  return use(ScaleContext)
}
