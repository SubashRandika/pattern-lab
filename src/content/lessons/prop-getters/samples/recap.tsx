import { type HTMLAttributes, useId, useState } from 'react'

const callAll = <E extends { defaultPrevented: boolean }>(page: ((event: E) => void) | undefined, own: () => void) =>
  (event: E) => { page?.(event); if (!event.defaultPrevented) own() }

export function useTooltip() {
  const [open, setOpen] = useState(false)
  const id = useId()
  const getTriggerProps = ({ onFocus, onBlur, ...props }: HTMLAttributes<HTMLElement> = {}) => ({
    ...props,
    'aria-describedby': [props['aria-describedby'], id].filter(Boolean).join(' '),
    onFocus: callAll(onFocus, () => setOpen(true)),
    onBlur: callAll(onBlur, () => setOpen(false)),
  })
  return { getTriggerProps, getTooltipProps: () => ({ id, role: 'tooltip', hidden: !open }) }
}

export function CropButton({ onFocus }: { onFocus: () => void }) {
  const { getTriggerProps, getTooltipProps } = useTooltip()
  return <><button {...getTriggerProps({ onFocus })}>Crop</button><span {...getTooltipProps()}>Cut off the edges</span></>
}
