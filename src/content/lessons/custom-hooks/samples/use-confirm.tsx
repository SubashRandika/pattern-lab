import { useFlash } from './use-flash'

/** The first click asks. A second one, within three seconds, does it. */
export function useConfirm(action: () => void) {
  const { on, flash } = useFlash(3000)
  return { asking: on, click: on ? action : flash }
}

export function DeleteButton({ remove }: { remove: () => void }) {
  const { asking, click } = useConfirm(remove)
  return <button onClick={click}>{asking ? 'Really delete?' : 'Delete'}</button>
}
