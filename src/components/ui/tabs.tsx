'use client'
import type { ReactNode } from 'react'
import { Tabs as T } from 'radix-ui'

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
