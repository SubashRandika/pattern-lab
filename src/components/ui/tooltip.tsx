'use client'
import type { ReactNode } from 'react'
import { Tooltip as TT } from 'radix-ui'
import { float } from './float'

export function Tooltip({ label, children }: { label: string; children: ReactNode }) {
  return (
    <TT.Provider delayDuration={300}>
      <TT.Root>
        <TT.Trigger asChild>{children}</TT.Trigger>
        <TT.Portal><TT.Content sideOffset={6} className={`z-50 px-2.5 py-1 text-sm ${float}`}>{label}</TT.Content></TT.Portal>
      </TT.Root>
    </TT.Provider>
  )
}
