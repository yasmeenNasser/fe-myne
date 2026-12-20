/**
 * A month written as "YYYY-MM", e.g. "2024-01".
 * One format everywhere = easy to sort and to turn into "Jan 2024" later.
 */
export type YearMonth = `${number}-${number}`

export type WorkMode = 'onsite' | 'hybrid' | 'remote'

/** One job title you held, with its own dates. */
export interface Role {
  title: string
  start: YearMonth
  /** Leave out while you still hold the role → shown as "Present". */
  end?: YearMonth
  /** 1–3 short lines about what you did. Empty is fine for now. */
  highlights: string[]
}

/**
 * One company. A company can hold several roles,
 * so CIBC shows as one block with your growth inside it.
 */
export interface Experience {
  /** Stable key for v-for, e.g. "experian". */
  id: string
  company: string
  workMode?: WorkMode
  /** Newest role first. */
  roles: Role[]
}
