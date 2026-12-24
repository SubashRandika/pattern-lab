// app/(desk)/classes/page.tsx
import { getClasses } from '../../../data/hall'
import { requireStaff } from '../../../data/session'

export async function ClassList() {
  const classes = await getClasses()
  return (
    <ul>
      {classes.map((item) => (
        <li key={item.id}>
          {item.day}: {item.name}, {item.free} places free
        </li>
      ))}
    </ul>
  )
}

export default async function ClassesPage() {
  await requireStaff()
  return (
    <>
      <h1>Classes</h1>
      <ClassList />
    </>
  )
}
