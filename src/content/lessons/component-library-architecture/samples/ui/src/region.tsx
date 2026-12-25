// src/region.tsx
'use client'
import { createContext, use, type ReactNode } from 'react'

export type Region = 'germany' | 'switzerland'
const RegionContext = createContext<Region>('germany')

export const useRegion = () => use(RegionContext)

type Props = { region: Region; children: ReactNode }
export function RegionProvider({ region, children }: Props) {
  return <RegionContext value={region}>{children}</RegionContext>
}
