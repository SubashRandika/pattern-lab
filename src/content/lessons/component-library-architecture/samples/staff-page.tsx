import { PickupField } from '@corner/ui'

const minutes = { counter: 10, courier: 120 }

export function StaffPage({ plan }: { plan: (minutes: number) => void }) {
  function choose(place: 'counter' | 'courier') {
    plan(minutes[place])
  }
  return <PickupField onChoose={choose} />
}
