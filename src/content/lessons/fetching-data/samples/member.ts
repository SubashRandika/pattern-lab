import 'server-only'
import { cache } from 'react'
import { memberId } from './session'
import { db } from './studio'

export const getMember = cache(async () => {
  return db.member(await memberId())
})
