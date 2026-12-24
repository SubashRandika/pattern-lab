import type { ComponentProps } from 'react'

const tones = {
  plain: 'tone-plain', main: 'tone-main', danger: 'tone-danger',
  checkout: 'tone-main at-the-bottom', priceList: 'tone-plain on-the-right',
  helpPage: 'tone-plain on-the-right wide',
}

export const Button = ({ tone, ...rest }: ComponentProps<'button'> & { tone: keyof typeof tones }) =>
  <button type="button" {...rest} className={`button ${tones[tone]}`} />

export const Checkout = () => <Button tone="checkout">Pay</Button>
