import { useSyncExternalStore } from 'react'

const clock = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit', minute: '2-digit', timeZone: 'Europe/London',
})

function subscribe(check: () => void) {
  const timer = setInterval(check, 1000)
  return () => clearInterval(timer)
}

/** The time at the zoo, such as '13:45'. Empty on the server, and in the first render there. */
export function useZooTime() {
  return useSyncExternalStore(subscribe, () => clock.format(new Date()), () => '')
}
