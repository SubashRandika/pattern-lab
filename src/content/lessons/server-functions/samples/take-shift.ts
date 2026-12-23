'use server'

import { refresh } from 'next/cache'
import { db } from './food-bank'
import { volunteerId } from './session'

export async function takeShift(previous: string, form: FormData) {
  const volunteer = await volunteerId()
  if (!volunteer) return 'Please sign in first.'

  const taken = await db.take(String(form.get('shift')), volunteer)
  refresh()
  if (!taken) return 'This shift is not free any more.'
  return 'It is yours. See you there!'
}
