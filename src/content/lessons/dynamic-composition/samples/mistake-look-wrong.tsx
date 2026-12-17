import type { ComponentType } from 'react'

// Saved on 400 pages.
export const saved = { id: 'b', component: 'BigBlueQuote', className: 'mt-8 blue', text: 'I was tired of grey.' }

const BigBlueQuote = ({ text, className }: { text: string; className: string }) => <blockquote className={className}>{text}</blockquote>
const components: Record<string, ComponentType<typeof saved>> = { BigBlueQuote }

export function Block() {
  const Part = components[saved.component]!
  return <Part {...saved} />
}
