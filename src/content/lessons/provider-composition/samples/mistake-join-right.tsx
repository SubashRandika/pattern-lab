// app/shell.tsx
'use client'
import { useState, type ReactNode } from 'react'
import { LanguageProvider } from './language'
import { LearnerProvider } from './learner'

export function Shell({ children }: { children: ReactNode }) {
  const [menu, setMenu] = useState(false)
  return (
    <LearnerProvider>
      <LanguageProvider>
        <button aria-expanded={menu} onClick={() => setMenu(!menu)}>
          Menu
        </button>
        {children}
      </LanguageProvider>
    </LearnerProvider>
  )
}
