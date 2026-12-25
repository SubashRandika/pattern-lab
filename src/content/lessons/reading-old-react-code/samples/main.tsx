import { createRoot } from 'react-dom/client'
import { CurrencyContext } from './currency'
import { OfferForm } from './offer-form'

const box = document.getElementById('offer')

if (box) {
  createRoot(box).render(
    <CurrencyContext value="CHF">
      <OfferForm key="Blue Swan" stamp="Blue Swan" price={40} />
    </CurrencyContext>,
  )
}
