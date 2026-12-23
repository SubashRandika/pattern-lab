'use server'

import { db } from './food-bank'
import { volunteerId } from './session'

export async function saveNote(note: string) {
  const volunteer = await volunteerId()
  if (!volunteer) return 'Please sign in first.'
  if (note.length > 200) return 'Use at most 200 letters.'

  await db.saveNote(volunteer, note)
  return 'Saved.'
}
