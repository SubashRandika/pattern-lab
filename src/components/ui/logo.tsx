/** A parent node composing two children: a component tree that reads as a P-like bracket. */
export function Logo({ className = 'size-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden className={className}>
      <path d="M9 25V9h9l6 6-6 6H9" stroke="var(--accent)" strokeWidth="2.25" strokeLinejoin="round" />
      <circle cx="9" cy="9" r="4" fill="var(--accent)" />
      <circle cx="24" cy="15" r="4" fill="var(--violet)" />
      <circle cx="9" cy="25" r="3" fill="var(--bg)" stroke="var(--accent)" strokeWidth="2" />
    </svg>
  )
}
