export function formatAmount(amountMinor: number, currency = 'NGN') {
  const formatter = new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency,
    maximumFractionDigits: 2,
    minimumFractionDigits: 0,
  })
  return formatter.format(amountMinor / 100)
}

export function parseAmount(amount: string) {
  const match = /^\d+(?:\.(\d{1,2}))?$/.exec(amount.trim())
  if (!match) {
    throw new Error('Enter an amount with up to two decimal places.')
  }

  const [whole, fraction = ''] = amount.trim().split('.')
  const wholeValue = Number(whole)
  const fractionValue = Number(fraction.padEnd(2, '0'))
  const amountMinor = wholeValue * 100 + fractionValue

  if (!Number.isSafeInteger(amountMinor)) {
    throw new Error('That amount is too large.')
  }
  return amountMinor
}

export function formatMinorUnitsForInput(amountMinor: number) {
  if (!Number.isSafeInteger(amountMinor) || amountMinor < 0) {
    throw new Error('Amount must be a non-negative whole number of minor units.')
  }

  const whole = Math.trunc(amountMinor / 100).toString()
  const fraction = amountMinor % 100
  return fraction === 0 ? whole : `${whole}.${fraction.toString().padStart(2, '0')}`
}
