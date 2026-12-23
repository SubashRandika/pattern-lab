import { getCourses } from './courses'
import { getMember } from './member'

export async function CourseList() {
  const [member, courses] = await Promise.all([getMember(), getCourses()])

  return (
    <ul>
      {courses.map(({ id, title, price }) => (
        <li key={id}>
          {title}, €{price - member.discount}
        </li>
      ))}
    </ul>
  )
}
