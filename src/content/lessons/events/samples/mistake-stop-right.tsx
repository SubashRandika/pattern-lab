export function Download({ ask }: { ask: () => void }) {
  return (
    <a href="/photos.zip" onClick={(event) => { event.preventDefault(); ask() }}>
      Download everything
    </a>
  )
}
