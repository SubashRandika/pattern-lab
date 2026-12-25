'use client'
import { useState } from 'react'
import { Cabin } from './cabin'
import type { DayProps } from './contract'
import { Remote } from './remote'

const restaurant = 'https://restaurant.example/part.js'
const excursions = 'https://excursions.example/part.js'

export function VoyagePage({ guest }: { guest: string }) {
  const [plans, setPlans] = useState<string[]>([])
  const day: DayProps = {
    guest,
    onBooked: (plan) => setPlans((all) => (
      all.includes(plan) ? all : [...all, plan]
    )),
  }

  return (
    <main>
      <h1>Your day at sea</h1>
      <Cabin guest={guest} />
      <ul>{plans.map((plan) => <li key={plan}>{plan}</li>)}</ul>
      <Remote name="Restaurant" url={restaurant} props={day} />
      <Remote name="Excursions" url={excursions} props={day} />
    </main>
  )
}
