// Turns the "YYYY-MM" / "YYYY" dates from data/ into the text shown on the page.
// Used by ExperienceItem.vue and EducationCard.vue. Pure functions: no clock reads
// unless formatDuration is left to default to today.

import type { Year, YearMonth } from '../types'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** Em dash with spaces, as in the mockup: "Jan 2024 — Apr 2026". */
const RANGE_SEPARATOR = ' — '
const NOW_LABEL = 'now'

/** "2024-01" → { year: 2024, month: 1 }. A plain "2017" has no month, so month is undefined. */
function parse(value: YearMonth | Year): { year: number; month?: number } {
  const [yearText, monthText] = value.split('-')
  return {
    year: Number(yearText),
    month: monthText === undefined ? undefined : Number(monthText),
  }
}

/** Today as "YYYY-MM": the end date of a role you still hold. */
function thisMonth(today: Date): YearMonth {
  const month = String(today.getMonth() + 1).padStart(2, '0')
  return `${today.getFullYear()}-${month}` as YearMonth
}

/** "2024-01" → "Jan 2024", "2017" → "2017" */
export function formatDate(value: YearMonth | Year): string {
  const { year, month } = parse(value)
  if (month === undefined) {
    return String(year)
  }
  return `${MONTHS[month - 1]} ${year}`
}

/**
 * ("2026-05")            → "May 2026 — now"
 * ("2024-01", "2026-04") → "Jan 2024 — Apr 2026"
 * ("2017", "2020")       → "2017 — 2020"
 */
export function formatRange(start: YearMonth | Year, end?: YearMonth | Year): string {
  const endText = end === undefined ? NOW_LABEL : formatDate(end)
  return `${formatDate(start)}${RANGE_SEPARATOR}${endText}`
}

/**
 * How long, LinkedIn-style: counts both the first and the last month.
 * ("2022-08", "2026-04") → "3 yrs 9 mos". No end = up to this month.
 * Not shown in the timeline yet; kept for a future stats strip.
 * `today` is a parameter so tests can pass a fixed date.
 */
export function formatDuration(
  start: YearMonth,
  end?: YearMonth,
  today: Date = new Date(),
): string {
  const from = parse(start)
  const to = parse(end ?? thisMonth(today))
  // A YearMonth always has a month, but the parser is shared with Year, so default to January.
  const totalMonths = (to.year - from.year) * 12 + ((to.month ?? 1) - (from.month ?? 1)) + 1

  const years = Math.floor(totalMonths / 12)
  const months = totalMonths % 12
  const parts: string[] = []
  if (years > 0) {
    parts.push(`${years} ${years === 1 ? 'yr' : 'yrs'}`)
  }
  if (months > 0) {
    parts.push(`${months} ${months === 1 ? 'mo' : 'mos'}`)
  }
  // Under a month (or bad data) still reads sensibly instead of an empty string.
  return parts.length > 0 ? parts.join(' ') : '1 mo'
}
