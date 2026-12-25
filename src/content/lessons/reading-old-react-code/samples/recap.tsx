import { use, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import { CurrencyContext } from './currency'

// Was: Search.defaultProps = { label: 'Stamp' }
export function Search({ label = 'Stamp' }: { label?: string }) {
  // Was: static contextTypes = { currency: … }
  const currency = use(CurrencyContext)
  // Was: ref="field", and this.refs.field
  const field = useRef<HTMLInputElement>(null)
  return (
    <p>
      <input ref={field} aria-label={label} />
      <button onClick={() => field.current?.focus()}>Search</button>
      Prices in {currency}
    </p>
  )
}

// Was: ReactDOM.render(<Search />, box)
export function start(box: Element) {
  createRoot(box).render(<Search />)
}
