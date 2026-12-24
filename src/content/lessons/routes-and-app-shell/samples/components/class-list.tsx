// components/class-list.tsx
import { getClasses } from '../data/hall'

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
