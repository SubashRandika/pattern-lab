import { useState } from 'react'
import { fullBody, legs } from './plans'
import { Workout } from './workout'

export function PlanPage() {
  const [plan, setPlan] = useState(fullBody)
  const [saved, setSaved] = useState<string[]>([])

  return (
    <>
      <label>
        Plan
        <select value={plan.name} onChange={(event) => setPlan(event.target.value === legs.name ? legs : fullBody)}>
          <option>{fullBody.name}</option>
          <option>{legs.name}</option>
        </select>
      </label>
      <Workout key={plan.name} plan={plan} onFinish={(name) => setSaved([...saved, name])} />
      <p>Saved: {saved.join(', ') || 'nothing yet'}</p>
    </>
  )
}
