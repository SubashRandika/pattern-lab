'use client'

import { preconnect, preinit } from 'react-dom'

export function CheckoutButton({ onCheckout }: { onCheckout: () => void }) {
  function warmUp() {
    preconnect('https://pay.example.com')
    preinit('https://pay.example.com/sdk.js', { as: 'script' })
  }
  return <button onPointerEnter={warmUp} onFocus={warmUp} onClick={onCheckout}>Checkout</button>
}
