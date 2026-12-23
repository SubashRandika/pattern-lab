'use server'

import { db } from './food-bank'
import { volunteerId } from './session'

export async function orderShirt(form: FormData) {
  const volunteer = await volunteerId()
  if (!volunteer) return

  const size = String(form.get('size'))
  const price = Number(form.get('price'))
  await db.order({ volunteer, size, price })
}
