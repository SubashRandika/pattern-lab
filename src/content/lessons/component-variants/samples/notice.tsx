import type { ReactNode } from 'react'

const tones = {
  info: { look: 'notice tone-info', word: 'Good to know', role: undefined },
  problem: { look: 'notice tone-problem', word: 'Problem', role: 'alert' },
}

type Props = { tone?: keyof typeof tones; children: ReactNode }

export function Notice({ tone = 'info', children }: Props) {
  const { look, word, role } = tones[tone]
  return <p className={look} role={role}><strong>{word}:</strong> {children}</p>
}
