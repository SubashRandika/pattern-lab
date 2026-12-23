import { refresh } from 'next/cache'
import { db } from './food-bank'

export async function cancelFor(volunteer: string, shift: string) {
  'use server'
  await db.cancel(shift, volunteer)
  refresh()
}

export async function MyShifts({ volunteer }: { volunteer: string }) {
  const mine = await db.shiftsOf(volunteer)

  return mine.map(({ id, title }) => (
    <form key={id} action={cancelFor.bind(null, volunteer, id)}>
      <button>Cancel {title}</button>
    </form>
  ))
}
