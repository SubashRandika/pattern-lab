import { useEffect } from 'react'

type PlanCardProps = { name: string; track: (event: string) => void }

export function PlanCard({ name, track }: PlanCardProps) {
  useEffect(() => {
    track(`Seen: ${name}`)
  }, [name, track])

  return <h2>{name}</h2>
}
