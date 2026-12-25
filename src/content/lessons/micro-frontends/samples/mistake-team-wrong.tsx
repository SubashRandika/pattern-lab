import type { DayProps } from './contract'
import { Remote } from './remote'

// One team of four people owns the page and all three parts.
export const Day = ({ day }: { day: DayProps }) => (
  <>
    <Remote name="Restaurant" url="https://a.example/part.js" props={day} />
    <Remote name="Excursions" url="https://b.example/part.js" props={day} />
    <Remote name="Spa" url="https://c.example/part.js" props={day} />
  </>
)
