'use client'

export function DoorsOpen({ opens }: { opens: string }) {
  const time = new Date(opens).toLocaleTimeString()

  return <p>The doors open at {time}</p>
}
