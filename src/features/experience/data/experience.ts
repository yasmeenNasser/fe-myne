import type { Experience } from '../types'

/**
 * Your career, newest company first.
 * This file is the single source of truth — components only read it.
 */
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
          'Rebuilt the Global Finance AI Engineering team’s AI chatbot frontend, moving it from Streamlit to Vue.js.',
          'Maintain and enhance the chatbot for a smoother user flow as it analyses finance data.',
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
          'Overhauled the DurianBoat app UI for the Malaysia and China marketplaces and published it to Google Play and the App Store.',
        ],
      },
      {
        title: 'Creative Multimedia Designer',
        start: '2023-02',
        end: '2024-01',
        highlights: [
          'Designed UI/UX for web and mobile apps for B2B customers.',
          'Worked on an e-marketplace for building materials in Malaysia.',
        ],
      },
      {
        title: 'Software Engineer Intern',
        start: '2022-08',
        end: '2023-02',
        highlights: [
          'Built an interactive Unity app for the eBuild grand launch: guests typed their name and a message, which appeared live on a billboard in a 3D city scene with firework effects.',
        ],
      },
    ],
  },
]
