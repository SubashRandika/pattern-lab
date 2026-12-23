import { getCourses } from './courses'

export async function CourseNames() {
  const courses = await getCourses()

  return courses.map(({ id, title }) => <p key={id}>{title}</p>)
}
