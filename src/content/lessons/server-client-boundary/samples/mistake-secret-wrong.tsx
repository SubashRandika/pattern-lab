'use client'

export function BusTimes() {
  const address = `https://bus.example/harbour?key=${process.env.BUS_KEY}`
  return <iframe title="Next buses" src={address} />
}
