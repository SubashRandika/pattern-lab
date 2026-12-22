import { useWeekTotal } from './week'

export function Total() {
  return <p>This week: {useWeekTotal()} min</p>
}
