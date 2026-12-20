import { describe, expect, it } from 'vitest'
import { yearsSince } from '../date'

// Dates are built with new Date(year, monthIndex, day): local time, months count from 0
// (so 7 = August). A string like '2022-08-01' would be read as UTC midnight, which can
// land on the previous day in some time zones and make these tests flaky.
const START = new Date(2022, 7, 1) // 1 Aug 2022

describe('yearsSince', () => {
  it('does not count a year until its anniversary', () => {
    expect(yearsSince(START, new Date(2026, 6, 31))).toBe(3) // 31 Jul 2026
  })

  it('counts the year on the anniversary itself', () => {
    expect(yearsSince(START, new Date(2026, 7, 1))).toBe(4) // 1 Aug 2026
  })

  it('rounds down part-way through a year', () => {
    expect(yearsSince(START, new Date(2027, 11, 20))).toBe(5) // 20 Dec 2027
  })

  it('is 0 on the start day and never negative before it', () => {
    expect(yearsSince(START, START)).toBe(0)
    expect(yearsSince(START, new Date(2021, 0, 1))).toBe(0)
  })
})
