let online = navigator.onLine

window.addEventListener('online', () => { online = true })
window.addEventListener('offline', () => { online = false })

export function useOnline(): boolean {
  return online
}
