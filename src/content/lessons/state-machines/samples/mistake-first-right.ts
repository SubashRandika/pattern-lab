type State = 'uploading' | 'checking' | 'accepted' | 'withdrawn'
type Event = 'uploaded' | 'accepted' | 'withdraw'

const machine: Record<State, Partial<Record<Event, State>>> = {
  uploading: { uploaded: 'checking', withdraw: 'withdrawn' },
  checking: { accepted: 'accepted', withdraw: 'withdrawn' },
  accepted: {},
  withdrawn: {},
}

export const entry = (state: State, event: Event): State => machine[state][event] ?? state
