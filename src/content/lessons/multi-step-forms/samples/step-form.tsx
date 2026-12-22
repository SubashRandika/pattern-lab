import { useEffect, useRef, type ReactNode } from 'react'

type Props = { title: string; focus: boolean; onBack?: () => void; onNext: () => void; next?: string; children: ReactNode }

/** One step: a form of its own, so the browser checks only its fields, and Enter means Next. */
export function StepForm({ title, focus, onBack, onNext, next = 'Next', children }: Props) {
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    if (focus) heading.current?.focus()
  }, [focus])

  return (
    <form onSubmit={(e) => { e.preventDefault(); onNext() }}>
      {onBack && <button type="button" onClick={onBack}>Back</button>}
      <h2 tabIndex={-1} ref={heading}>{title}</h2>
      {children}
      <button>{next}</button>
    </form>
  )
}
