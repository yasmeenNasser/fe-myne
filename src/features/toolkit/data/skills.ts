// My toolkit, in the order the cards appear on the page. The single source of truth for the
// Toolkit section: ToolkitSection.vue reads it, and no component types this text itself.

import type { SkillGroup } from '../types'

export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    skills: [
      'Vue',
      'TypeScript',
      'Pinia',
      'Quasar',
      'React',
      'Next.js',
      'Tailwind',
      'HTML/CSS',
      'JavaScript',
    ],
  },
  {
    id: 'design-media',
    title: 'Design & media',
    skills: ['Figma', 'Adobe XD', 'Photoshop', 'Illustrator', 'Premiere', 'Blender'],
  },
  {
    id: 'backend-shipping',
    title: 'Backend & shipping',
    skills: ['Node.js', 'C#', 'GitHub', 'Bitbucket', 'npm', 'Vercel', 'WordPress'],
  },
  {
    id: 'now-learning',
    title: 'Now learning — Gen AI',
    skills: ['Python', 'FastAPI', 'OpenAI API', 'RAG', 'Azure AI Search', 'LangChain'],
    learning: true,
  },
]

/** Words above the cards: eyebrow and heading. */
export const TOOLKIT_SECTION = {
  index: '03',
  label: 'Toolkit',
  heading: 'What I work with',
} as const
