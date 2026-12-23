import { memberId } from './session'
import { db, type Member } from './studio'

let member: Member | undefined

export async function getMember() {
  member ??= await db.member(await memberId())
  return member
}
