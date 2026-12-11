import { toggleReducer, type ToggleReducer } from './typed-toggle'

export const limitReducer: ToggleReducer = (state, action) => {
  if (action.type === 'toggle' && state.clicks >= 2) {
    return state // the one thing this rule is about
  }
  return toggleReducer(state, action) // everything else, as usual
}
