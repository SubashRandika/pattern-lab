export type State = { playing: boolean; song: number }
export type Action = { type: 'paused' } | { type: 'skipped' }

/** The page sends “paused” whenever you switch to another tab. */
export function playerReducer(state: State, action: Action): State {
  switch (action.type) {
    case 'paused':
      if (state.playing) return { ...state, playing: false }
    case 'skipped':
      return { ...state, song: state.song + 1 }
  }
}
