import { useFlash } from './use-flash'

export function Form() {
  const { on, flash } = useFlash(2000)
  return <><button onClick={flash}>Save</button> <span>{on && 'Your changes are saved.'}</span></>
}
