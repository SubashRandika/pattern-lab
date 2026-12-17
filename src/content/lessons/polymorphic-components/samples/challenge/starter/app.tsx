import { Pill } from './pill'

// The date should be a <time> with a dateTime, and the filter needs aria-pressed.
// Neither is possible yet. Give Pill an `as` prop, and use it here.
export function App() {
  return (
    <>
      <h2>The Blue Notes</h2>
      <p>
        <Pill tone="strong">Friday 8 January</Pill> <Pill href="#jazz">Jazz</Pill>
      </p>
      <p>Show only: <Pill onClick={() => console.log('Jazz only')}>Jazz</Pill></p>
    </>
  )
}
