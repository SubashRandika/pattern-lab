import { ErrorBoundary } from './error-boundary'

function RememberButton({ id }: { id: string }) {
  return <button onClick={() => localStorage.setItem('parcel', id)}>Remember this parcel</button>
}

export function Remember({ id }: { id: string }) {
  return (
    <ErrorBoundary fallback={<p>This parcel could not be remembered.</p>}>
      <RememberButton id={id} />
    </ErrorBoundary>
  )
}
