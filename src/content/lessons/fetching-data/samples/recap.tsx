import { cache } from 'react'
import { getCourses } from './courses'
import { memberId } from './session'
import { db } from './studio'

// Asked once for each visit, however many parts call it
export const getMember = cache(async () => {
  return db.member(await memberId())
})

export async function CourseList() {
  // Neither needs the other, so both start now
  const [member, courses] = await Promise.all([getMember(), getCourses()])

  return courses.map(({ id, title, price }) => (
    <p key={id}>
      {title}, €{price - member.discount}
    </p>
  ))
}
