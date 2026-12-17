type DateFieldProps = { label: string; hasError?: boolean }

export function DateField({ label, hasError = false }: DateFieldProps) {
  return <label className={hasError ? 'field red' : 'field'}>{label} <input type="date" /></label>
}

export const Arrival = () => <DateField label="Arrival" hasError />
