// Small date helpers with no side effects (they never read the clock unless you let them default).
// Used by features/home/statsContent.ts to work out "years in tech".

/**
 * Whole years between `start` and `today`, rounded down, like working out someone's age.
 * Counts a year only once its anniversary has been reached: from 1 Aug 2022,
 * 31 Jul 2026 is still 3 years and 1 Aug 2026 is 4.
 *
 * `today` is a parameter (defaulting to now) so tests can pass a fixed date
 * instead of depending on the day they happen to run.
 * Returns 0 if `today` is before `start`, so we never show a negative number.
 */
export function yearsSince(start: Date, today: Date = new Date()): number {
  let years = today.getFullYear() - start.getFullYear()

  // Has this year's anniversary happened yet? If not, the last year isn't complete.
  const monthDifference = today.getMonth() - start.getMonth()
  const anniversaryNotReached =
    monthDifference < 0 || (monthDifference === 0 && today.getDate() < start.getDate())
  if (anniversaryNotReached) {
    years -= 1
  }

  return Math.max(0, years)
}
