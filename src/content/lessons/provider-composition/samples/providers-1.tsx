// app/providers.tsx
'use client'
import type { ReactNode } from 'react'
import { LanguageProvider } from './language'
import { LearnerProvider } from './learner'
import { NoticeProvider } from './notices'

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <LearnerProvider>
      <NoticeProvider>
        <LanguageProvider>{children}</LanguageProvider>
      </NoticeProvider>
    </LearnerProvider>
  )
}
