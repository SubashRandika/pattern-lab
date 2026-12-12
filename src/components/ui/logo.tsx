/** The four shapes every lesson is told with. */
export function Logo({ className = 'size-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 26 26" aria-hidden className={className}>
      <rect width="12" height="12" fill="var(--square)" />
      <circle cx="20" cy="6" r="6" fill="var(--circle)" />
      <path d="M6 14l6 11.5H0z" fill="var(--triangle)" />
      <circle cx="20" cy="20" r="4.5" fill="none" stroke="var(--text)" strokeWidth="3" />
    </svg>
  )
}
