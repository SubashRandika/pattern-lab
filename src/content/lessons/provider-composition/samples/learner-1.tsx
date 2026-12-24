// app/learner.tsx
'use client'
import { createContext, useState, type ReactNode } from 'react'

export type Learner = { name: string; language: 'en' | 'de' }
export const LearnerContext = createContext<Learner | null>(null)
const mila: Learner = { name: 'Mila', language: 'de' }

export function LearnerProvider({ children }: { children: ReactNode }) {
  const [learner, setLearner] = useState<Learner | null>(null)
  if (!learner) {
    return (
      <>
        <button onClick={() => setLearner(mila)}>Sign in</button>
        {children}
      </>
    )
  }
  return <LearnerContext value={learner}>{children}</LearnerContext>
}
