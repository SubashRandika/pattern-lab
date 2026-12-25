import { useState } from 'react'

type Lesson = { name?: string; day?: string }

export function LessonForm() {
  const [lesson, setLesson] = useState<Lesson>({ name: '', day: 'Monday' })
  return (
    <form>
      <input aria-label="Name" value={lesson.name ?? ''}
        onChange={(event) => setLesson({ name: event.target.value })} />
      <p>{lesson.name} skates on {lesson.day}</p>
    </form>
  )
}
