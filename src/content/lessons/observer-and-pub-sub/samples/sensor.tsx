import { trainPassed } from './track-events'

/** We have no real track, so a button plays the train. */
export function Sensor({ train }: { train: string }) {
  return (
    <button onClick={() => trainPassed.tell({ train })}>
      {train} passes
    </button>
  )
}
