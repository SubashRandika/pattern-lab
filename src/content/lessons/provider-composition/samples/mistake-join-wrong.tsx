// app/shell.tsx
'use client'
import { useState, type ReactNode } from 'react'
import { join } from './join'
import { LanguageProvider } from './language'
import { LearnerProvider } from './learner'

export function Shell({ children }: { children: ReactNode }) {
  const [menu, setMenu] = useState(false)
  const Providers = join(LearnerProvider, LanguageProvider)
  return (
    <Providers>
      <button aria-expanded={menu} onClick={() => setMenu(!menu)}>
        Menu
      </button>
      {children}
    </Providers>
  )
}
