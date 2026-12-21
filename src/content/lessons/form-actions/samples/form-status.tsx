import { useFormStatus } from 'react-dom'

/** One status line for any form of the product. It reads what is being sent from the form around it. */
export function FormStatus({ field, sending }: { field: string; sending: (value: string) => string }) {
  const { pending, data } = useFormStatus()
  return <p role="status">{pending && data ? sending(String(data.get(field))) : ''}</p>
}
