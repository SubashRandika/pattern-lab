import { connection } from 'next/server'

// Stands in for the resort's database, with the time that each question takes.
const after = (ms: number) => new Promise((done) => setTimeout(done, ms))

const lifts: Record<string, string[]> = {
  'larch-valley': ['Gondola', 'Ridge chair', 'Children’s lift', 'Glacier bar'],
}

export async function findResort(slug: string) {
  await after(10)
  return slug === 'larch-valley' ? { slug, name: 'Larch Valley' } : null
}

export async function getLifts(slug: string) {
  await connection() // New for each visit
  await after(500)
  return lifts[slug] ?? []
}

export async function getSnow(slug: string) {
  await connection()
  await after(1500)
  if (slug === 'broken') throw new Error('The weather station does not answer')
  return [{ place: 'Summit', cm: 140 }, { place: 'Village', cm: 35 }]
}
