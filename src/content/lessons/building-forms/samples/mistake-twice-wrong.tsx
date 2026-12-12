export function Pay({ pay }: { pay: () => Promise<void> }) {
  return (
    <form onSubmit={(event) => { event.preventDefault(); void pay() }}>
      <button>Pay 20 euros</button>
    </form>
  )
}
