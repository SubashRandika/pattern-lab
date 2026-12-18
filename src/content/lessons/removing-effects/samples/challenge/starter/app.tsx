import { useState } from 'react'
import { type Plan, Session } from './session'

const plans: Plan[] = [
  { name: 'Full body', exercises: [{ name: 'Squats', sets: 2 }, { name: 'Push-ups', sets: 2 }, { name: 'Plank', sets: 1 }] },
  { name: 'Legs', exercises: [{ name: 'Lunges', sets: 3 }, { name: 'Calf raises', sets: 2 }] },
]

export function App() {
  const [plan, setPlan] = useState(plans[0]!)
  return (
    <>
      <label>
        Plan
        <select value={plan.name} onChange={(event) => setPlan(plans.find((p) => p.name === event.target.value)!)}>
          {plans.map((p) => <option key={p.name}>{p.name}</option>)}
        </select>
      </label>
      <Session plan={plan} onFinish={(sets) => console.log(`Saved a workout of ${sets} sets`)} />
    </>
  )
}
