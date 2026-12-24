// app/providers.tsx
'use client'
import { createContext, use, useState, type ReactNode } from 'react'

type Props = { children: ReactNode }
export const Learner = createContext<{ language: string } | null>(null)
export const Language = createContext<string | null>(null)

function LearnerProvider({ children }: Props) {
  const [learner] = useState({ language: 'de' })
  return <Learner value={learner}>{children}</Learner>
}

function LanguageProvider({ children }: Props) {
  const language = use(Learner)?.language ?? 'en'
  return <Language value={language}>{children}</Language>
}

export const AppProviders = ({ children }: Props) => (
  <LearnerProvider>
    <LanguageProvider>{children}</LanguageProvider>
  </LearnerProvider>
)
