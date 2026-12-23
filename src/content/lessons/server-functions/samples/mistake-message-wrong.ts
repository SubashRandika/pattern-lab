'use server'

import { db } from './food-bank'
import { volunteerId } from './session'

export async function saveNote(note: string) {
  const volunteer = await volunteerId()
  if (!volunteer) throw new Error('Please sign in first.')
  if (note.length > 200) throw new Error('Use at most 200 letters.')

  await db.saveNote(volunteer, note)
}
