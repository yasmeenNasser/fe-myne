// Shapes of the Toolkit section's content. data/skills.ts fills them in; components only read them.

/** A group of related skills shown together as one card, e.g. "Frontend". */
export interface SkillGroup {
  /** Stable key for v-for, e.g. "frontend". */
  id: string
  title: string
  skills: string[]
  /** true = the "Now learning" card: mint border and mint title. */
  learning?: boolean
}
