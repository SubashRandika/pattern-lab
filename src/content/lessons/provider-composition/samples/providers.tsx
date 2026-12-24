// app/providers.tsx
'use client'
import type { ReactNode } from 'react'
import { LanguageProvider } from './language'
import { LearnerProvider } from './learner'
import { NoticeProvider } from './notices'

// The language comes from the learner, and the notices are in it.
export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <LearnerProvider>
      <LanguageProvider>
        <NoticeProvider>{children}</NoticeProvider>
      </LanguageProvider>
    </LearnerProvider>
  )
}
