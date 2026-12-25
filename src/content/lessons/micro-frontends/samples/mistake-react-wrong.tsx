import { use, type ComponentType } from 'react'
import type { DayProps } from './contract'

type Part = Promise<{ Tables: ComponentType<DayProps> }>

export function Dinner({ part, day }: { part: Part; day: DayProps }) {
  const { Tables } = use(part) // built with a React of its own
  return <Tables {...day} />
}
