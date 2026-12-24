import { createContext, use, useEffect, useState } from 'react'

export type Scale = {
  listen: (show: (grams: number) => void) => () => void
}
export const ScaleContext = createContext<Scale | null>(null)

export function useWeight() {
  const scale = use(ScaleContext)
  if (!scale) throw new Error('useWeight needs a ScaleContext')
  const [grams, setGrams] = useState(0)
  useEffect(() => scale.listen(setGrams), [scale])
  return grams
}

export function Till() {
  return <p>{useWeight()} g</p>
}

// In the app:  <ScaleContext value={counterScale}>
// In practice: <ScaleContext value={practiceScale}>
