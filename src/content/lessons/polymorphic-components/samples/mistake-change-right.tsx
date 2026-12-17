import { useState } from 'react'
import { Stack } from './stack'

export function Message() {
  const [urgent, setUrgent] = useState(false)
  return (
    <Stack as="section" aria-label={urgent ? 'Urgent message' : 'Message'}>
      <label><input type="checkbox" checked={urgent} onChange={() => setUrgent(!urgent)} /> Urgent</label>
      <textarea aria-label="Message to the box office" />
    </Stack>
  )
}
