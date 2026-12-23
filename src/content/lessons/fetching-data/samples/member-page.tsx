import { Suspense } from 'react'
import { CourseList } from './course-list'
import { KilnTimes } from './kiln-times'
import { getMember } from './member'

async function Greeting() {
  const member = await getMember()
  return <p>Hello, {member.name}</p>
}

export default function MemberPage() {
  return (
    <main>
      <h1>Your studio</h1>
      <Suspense fallback={<p>Hello</p>}>
        <Greeting />
      </Suspense>
      <Suspense fallback={<p>Loading the courses…</p>}>
        <CourseList />
      </Suspense>
      <Suspense fallback={<p>Loading the kiln times…</p>}>
        <KilnTimes />
      </Suspense>
    </main>
  )
}
