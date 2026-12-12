export function Email({ send }: { send: (email: string) => void }) {
  return (
    <form onSubmit={(event) => {
      event.preventDefault()
      send(String(new FormData(event.currentTarget).get('email')))
    }}>
      <label>Email <input name="email" type="email" required /></label>
      <button>Send</button>
    </form>
  )
}
