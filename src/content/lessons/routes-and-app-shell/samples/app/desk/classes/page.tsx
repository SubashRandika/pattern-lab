// app/(desk)/classes/page.tsx
import { ClassList } from '../../../components/class-list'
import { requireStaff } from '../../../data/session'

export default async function ClassesPage() {
  await requireStaff()
  return (
    <>
      <h1>Classes</h1>
      <ClassList />
    </>
  )
}
