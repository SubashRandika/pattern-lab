'use client'
import type { ReactNode } from 'react'
import { Dialog as D } from 'radix-ui'
import { X } from 'lucide-react'

export function Dialog({ trigger, title, description, children, side = 'center' }: {
  trigger: ReactNode; title: string; description?: string; children: ReactNode; side?: 'center' | 'left'
}) {
  const place = side === 'left' ? 'inset-y-0 left-0 w-72' : 'left-1/2 top-1/2 w-[min(32rem,calc(100vw-2rem))] -translate-x-1/2 -translate-y-1/2'
  return (
    <D.Root>
      <D.Trigger asChild>{trigger}</D.Trigger>
      <D.Portal>
        <D.Overlay className="fixed inset-0 z-40 bg-black/60" />
        <D.Content {...(description ? {} : { 'aria-describedby': undefined })} className={`fixed z-50 max-h-dvh overflow-y-auto p-5 ${place} border-2 border-fg bg-bg shadow-float`}>
          <div className="mb-3 flex items-center justify-between gap-4">
            <D.Title className="text-xl">{title}</D.Title>
            <D.Close aria-label="Close" className="grid size-9 place-items-center rounded-full text-fg-2 hover:bg-hover"><X aria-hidden className="size-4" /></D.Close>
          </div>
          {description && <D.Description className="mb-4 text-fg-2">{description}</D.Description>}
          {children}
        </D.Content>
      </D.Portal>
    </D.Root>
  )
}
export const DialogClose = D.Close
