'use client'

const island = new Intl.DateTimeFormat('en-GB', {
  timeStyle: 'short',
  timeZone: 'Atlantic/Canary',
})

export function DoorsOpen({ opens }: { opens: string }) {
  const time = island.format(new Date(opens))

  return <p>The doors open at {time}</p>
}
