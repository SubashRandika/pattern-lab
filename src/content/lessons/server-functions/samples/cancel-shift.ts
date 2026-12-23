'use server'

import { refresh } from 'next/cache'
import { db } from './food-bank'
import { volunteerId } from './session'

export async function cancelShift(shift: string) {
  const volunteer = await volunteerId()
  if (!volunteer || typeof shift !== 'string') return

  await db.cancel(shift, volunteer)
  refresh()
}
