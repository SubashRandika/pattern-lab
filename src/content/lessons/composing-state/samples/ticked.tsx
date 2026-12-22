import { createContext, use, useReducer, type Dispatch, type ReactNode } from 'react'

// Which entries are ticked: state of the week page, shared by its parts, gone when it closes.
type Ticked = ReadonlySet<number>
type Action = { type: 'tick'; id: number } | { type: 'clear' }

function ticked(state: Ticked, action: Action): Ticked {
  if (action.type === 'clear') return new Set()
  const next = new Set(state)
  if (!next.delete(action.id)) next.add(action.id)
  return next
}

const TickedContext = createContext<Ticked>(new Set())
const TickContext = createContext<Dispatch<Action>>(() => {})

export function TickedProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(ticked, new Set<number>())
  return (
    <TickedContext value={state}>
      <TickContext value={dispatch}>{children}</TickContext>
    </TickedContext>
  )
}

export const useTicked = () => use(TickedContext)
export const useTick = () => use(TickContext)
