import { toggleReducer, useToggle, type ToggleReducer } from './typed-toggle'

// Every page in the product writes this same rule.
const startOnReducer: ToggleReducer = (state, action) =>
  action.type === 'reset' ? { on: true, clicks: 0 } : toggleReducer(state, action)

export const usePageToggle = () => useToggle(startOnReducer)
