// Shapes of the Experience section's content. The data files in data/ fill them in;
// the components in components/ only read them.

/**
 * A month written as "YYYY-MM", e.g. "2024-01".
 * One format everywhere = easy to sort and to turn into "Jan 2024" later.
 */
export type YearMonth = `${number}-${number}`

/** A year on its own, e.g. "2017", for when only the year is known (like the diploma). */
export type Year = `${number}`

export type WorkMode = 'onsite' | 'hybrid' | 'remote'

/** One job title you held, with its own dates. */
export interface Role {
  title: string
  start: YearMonth
  /** Leave out while you still hold the role → shown as "now". */
  end?: YearMonth
  /** Short sentences about what you did. Shown joined together as ONE paragraph. */
  highlights: string[]
}

/**
 * One company. A company can hold several roles, so the data stays grouped by company
 * (CIBC once, with three roles inside). The timeline flattens it to one entry per role.
 */
export interface Experience {
  /** Stable key for v-for, e.g. "experian". */
  id: string
  company: string
  workMode?: WorkMode
  /** Newest role first. Must have at least one role (TypeScript enforces it). */
  roles: [Role, ...Role[]]
}

/** One qualification, shown in the Education card. */
export interface Education {
  /** Stable key for v-for, e.g. "bsc-computer-science". */
  id: string
  qualification: string
  institution: string
  start: YearMonth | Year
  end: YearMonth | Year
  /** Final year project, shown as "FYP: …". */
  fyp?: string
}
