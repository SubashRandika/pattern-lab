import type { DayProps } from './contract'
import { Remote } from './remote'

export function Dinner({ url, day }: { url: string; day: DayProps }) {
  return <Remote name="Restaurant" url={url} props={day} />
}
