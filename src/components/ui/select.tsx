'use client'
import { Select as S } from 'radix-ui'
import { Check, ChevronDown } from 'lucide-react'
import { float } from './float'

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
