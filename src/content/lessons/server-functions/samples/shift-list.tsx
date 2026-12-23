import { db } from './food-bank'
import { TakeForm } from './take-form'

export async function ShiftList() {
  const shifts = await db.shifts()

  return (
    <ul>
      {shifts.map(({ id, title, free }) => (
        <li key={id}>
          {title}. Free places: {free}
          <TakeForm id={id} title={title} />
        </li>
      ))}
    </ul>
  )
}
