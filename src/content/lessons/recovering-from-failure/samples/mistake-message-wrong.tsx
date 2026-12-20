export function Failed({ onTryAgain }: { error: unknown; onTryAgain: () => void }) {
  return (
    <div role="alert">
      <p>Something went wrong.</p>
      <button onClick={onTryAgain}>Try again</button>
    </div>
  )
}
