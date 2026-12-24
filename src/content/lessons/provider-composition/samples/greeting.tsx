// app/greeting.tsx
'use client'
import { use } from 'react'
import { LearnerContext } from './learner'

export function Greeting() {
  const learner = use(LearnerContext)
  return <p>{learner ? `Hello, ${learner.name}` : 'Hello'}</p>
}
