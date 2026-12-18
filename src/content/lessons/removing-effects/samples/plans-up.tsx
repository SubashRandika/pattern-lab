import { useEffect, useState } from 'react'
import type { Plan } from './types'

function PlanList({ load, onLoad }: { load: () => Promise<Plan[]>; onLoad: (plans: Plan[]) => void }) {
  const [plans, setPlans] = useState<Plan[]>([])
  useEffect(() => { load().then(setPlans) }, [load])
  useEffect(() => { onLoad(plans) }, [plans, onLoad])
  return <ul>{plans.map((plan) => <li key={plan.name}>{plan.name}</li>)}</ul>
}

export function Plans({ load }: { load: () => Promise<Plan[]> }) {
  const [count, setCount] = useState(0)
  return <><h2>{count} plans</h2><PlanList load={load} onLoad={(plans) => setCount(plans.length)} /></>
}
