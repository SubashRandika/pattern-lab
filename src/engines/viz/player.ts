export const speeds = [0.5, 1, 2] as const
export type Speed = (typeof speeds)[number]

export type PlayerState = {
  count: number
  step: number
  playing: boolean
  speed: Speed
  /** Changes when a step should animate from its beginning again. */
  run: number
  seen: readonly number[]
  /** Every step has been on screen at least once. */
  finished: boolean
}

export type PlayerAction =
  | { type: 'play' | 'pause' | 'next' | 'previous' | 'reset' | 'replay' | 'tick' }
  | { type: 'go'; step: number }
  | { type: 'speed'; speed: Speed }

export const startPlayer = (count: number): PlayerState => ({ count, step: 0, playing: false, speed: 1, run: 0, seen: [0], finished: count === 1 })

function moveTo(state: PlayerState, target: number, playing: boolean): PlayerState {
  const step = Math.min(Math.max(target, 0), state.count - 1)
  const seen = state.seen.includes(step) ? state.seen : [...state.seen, step]
  return { ...state, step, playing, seen, finished: seen.length === state.count, run: state.run + 1 }
}

export function reduce(state: PlayerState, action: PlayerAction): PlayerState {
  const last = state.count - 1
  switch (action.type) {
    case 'play':
      return state.step === last ? moveTo(state, 0, true) : { ...state, playing: true }
    case 'pause':
      return { ...state, playing: false }
    case 'next':
      return state.step === last ? { ...state, playing: false } : moveTo(state, state.step + 1, false)
    case 'previous':
      return state.step === 0 ? { ...state, playing: false } : moveTo(state, state.step - 1, false)
    case 'go':
      return moveTo(state, action.step, false)
    case 'tick':
      return state.playing ? moveTo(state, state.step + 1, state.step + 1 < last) : state
    case 'reset':
      return moveTo(state, 0, false)
    case 'replay':
      return moveTo(state, 0, true)
    case 'speed':
      return { ...state, speed: action.speed }
  }
}

/** How long a step stays on screen while playing, in milliseconds: long enough to read its caption. */
export function stepTime(caption: string, speed: Speed): number {
  const words = caption.trim().split(/\s+/).length
  return Math.max(3000, 1500 + words * 260) / speed
}
