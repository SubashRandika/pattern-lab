/** Connects to a match. `onGoal` is called at every goal. Returns a function that ends the connection. */
export type Connect = (match: string, onGoal: () => void) => () => void
