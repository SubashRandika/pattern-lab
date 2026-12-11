import { useReducer } from 'react'

type SelectState = { isOpen: boolean; chosen: string[] }
type SelectAction = { type: 'toggleMenu' } | { type: 'choose'; item: string }

function selectReducer(state: SelectState, action: SelectAction): SelectState {
  switch (action.type) {
    case 'toggleMenu':
      return { ...state, isOpen: !state.isOpen }
    case 'choose':
      return { isOpen: false, chosen: [action.item] }
  }
}

function useSelect(reducer = selectReducer) {
  const [state, dispatch] = useReducer(reducer, { isOpen: false, chosen: [] })
  return {
    ...state,
    toggleMenu: () => dispatch({ type: 'toggleMenu' }),
    choose: (item: string) => dispatch({ type: 'choose', item }),
  }
}

// This page allows several choices, so its menu stays open.
function manyReducer(state: SelectState, action: SelectAction): SelectState {
  if (action.type !== 'choose') return selectReducer(state, action)
  const others = state.chosen.filter((item) => item !== action.item)
  const wasChosen = others.length < state.chosen.length
  return { isOpen: true, chosen: wasChosen ? others : [...others, action.item] }
}

export function Toppings() {
  const { isOpen, chosen, toggleMenu, choose } = useSelect(manyReducer)
  return (
    <>
      <button aria-expanded={isOpen} onClick={toggleMenu}>{chosen.join(', ') || 'Choose toppings'}</button>
      {isOpen && ['Cheese', 'Olives', 'Basil'].map((item) => (
        <button key={item} aria-pressed={chosen.includes(item)} onClick={() => choose(item)}>{item}</button>
      ))}
    </>
  )
}
