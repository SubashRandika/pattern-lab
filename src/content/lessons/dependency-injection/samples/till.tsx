import { useWeight } from './scale-context'

const perKilo = 24

export function Till() {
  const grams = useWeight()

  return (
    <section>
      <h2>Mountain cheese</h2>
      <p>{grams} g</p>
      <p>€{((grams * perKilo) / 1000).toFixed(2)}</p>
    </section>
  )
}

/** The small screen that the customer sees. */
export function CustomerScreen() {
  const grams = useWeight()
  return <p>You get {grams} g</p>
}
