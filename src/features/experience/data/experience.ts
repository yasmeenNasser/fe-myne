// My career, newest company first. The single source of truth for the work timeline:
// ExperienceSection.vue reads it, and no component types this text itself.

import type { Experience } from '../types'

export const experiences: Experience[] = [
  {
    id: 'experian',
    company: 'Experian',
    workMode: 'hybrid',
    roles: [
      {
        title: 'Frontend Developer',
        start: '2026-05',
        highlights: [
          'Developing and enhancing frontends for AI-driven solutions and enterprise platforms.',
          'In Global Finance AI Engineering I build the interface of an AI chatbot that analyses finance data: the chat experience, suggested follow-up questions, and charts and tables generated from AI answers.',
        ],
      },
    ],
  },
  {
    id: 'cibc-technology',
    company: 'CIBC Technology Sdn Bhd',
    roles: [
      {
        title: 'Frontend Developer',
        start: '2024-01',
        end: '2026-04',
        highlights: [
          'Built and maintained Vue web apps across enterprise teams, working with Node.js and C# services.',
        ],
      },
      {
        title: 'Creative Multimedia Designer',
        start: '2023-02',
        end: '2024-01',
        highlights: [
          'UI mockups, motion and launch videos, plus Unity and AR experiences for client events.',
        ],
      },
      {
        title: 'Software Engineer Intern',
        start: '2022-08',
        end: '2023-02',
        highlights: [
          'Worked on the first e-marketplace for building materials in Malaysia.',
          'Built an interactive Unity app for the eBuild grand launch: guests typed their name and a message, which appeared live on a billboard in a 3D city scene with firework effects.',
        ],
      },
    ],
  },
]

/** Words around the timeline: eyebrow, the two heading lines and the column label. */
export const EXPERIENCE_SECTION = {
  index: '02',
  label: 'Experience',
  heading: 'Designer who learned to code.',
  subheading: 'Developer learning AI.',
  workLabel: 'Work',
} as const
