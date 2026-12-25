import { use, useState } from 'react'
import { CurrencyContext } from './currency'

type Props = { stamp: string; price: number }

/** Give it the stamp as its `key`. A new stamp then starts a new offer. */
export function OfferForm({ stamp, price }: Props) {
  const currency = use(CurrencyContext)
  const [offer, setOffer] = useState(price)
  return (
    <label>
      Your offer for {stamp}, in {currency}
      <input
        type="number"
        value={offer}
        onChange={(event) => setOffer(+event.target.value)}
      />
    </label>
  )
}
