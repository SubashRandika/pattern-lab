import { ErrorBoundary } from './error-boundary'

export function ReviewList({ reviews }: { reviews?: string[] }) {
  const count = `${reviews?.length ?? 0} reviews`
  const items = reviews!.map((text) => <li key={text}>{text}</li>)
  return (
    <ErrorBoundary fallback={<p>Reviews are not available.</p>}>
      <h2>{count}</h2>
      <ul>{items}</ul>
    </ErrorBoundary>
  )
}
