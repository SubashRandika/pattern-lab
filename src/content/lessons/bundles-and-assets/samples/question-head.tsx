import { preload } from 'react-dom'

function Hero() {
  preload('/photos/red-shoes.jpg', { as: 'image' })
  return <title>Red running shoes</title>
}

export function Page() {
  return (
    <>
      <Hero />
      <Hero />
    </>
  )
}
