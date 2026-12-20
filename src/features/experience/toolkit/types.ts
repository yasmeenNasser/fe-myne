/** A group of related skills shown together, e.g. "Frontend". */
export interface SkillGroup {
  /** Stable key for v-for, e.g. "frontend". */
  id: string
  title: string
  skills: string[]
  /** true = "still learning" — lets the UI style it differently (e.g. outlined chips). */
  learning?: boolean
}
