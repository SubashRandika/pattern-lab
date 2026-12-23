'use client'

export function ShareHut({ name }: { name: string }) {
  const share = () => {
    const address = window.location.href
    return navigator.share({ title: name, url: address })
  }
  return <button onClick={share}>Share {name}</button>
}
