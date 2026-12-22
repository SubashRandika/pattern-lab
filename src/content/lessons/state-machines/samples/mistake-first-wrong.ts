type State = 'uploading' | 'checking' | 'accepted' | 'withdrawn'
type Event = 'uploaded' | 'accepted' | 'withdraw'

export function entry(state: State, event: Event): State {
  if (event === 'withdraw') return 'withdrawn'
  if (state === 'uploading' && event === 'uploaded') return 'checking'
  if (state === 'checking' && event === 'accepted') return 'accepted'
  return state
}
