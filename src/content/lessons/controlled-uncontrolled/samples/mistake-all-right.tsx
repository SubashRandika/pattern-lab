export function Contact({ send }: { send: (name: string, email: string) => void }) {
  return (
    <form action={(data) => send(String(data.get('name')), String(data.get('email')))}>
      <label>Name <input name="name" /></label>
      <label>Email <input name="email" /></label>
      <button>Send</button>
    </form>
  )
}
