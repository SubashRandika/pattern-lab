import 'server-only'
import { cacheLife, cacheTag } from 'next/cache'
import { db } from './studio'

// With cacheComponents: true in next.config.ts
export async function getCourses() {
  'use cache'
  cacheLife('days')
  cacheTag('courses')
  return db.courses()
}
