'use server'

import { refresh } from 'next/cache'
import { db } from './food-bank'
import { isCoordinator } from './session'

export async function closeShift(id: string) {
  if (!(await isCoordinator())) return
  await db.close(id)
  refresh()
}
