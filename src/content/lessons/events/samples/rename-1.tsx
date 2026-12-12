export function Rename({ close }: { close: () => void }) {
  return (
    <div className="overlay" onClick={close}>
      <section>
        <label>Title <input name="title" /></label>
      </section>
    </div>
  )
}
