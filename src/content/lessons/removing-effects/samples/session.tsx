import { useState } from 'react'
import type { Plan } from './types'
import { Workout } from './workout'

type SessionProps = { plan: Plan; onFinish: (name: string) => void }

export function Session({ plan, onFinish }: SessionProps) {
  const [rest, setRest] = useState(60)

  return (
    <>
      <Workout key={plan.name} plan={plan} onFinish={onFinish} />
      <label>
        Rest between sets
        <select value={rest} onChange={(event) => setRest(Number(event.target.value))}>
          <option value={30}>30 s</option>
          <option value={60}>60 s</option>
          <option value={90}>90 s</option>
        </select>
      </label>
    </>
  )
}
