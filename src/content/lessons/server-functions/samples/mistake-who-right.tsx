import { cancelShift } from './cancel-shift'
import { db } from './food-bank'

export async function MyShifts({ volunteer }: { volunteer: string }) {
  const mine = await db.shiftsOf(volunteer)

  // cancelShift finds out itself who is asking.
  return mine.map(({ id, title }) => (
    <form key={id} action={cancelShift.bind(null, id)}>
      <button>Cancel {title}</button>
    </form>
  ))
}
