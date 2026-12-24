// app/classes/page.tsx
import { ClassList } from '../../components/class-list'
import { Shell } from '../../components/shell-1'

export default function ClassesPage() {
  return (
    <Shell active="members">
      <h1>Classes</h1>
      <ClassList />
    </Shell>
  )
}
