import { QueryClient, QueryClientProvider, queryOptions, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { cancelAppointment, loadDay, type Day } from './appointments'

const dayQuery = (day: Day) => queryOptions({ queryKey: ['day', day], queryFn: () => loadDay(day), staleTime: 30_000 })

function DayHeader({ day }: { day: Day }) {
  const { data, isError } = useQuery(dayQuery(day))
  if (isError) return <h2>{day}: the book cannot be read</h2>
  return <h2>{day}: {data ? `${data.length} appointments` : 'loading…'}</h2>
}

function DayList({ day }: { day: Day }) {
  const client = useQueryClient()
  const { data = [] } = useQuery(dayQuery(day))
  const cancel = useMutation({
    mutationFn: cancelAppointment,
    onSuccess: () => client.invalidateQueries({ queryKey: ['day', day] }),
  })
  return (
    <ul>
      {data.map(({ id, time, pet }) => (
        <li key={id}>{time} {pet} <button type="button" onClick={() => cancel.mutate(id)}>Cancel {pet}</button></li>
      ))}
    </ul>
  )
}

export function PracticeBook() {
  const [client] = useState(() => new QueryClient())
  return (
    <QueryClientProvider client={client}>
      <DayHeader day="Monday" />
      <DayList day="Monday" />
    </QueryClientProvider>
  )
}
