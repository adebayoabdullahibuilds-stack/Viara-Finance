import { describe, expect, it } from 'vitest'
import { formatAmount, formatMinorUnitsForInput, parseAmount } from './money'

describe('formatAmount', () => {
  it('omits empty decimal places but keeps meaningful minor units', () => {
    expect(formatAmount(4250000)).toContain('42,500')
    expect(formatAmount(4250000)).not.toContain('.00')
    expect(formatAmount(4250001)).toContain('.01')
  })

  it('parses exact decimal input into integer minor units', () => {
    expect(parseAmount('1250.75')).toBe(125075)
    expect(parseAmount('42')).toBe(4200)
    expect(formatMinorUnitsForInput(125075)).toBe('1250.75')
  })

  it('rejects invalid precision, negative values, and unsafe amounts', () => {
    expect(() => parseAmount('1.234')).toThrow('up to two decimal places')
    expect(() => parseAmount('-1.00')).toThrow('up to two decimal places')
    expect(() => parseAmount('9007199254740992')).toThrow('too large')
  })
})
