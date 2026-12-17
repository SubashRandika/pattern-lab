import { Combobox, Input, List, Option } from './combobox'

const classes = ['Economy', 'Business', 'First']

export function TravelClass({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <Combobox options={classes} text={value} onTextChange={onChange}>
      <label>Class <Input readOnly /></label>
      <List aria-label="Classes">{classes.map((name, i) => <Option key={name} index={i}>{name}</Option>)}</List>
    </Combobox>
  )
}
