import { toggleReducer, type ToggleReducer } from './typed-toggle'

// At most two clicks. But why has the Reset button stopped working?
export const limitReducer: ToggleReducer = (state, action) => {
  if (action.type === 'toggle' && state.clicks < 2) {
    return toggleReducer(state, action)
  }
  return state
}
