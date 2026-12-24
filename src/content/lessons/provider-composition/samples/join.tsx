// app/join.tsx
import type { ComponentType, ReactNode } from 'react'

type Provider = ComponentType<{ children: ReactNode }>

export function join(...providers: Provider[]): Provider {
  return function Joined({ children }) {
    return providers.reduceRight<ReactNode>(
      (inner, Provider) => <Provider>{inner}</Provider>,
      children,
    )
  }
}
