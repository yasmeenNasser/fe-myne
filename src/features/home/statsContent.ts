// The four numbers in the stats strip under the hero. Edit copy here; StatsStrip.vue only displays it.

import { yearsSince } from '@/shared/utils/date'

/** One stat: a big value with a short line underneath explaining it. */
export interface HomeStat {
  /** The big text, e.g. "4 yrs". */
  value: string
  /** The small muted line, e.g. "in tech, since 2022". */
  label: string
  /** Show the value in the mint → cyan gradient (only the Gen AI stat uses it). */
  highlight?: boolean
}

/** My first day in tech (the CIBC internship). Local time; month 7 = August, months count from 0. */
export const TECH_START_DATE = new Date(2022, 7, 1)

// Worked out when the page loads, so it ticks over on its own every 1 August.
const yearsInTech = yearsSince(TECH_START_DATE)

export const HOME_STATS: HomeStat[] = [
  { value: `${yearsInTech} yrs`, label: 'in tech, since 2022' },
  { value: '2 companies', label: 'Experian · CIBC Technology' },
  // TODO: count this from the projects data in the Selected work feature once it exists,
  // so adding a project updates the number automatically.
  { value: '8 projects', label: 'web, dashboards, AR, 3D, video' },
  { value: 'Gen AI', label: 'Python · FastAPI · OpenAI API', highlight: true },
]
