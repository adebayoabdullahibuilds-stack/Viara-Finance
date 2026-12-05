export function formatAmount(amountMinor: number, currency = 'NGN') {
  const formatter = new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency,
    maximumFractionDigits: 2,
  })
  return formatter.format(amountMinor / 100)
}
