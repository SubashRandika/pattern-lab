import { createBus } from './create-bus'

export const signedOut = createBus<void>()

// Not a component and not a hook, so it cannot set state.
export async function get(url: string) {
  const answer = await fetch(url)
  if (answer.status === 401) signedOut.tell()
  return answer
}
