import { ErrorBoundary } from './error-boundary'

function Ticker() { return <p>Markets are calm.</p> }
function Article() { return <p>The bridge reopens on Monday.</p> }
function Reviews(): never { throw new Error('Reviews are down') }

export function NewsPage() {
  return (
    <>
      <ErrorBoundary fallback={<p>The ticker is not available.</p>}>
        <Ticker />
      </ErrorBoundary>
      <Article />
      <Reviews />
    </>
  )
}
