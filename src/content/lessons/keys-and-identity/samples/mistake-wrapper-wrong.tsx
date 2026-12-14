import { guests } from './guests-data'

export function GuestTable() {
  return (
    <table>
      <tbody>
        {guests.map((guest) => (
          <div key={guest.id}>
            <tr><th scope="row">{guest.name}</th></tr>
            <tr><td>Table 4, no allergies</td></tr>
          </div>
        ))}
      </tbody>
    </table>
  )
}
