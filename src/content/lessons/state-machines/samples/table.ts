type State = 'choosing' | 'uploading' | 'paused' | 'failed' | 'checking' | 'accepted'
type Event = 'choose' | 'pause' | 'resume' | 'fail' | 'retry' | 'uploaded' | 'accepted' | 'cancel'

/** For each state, the events it takes, and where each one leads. */
const machine: Record<State, Partial<Record<Event, State>>> = {
  choosing: { choose: 'uploading' },
  uploading: { pause: 'paused', fail: 'failed', uploaded: 'checking', cancel: 'choosing' },
  paused: { resume: 'uploading', cancel: 'choosing' },
  failed: { retry: 'uploading', cancel: 'choosing' },
  checking: { accepted: 'accepted' },
  accepted: {},
}

/** Every other event is refused: the state stays as it is. */
export function next(state: State, event: Event): State {
  return machine[state][event] ?? state
}
