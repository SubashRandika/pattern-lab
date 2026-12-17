import type { ComponentProps } from 'react'
import { useCombobox } from './combobox'

/** What a page may use to choose a look. */
type OptionState = { active: boolean }
type OptionProps = Omit<ComponentProps<'li'>, 'className'> & {
  index: number
  className?: string | ((state: OptionState) => string)
}

export function Option({ index, className, ...rest }: OptionProps) {
  const { id, active, choose } = useCombobox()
  const state: OptionState = { active: index === active }
  const classes = typeof className === 'function' ? className(state) : className
  return <li {...rest} id={`${id}-${index}`} role="option" aria-selected={state.active} className={classes} onClick={() => choose(index)} />
}

export const CityOption = ({ index, name }: { index: number; name: string }) => (
  <Option index={index} className={({ active }) => (active ? 'city chosen' : 'city')}>{name}</Option>
)
