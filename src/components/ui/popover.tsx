'use client'
import type { ReactNode } from 'react'
import { Popover as P } from 'radix-ui'
import { float } from './float'

export function Popover({ trigger, label, children, align, className = 'w-72 p-4' }: { trigger: ReactNode; label: string; children: ReactNode; align?: 'start' | 'center' | 'end'; className?: string }) {
  return (
    <P.Root>
      <P.Trigger asChild>{trigger}</P.Trigger>
      <P.Portal><P.Content aria-label={label} align={align} sideOffset={8} collisionPadding={12} className={`z-50 ${className} ${float}`}>{children}</P.Content></P.Portal>
    </P.Root>
  )
}
