export function Order({ log }: { log: (value: unknown) => void }) {
  return (
    <form onSubmit={(event) => {
      event.preventDefault()
      const data = new FormData(event.currentTarget)
      log(data.get('pieces'))
      log(data.get('gift'))
    }}>
      <input name="pieces" type="number" defaultValue={3} aria-label="Pieces" />
      <input name="gift" type="checkbox" aria-label="It is a gift" />
      <button>Order</button>
    </form>
  )
}
