'use client'

export function Countdown({ opens }: { opens: string }) {
  if (typeof window === 'undefined') return <p>Opens tonight</p>

  const left = new Date(opens).getTime() - Date.now()
  const hours = Math.ceil(left / 3_600_000)

  return <p>Opens in {hours} hours</p>
}
