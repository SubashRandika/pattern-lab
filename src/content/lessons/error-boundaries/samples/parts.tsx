import { describeVan, suggestionsFor, type Parcel } from './parcels'

export function Status({ parcel }: { parcel: Parcel }) {
  return <p>{parcel.status}, {parcel.window}</p>
}

export function VanMap({ parcel }: { parcel: Parcel }) {
  return <figure aria-label="Van">{describeVan(parcel.van)}</figure>
}

export function Suggestions({ parcel }: { parcel: Parcel }) {
  const { items } = suggestionsFor(parcel.id)
  return (
    <section aria-label="Suggestions">
      <h2>You might also like</h2>
      <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
    </section>
  )
}
