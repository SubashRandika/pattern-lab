export function AddressForm({ save }: { save: (city: string) => void }) {
  return (
    <form action={(data) => save(String(data.get('city')))}>
      <label>City <input name="city" defaultValue="Colombo" /></label>
      <button>Save</button>
    </form>
  )
}
