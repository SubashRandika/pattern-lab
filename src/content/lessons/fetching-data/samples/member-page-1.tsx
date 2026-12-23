import { memberId } from './session'
import { db } from './studio'

export default async function MemberPage() {
  const member = await db.member(await memberId())
  const courses = await db.courses()
  const firings = await db.firings()

  return (
    <main>
      <h1>Hello, {member.name}</h1>
      <ul>
        {courses.map(({ id, title, price }) => (
          <li key={id}>
            {title}, €{price - member.discount}
          </li>
        ))}
      </ul>
      <p>
        Kiln: {firings.join(', ')}. Your shelf: {member.shelf}
      </p>
    </main>
  )
}
