export function Barrier({ trackTaken }: { trackTaken: boolean }) {
  return <p>The barrier is {trackTaken ? 'closed' : 'open'}</p>
}
