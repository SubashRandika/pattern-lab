import type { ComponentType } from 'react'

// Saved on 400 pages.
export const saved = { id: 'b', kind: 'quote', important: true, text: 'I was tired of grey.' }

const Quote = ({ text, important }: { text: string; important: boolean }) => <blockquote className={important ? 'mt-8 blue' : 'mt-4'}>{text}</blockquote>
const kinds: Record<string, ComponentType<typeof saved>> = { quote: Quote }

export function Block() {
  const Part = kinds[saved.kind]!
  return <Part {...saved} />
}
