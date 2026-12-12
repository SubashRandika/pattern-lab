'use client'
import type { ReactNode } from 'react'
import { Dialog as D, Popover as P, Select as S, Tabs as T, Tooltip as TT } from 'radix-ui'
import { Check, ChevronDown, X } from 'lucide-react'

const float = 'animate-rise border-2 border-fg bg-bg shadow-float'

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

export function Popover({ trigger, label, children, align, className = 'w-72 p-4' }: { trigger: ReactNode; label: string; children: ReactNode; align?: 'start' | 'center' | 'end'; className?: string }) {
  return (
    <P.Root>
      <P.Trigger asChild>{trigger}</P.Trigger>
      <P.Portal><P.Content aria-label={label} align={align} sideOffset={8} collisionPadding={12} className={`z-50 ${className} ${float}`}>{children}</P.Content></P.Portal>
    </P.Root>
  )
}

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

export function Select({ label, value, onChange, options, disabled }: {
  label: string; value: string; onChange: (value: string) => void; options: { value: string; label: string }[]; disabled?: boolean
}) {
  return (
    <S.Root value={value} onValueChange={onChange} disabled={disabled}>
      <S.Trigger aria-label={label} className="inline-flex h-11 min-w-0 items-center justify-between gap-3 rounded-full border-2 border-fg px-4 font-bold hover:bg-hover disabled:opacity-50">
        <span className="truncate"><S.Value /></span><S.Icon className="shrink-0"><ChevronDown aria-hidden className="size-4" /></S.Icon>
      </S.Trigger>
      <S.Portal>
        <S.Content position="popper" sideOffset={6} className={`z-50 min-w-(--radix-select-trigger-width) p-1 ${float}`}>
          <S.Viewport>
            {options.map((o) => (
              <S.Item key={o.value} value={o.value} className="flex items-center justify-between gap-6 rounded-control px-3 py-2 outline-none data-highlighted:bg-hover">
                <S.ItemText>{o.label}</S.ItemText><S.ItemIndicator><Check aria-hidden className="size-4 text-accent" /></S.ItemIndicator>
              </S.Item>
            ))}
          </S.Viewport>
        </S.Content>
      </S.Portal>
    </S.Root>
  )
}

export function Tabs({ label, items }: { label: string; items: { id: string; label: string; content: ReactNode }[] }) {
  return (
    <T.Root defaultValue={items[0]?.id}>
      <T.List aria-label={label} className="flex gap-1 overflow-x-auto border-b-[3px] border-fg">
        {items.map((i) => (
          <T.Trigger key={i.id} value={i.id} className="shrink-0 px-4 py-2.5 text-fg-2 hover:text-fg data-[state=active]:bg-accent data-[state=active]:font-bold data-[state=active]:text-on-accent">{i.label}</T.Trigger>
        ))}
      </T.List>
      {items.map((i) => <T.Content key={i.id} value={i.id}>{i.content}</T.Content>)}
    </T.Root>
  )
}
