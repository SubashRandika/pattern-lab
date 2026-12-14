import { createContext, use, useCallback, useState, type ReactNode } from 'react'

const NotifyContext = createContext<(text: string) => void>(() => {})
const ToastsContext = createContext<string[]>([])

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<string[]>([])
  const notify = useCallback((text: string) => setToasts((current) => [...current, text]), [])
  return (
    <NotifyContext value={notify}>
      <ToastsContext value={toasts}>
        {children}
        <ToastList />
      </ToastsContext>
    </NotifyContext>
  )
}

function ToastList() {
  const toasts = use(ToastsContext)
  return <ul aria-live="polite">{toasts.map((text, i) => <li key={i}>{text}</li>)}</ul>
}

export function SaveButton() {
  const notify = use(NotifyContext)
  return <button onClick={() => notify('Saved')}>Save</button>
}
