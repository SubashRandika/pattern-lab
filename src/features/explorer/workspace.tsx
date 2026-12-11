'use client'
import type { ReactNode } from 'react'
import { PanelRightClose, PanelRightOpen } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { createSetting, useSetting } from '@/lib/local-setting'

const codePanel = createSetting('pl-code-panel', true, (v): v is boolean => typeof v === 'boolean')

/** Content with code beside it. Learners can hide the code to give the content more room. */
export function Workspace({ code, children }: { code: ReactNode; children: ReactNode }) {
  const open = useSetting(codePanel)
  const Icon = open ? PanelRightClose : PanelRightOpen
  return (
    <>
      <div className="mb-2 flex justify-end">
        <Button size="sm" variant="ghost" aria-expanded={open} onClick={() => codePanel.set(!open)}><Icon aria-hidden className="size-4" />{open ? 'Hide code' : 'Show code'}</Button>
      </div>
      <div className={open ? 'grid grid-cols-[minmax(0,1fr)] gap-4 xl:grid-cols-2' : ''}>
        <div className="min-w-0">{children}</div>
        {open && <div className="min-w-0">{code}</div>}
      </div>
    </>
  )
}
