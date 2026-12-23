'use client'

export function Countdown({ opens }: { opens: string }) {
  const left = new Date(opens).getTime() - Date.now()
  const hours = Math.ceil(left / 3_600_000)

  return <p suppressHydrationWarning>Opens in {hours} hours</p>
}
