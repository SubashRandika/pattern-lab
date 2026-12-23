'use client'

export function Visit({ name }: { name: string }) {
  const greeting = `Welcome, ${name}`
  const width = globalThis.innerWidth ?? 0
  const seats = name.length > 0 ? 2 : 1
  const layout = width > 800 ? 'All domes' : 'Main dome'

  return <p>{greeting}. {layout}, {seats} seats</p>
}
