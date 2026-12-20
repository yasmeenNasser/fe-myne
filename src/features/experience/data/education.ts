// My education, newest first. The single source of truth for the Education card:
// ExperienceSection.vue reads it, and no component types this text itself.

import type { Education } from '../types'

/** Both qualifications are from the same university, so the section label names it once. */
export const EDUCATION_INSTITUTION = 'Universiti Malaysia Pahang Al-Sultan Abdullah'

export const education: Education[] = [
  {
    id: 'bsc-computer-science',
    qualification: 'B.Sc. Computer Science (Graphic Multimedia & Technology)',
    institution: EDUCATION_INSTITUTION,
    start: '2020-02',
    end: '2023-03',
    fyp: 'analysing and visualising brute-force attack trends in Europe.',
  },
  {
    id: 'diploma-computer-science',
    qualification: 'Diploma in Computer Science',
    institution: EDUCATION_INSTITUTION,
    start: '2017',
    end: '2020',
    fyp: 'a web app of Malaysian traditional food recipes.',
  },
]

/** Label above the Education card. */
export const EDUCATION_LABEL = `Education · ${EDUCATION_INSTITUTION}`
