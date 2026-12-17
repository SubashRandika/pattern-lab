import { useState } from 'react'
import { MoneyField } from './money-2'

export function TripPage({ onSave }: { onSave: (hotel: number) => void }) {
  const [hotel, setHotel] = useState('')
  return (
    <>
      <MoneyField txt="Hotel" val={hotel} setVal={(event) => setHotel(event.target.value)} />
      <button onClick={() => onSave(Number(hotel))}>Save</button>
    </>
  )
}
