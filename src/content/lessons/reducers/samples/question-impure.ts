type Timer = { running: boolean; startedAt: number | null }
type Action = { type: 'started' } | { type: 'stopped' }

export function timerReducer(timer: Timer, action: Action): Timer {
  switch (action.type) {
    case 'started':
      return { running: true, startedAt: Date.now() }
    case 'stopped':
      return { ...timer, running: false }
  }
}
