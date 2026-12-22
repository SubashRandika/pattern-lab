import type { Submission } from './submission'

function describe(state: Submission): string {
  switch (state.name) {
    case 'choosing': return 'Choose the film you want to send.'
    case 'uploading': return `Sending ${state.film}: ${state.sent}%`
    case 'paused': return `Paused at ${state.sent}%`
    case 'failed': return `${state.error} Try ${state.tries} of 3.`
    case 'checking': return 'The festival is checking your film.'
    case 'accepted': return `${state.film} is in the festival.`
  }
}

export function StatusLine({ state }: { state: Submission }) {
  return <p role="status">{describe(state)}</p>
}
