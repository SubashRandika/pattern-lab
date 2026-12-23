import type { Course } from './studio'

export async function CourseNames() {
  const answer = await fetch('https://studio.example/api/courses')
  const courses: Course[] = await answer.json()

  return courses.map(({ id, title }) => <p key={id}>{title}</p>)
}
