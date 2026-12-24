// app/language.tsx
'use client'
import { createContext, use, type ReactNode } from 'react'
import { LearnerContext } from './learner'

export const LanguageContext = createContext<'en' | 'de'>('en')

export function LanguageProvider({ children }: { children: ReactNode }) {
  const learner = use(LearnerContext)
  return (
    <LanguageContext value={learner?.language ?? 'en'}>
      {children}
    </LanguageContext>
  )
}
