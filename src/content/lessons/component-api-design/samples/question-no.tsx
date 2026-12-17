type ReceiptProps = { total: number; hideTax?: boolean; noTip?: boolean }

export function Receipt({ total, hideTax = true, noTip = false }: ReceiptProps) {
  return (
    <p>
      Total {total}
      {!hideTax && ', with tax'}
      {!noTip && ', plus a tip'}
    </p>
  )
}

export const Dinner = () => <Receipt total={80} noTip={false} />
