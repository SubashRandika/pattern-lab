'use client'

export function ShareHut({ name }: { name: string }) {
  const address = window.location.href
  const share = () => navigator.share({ title: name, url: address })
  return <button onClick={share}>Share {name}</button>
}
