import { createContext, use, useEffect, useState } from 'react'
import type { Scale } from './scale'

export const ScaleContext = createContext<Scale | null>(null)

export function useWeight() {
  const scale = use(ScaleContext)
  if (!scale) throw new Error('useWeight needs a scale in ScaleContext')

  const [grams, setGrams] = useState(0)
  useEffect(() => scale.listen(setGrams), [scale])
  return grams
}
