// Version 2. Most new customers are in the United States.
export function Price({ value, currency = 'USD' }: { value: number; currency?: string }) {
  return <span>{value.toLocaleString('en', { style: 'currency', currency })}</span>
}

// Written for version 1, when the default was EUR. Nobody has opened this file since.
export const HotelBill = () => <Price value={240} />
