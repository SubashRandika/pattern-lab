export function Download({ ask }: { ask: () => void }) {
  return (
    <a href="/photos.zip" onClick={(event) => { event.stopPropagation(); ask() }}>
      Download everything
    </a>
  )
}
