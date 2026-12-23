'use server'

import { db } from './food-bank'
import { volunteerId } from './session'

export async function takeShift(id: string) {
  const volunteer = await volunteerId()
  if (!volunteer) return 'Please sign in first.'

  // One step: write only where a place is free
  const taken = await db.take(id, volunteer)
  if (!taken) return 'This shift is not free any more.'

  return 'It is yours. See you there!'
}
