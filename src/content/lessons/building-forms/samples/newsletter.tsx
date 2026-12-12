export function Newsletter({ subscribe }: { subscribe: (email: string) => void }) {
  return (
    <form onSubmit={(event) => {
      event.preventDefault()
      subscribe(String(new FormData(event.currentTarget).get('email')))
    }}>
      <label>Email <input name="email" type="email" required /></label>
      <button>Subscribe</button>
    </form>
  )
}
