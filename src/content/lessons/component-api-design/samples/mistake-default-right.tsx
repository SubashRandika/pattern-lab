// Version 2. The default stays, and a page that needs dollars says so.
export function Price({ value, currency = 'EUR' }: { value: number; currency?: string }) {
  return <span>{value.toLocaleString('en', { style: 'currency', currency })}</span>
}

export const HotelBill = () => <Price value={240} />
export const NewYorkBill = () => <Price value={240} currency="USD" />
