export type Submission =
  | { name: 'choosing' }
  | { name: 'uploading'; film: string; sent: number; from: number; tries: number }
  | { name: 'paused'; film: string; sent: number; tries: number }
  | { name: 'failed'; film: string; sent: number; tries: number; error: string }
  | { name: 'checking'; film: string }
  | { name: 'accepted'; film: string }

export type SubmissionEvent =
  | { type: 'choose'; film: string } | { type: 'progress'; sent: number }
  | { type: 'pause' } | { type: 'resume' } | { type: 'cancel' }
  | { type: 'fail'; error: string } | { type: 'retry' }
  | { type: 'uploaded' } | { type: 'accepted' }

export const start: Submission = { name: 'choosing' }

export function submission(state: Submission, event: SubmissionEvent): Submission {
  switch (state.name) {
    case 'choosing':
      if (event.type === 'choose') return { name: 'uploading', film: event.film, sent: 0, from: 0, tries: 1 }
      return state
    case 'uploading': {
      const { film, sent, tries } = state
      if (event.type === 'progress') return { ...state, sent: event.sent }
      if (event.type === 'pause') return { name: 'paused', film, sent, tries }
      if (event.type === 'fail') return { name: 'failed', film, sent, tries, error: event.error }
      if (event.type === 'uploaded') return { name: 'checking', film }
      if (event.type === 'cancel') return start
      return state
    }
    case 'paused': {
      const { film, sent, tries } = state
      if (event.type === 'progress') return { ...state, sent: event.sent }
      if (event.type === 'resume') return { name: 'uploading', film, sent, from: sent, tries }
      if (event.type === 'cancel') return start
      return state
    }
    case 'failed': {
      const { film, sent, tries } = state
      if (event.type === 'retry' && tries < 3) return { name: 'uploading', film, sent, from: sent, tries: tries + 1 }
      if (event.type === 'cancel') return start
      return state
    }
    case 'checking':
      if (event.type === 'accepted') return { name: 'accepted', film: state.film }
      return state
    case 'accepted':
      return state
  }
}
