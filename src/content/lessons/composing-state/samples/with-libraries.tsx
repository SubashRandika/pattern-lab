import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { create } from 'zustand'
import { addHours, loadWeek } from './api'

type Running = { project: string; minutes: number } | null

// The timer: a store, made with Zustand.
export const useTimer = create<{ running: Running; start: (project: string) => void; clear: () => void }>((set) => ({
  running: null,
  start: (project) => set({ running: { project, minutes: 0 } }),
  clear: () => set({ running: null }),
}))

// The server’s copy of the week: a query, kept by TanStack Query.
const useWeek = () => useQuery({ queryKey: ['week'], queryFn: loadWeek })

/** Worked out from both, never kept. */
export function useWeekTotal() {
  const { data = [] } = useWeek()
  const running = useTimer((state) => state.running?.minutes ?? 0)
  return data.reduce((sum, entry) => sum + entry.minutes, 0) + running
}

export function Header() {
  const running = useTimer((state) => state.running)
  const start = useTimer((state) => state.start)
  const clear = useTimer((state) => state.clear)
  const client = useQueryClient()
  const stop = useMutation({
    mutationFn: (hours: { project: string; minutes: number }) => addHours(hours.project, hours.minutes),
    onSuccess: async () => {
      await client.invalidateQueries({ queryKey: ['week'] })
      clear()
    },
  })
  if (!running) return <div><button onClick={() => start('Website')}>Start Website</button></div>
  return (
    <div>
      {running.project}: {running.minutes} min{' '}
      {stop.isPending ? 'Saving…' : <button onClick={() => stop.mutate(running)}>Stop</button>}
    </div>
  )
}

export function Total() {
  return <p>This week: {useWeekTotal()} min</p>
}
