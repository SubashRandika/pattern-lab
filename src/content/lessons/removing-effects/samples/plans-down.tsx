import { useEffect, useState } from 'react'
import type { Plan } from './types'

function PlanList({ plans }: { plans: Plan[] }) {
  return <ul>{plans.map((plan) => <li key={plan.name}>{plan.name}</li>)}</ul>
}

export function Plans({ load }: { load: () => Promise<Plan[]> }) {
  const [plans, setPlans] = useState<Plan[]>([])
  useEffect(() => { load().then(setPlans) }, [load])
  return <><h2>{plans.length} plans</h2><PlanList plans={plans} /></>
}
