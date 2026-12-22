import type { Submission, SubmissionEvent } from './submission'

type Paused = Extract<Submission, { name: 'paused' }>

export function whilePaused(state: Paused, event: SubmissionEvent): Submission {
  const { film, sent, tries } = state
  if (event.type === 'progress') return { name: 'uploading', film, sent: event.sent, from: event.sent, tries }
  if (event.type === 'resume') return { name: 'uploading', film, sent, from: sent, tries }
  if (event.type === 'cancel') return { name: 'choosing' }
  return state
}
