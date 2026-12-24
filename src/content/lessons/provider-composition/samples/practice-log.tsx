// app/log/practice-log.tsx
'use client'
import { createContext, use, useState, type ReactNode } from 'react'
import { LearnerContext } from './learner'

type Log = { hours: number; add: () => void }
const LogContext = createContext<Log | null>(null)

function LogProvider({ children }: { children: ReactNode }) {
  const [hours, setHours] = useState(0)
  const add = () => setHours((n) => n + 1)
  return <LogContext value={{ hours, add }}>{children}</LogContext>
}

export function PracticeLog({ children }: { children: ReactNode }) {
  const learner = use(LearnerContext)
  return <LogProvider key={learner?.name}>{children}</LogProvider>
}

export function useLog() {
  const log = use(LogContext)
  if (!log) throw new Error('useLog needs a PracticeLog')
  return log
}
