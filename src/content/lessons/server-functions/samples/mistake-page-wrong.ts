'use server'

import { refresh } from 'next/cache'
import { db } from './food-bank'

// Only coordinators see the button for this.
export async function closeShift(id: string) {
  await db.close(id)
  refresh()
}
