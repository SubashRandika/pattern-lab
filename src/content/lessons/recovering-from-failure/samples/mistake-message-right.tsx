import { whatFailed } from './station'

export function Failed({ error, onTryAgain }: { error: unknown; onTryAgain: () => void }) {
  return (
    <div role="alert">
      <p>{whatFailed(error)}</p>
      <button onClick={onTryAgain}>Try again</button>
    </div>
  )
}
