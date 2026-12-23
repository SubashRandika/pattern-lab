'use server'

import { db } from './food-bank'
import { volunteerId } from './session'

export async function takePlace(form: FormData) {
  const volunteer = await volunteerId()
  if (!volunteer) return

  await db.take(String(form.get('shift')), volunteer)
}
