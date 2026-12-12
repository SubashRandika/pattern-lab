export function Contact({ send }: { send: (data: Record<string, unknown>) => void }) {
  return (
    <form onSubmit={(event) => { event.preventDefault(); send(Object.fromEntries(new FormData(event.currentTarget))) }}>
      <label>Name <input name="name" /></label>
      <label>Phone <input name="phone" type="tel" /></label>
      <button>Send</button>
    </form>
  )
}
