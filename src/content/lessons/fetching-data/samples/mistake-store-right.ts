import { cacheLife } from 'next/cache'
import { db } from './studio'

// The courses change twice a year. Ask the database once a day.
export async function getCourses() {
  'use cache'
  cacheLife('days')
  return db.courses()
}
