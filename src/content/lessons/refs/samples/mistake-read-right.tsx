export function Form({ send }: { send: (name: string, city: string) => void }) {
  return (
    <form onSubmit={(event) => {
      event.preventDefault()
      const data = new FormData(event.currentTarget)
      send(String(data.get('name')), String(data.get('city')))
    }}>
      <label>Name <input name="name" /></label>
      <label>City <input name="city" /></label>
      <button>Send</button>
    </form>
  )
}
