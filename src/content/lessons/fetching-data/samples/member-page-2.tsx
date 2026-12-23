import { memberId } from './session'
import { db } from './studio'

async function Greeting() {
  const member = await db.member(await memberId())
  return <h1>Hello, {member.name}</h1>
}

async function CourseList() {
  const member = await db.member(await memberId())
  const courses = await db.courses()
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

async function KilnTimes() {
  const member = await db.member(await memberId())
  const firings = await db.firings()
  return (
    <p>
      Kiln: {firings.join(', ')}. Your shelf: {member.shelf}
    </p>
  )
}

export default function MemberPage() {
  return (
    <main>
      <Greeting />
      <CourseList />
      <KilnTimes />
    </main>
  )
}
