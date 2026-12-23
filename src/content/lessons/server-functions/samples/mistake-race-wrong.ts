'use server'

import { db } from './food-bank'
import { volunteerId } from './session'

export async function takeShift(id: string) {
  const volunteer = await volunteerId()
  if (!volunteer) return 'Please sign in first.'

  const shifts = await db.shifts()
  const shift = shifts.find((one) => one.id === id)
  if (!shift?.free) return 'This shift is not free any more.'

  await db.add(id, volunteer)
  return 'It is yours. See you there!'
}
