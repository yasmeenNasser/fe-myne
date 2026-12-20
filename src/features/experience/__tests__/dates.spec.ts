import { describe, expect, it } from 'vitest'
import { formatDate, formatDuration, formatRange } from '../utils/dates'

describe('formatDate', () => {
  it('turns a year-month into a short month name and year', () => {
    expect(formatDate('2024-01')).toBe('Jan 2024')
    expect(formatDate('2026-12')).toBe('Dec 2026')
  })

  it('leaves a plain year as it is', () => {
    expect(formatDate('2017')).toBe('2017')
  })
})

describe('formatRange', () => {
  it('shows a role with no end date as "now"', () => {
    expect(formatRange('2026-05')).toBe('May 2026 — now')
  })

  it('joins start and end with an em dash', () => {
    expect(formatRange('2024-01', '2026-04')).toBe('Jan 2024 — Apr 2026')
    expect(formatRange('2017', '2020')).toBe('2017 — 2020')
  })
})

describe('formatDuration', () => {
  it('counts both the first and the last month, like LinkedIn', () => {
    expect(formatDuration('2022-08', '2026-04')).toBe('3 yrs 9 mos')
  })

  it('uses singular words for one year or one month', () => {
    expect(formatDuration('2023-02', '2024-02')).toBe('1 yr 1 mo')
  })

  it('leaves out the months when it is a whole number of years', () => {
    expect(formatDuration('2024-01', '2025-12')).toBe('2 yrs')
  })

  it('counts up to this month when there is no end date', () => {
    // Local time, month index 11 = December.
    expect(formatDuration('2026-05', undefined, new Date(2026, 11, 20))).toBe('8 mos')
  })
})
