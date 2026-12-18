import { useState } from 'react'
import { fullBody, legs } from './plans'
import type { Plan } from './types'
import { Workout } from './workout'

function Screen({ plan, onPlan }: { plan: Plan; onPlan: (plan: Plan) => void }) {
  return (
    <>
      <label>
        Plan
        <select value={plan.name} onChange={(event) => onPlan(event.target.value === legs.name ? legs : fullBody)}>
          <option>{fullBody.name}</option>
          <option>{legs.name}</option>
        </select>
      </label>
      <Workout plan={plan} onFinish={() => {}} />
    </>
  )
}

export function App() {
  const [plan, setPlan] = useState(fullBody)
  return <Screen key={plan.name} plan={plan} onPlan={setPlan} />
}
