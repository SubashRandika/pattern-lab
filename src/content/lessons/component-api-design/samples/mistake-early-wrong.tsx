import type { ComponentProps, CSSProperties, ReactNode } from 'react'

type NoteFieldProps = {
  label: string
  labelProps?: ComponentProps<'label'>; inputProps?: ComponentProps<'textarea'>; boxStyle?: CSSProperties
  before?: ReactNode; after?: ReactNode; renderLabel?: (label: string) => ReactNode
}

// Two pages use it, with a label and a name.
export function NoteField({ label, labelProps, inputProps, boxStyle, before, after, renderLabel }: NoteFieldProps) {
  return (
    <div style={boxStyle}>
      {before}
      <label {...labelProps}>{renderLabel ? renderLabel(label) : label} <textarea {...inputProps} /></label>
      {after}
    </div>
  )
}

export const TripNote = () => <NoteField label="Reason" inputProps={{ name: 'reason' }} />
