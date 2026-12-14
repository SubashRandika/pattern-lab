import { useState } from 'react'

const start = {
  byId: { bug: { id: 'bug', name: 'Bug' }, idea: { id: 'idea', name: 'Idea' }, question: { id: 'question', name: 'Question' } },
  allIds: ['bug', 'idea', 'question'],
}

export function Labels() {
  const [labels] = useState(start)
  return <p>{labels.allIds.map((id) => labels.byId[id as keyof typeof labels.byId].name).join(', ')}</p>
}
