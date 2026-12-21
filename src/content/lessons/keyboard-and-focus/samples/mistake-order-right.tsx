export function Page({ onAdd }: { onAdd: () => void }) {
  return (
    <div>
      <nav aria-label="Boards">
        <a href="#team">Team board</a> <a href="#mine">My board</a>
      </nav>
      <h1>Team board</h1>
      {/* The order of the page is the order of the Tab key. */}
      <button type="button" onClick={onAdd}>Add a card</button>
      <button type="button">Only mine</button>
    </div>
  )
}
