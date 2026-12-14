import { Fragment } from 'react'
import { guests } from './guests-data'

export function GuestTable() {
  return (
    <table>
      <tbody>
        {guests.map((guest) => (
          <Fragment key={guest.id}>
            <tr><th scope="row">{guest.name}</th></tr>
            <tr><td>Table 4, no allergies</td></tr>
          </Fragment>
        ))}
      </tbody>
    </table>
  )
}
