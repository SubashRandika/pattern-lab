import type { ComponentType } from 'react'

type Label = { label: string }

function withShop(Inner: ComponentType<Label>) {
  return function WithShop(props: object) {
    return <Inner {...props} label="Costumes" />
  }
}

function withSale(Inner: ComponentType<Label>) {
  return function WithSale(props: object) {
    return <Inner {...props} label="Sale" />
  }
}

function Sign({ label }: Label) {
  return <b>{label}</b>
}

export const ShopSign = withShop(withSale(Sign))
