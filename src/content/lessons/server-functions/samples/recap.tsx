import { refresh } from 'next/cache'
import { db } from './food-bank'
import { volunteerId } from './session'

export async function takeShift(form: FormData) {
  'use server'
  // Anyone can call this, so ask here who it is
  const volunteer = await volunteerId()
  if (!volunteer) return

  await db.take(String(form.get('shift')), volunteer)
  refresh()
}

export function TakeForm({ id }: { id: string }) {
  return (
    <form action={takeShift}>
      <input type="hidden" name="shift" value={id} />
      <button>Take this shift</button>
    </form>
  )
}
