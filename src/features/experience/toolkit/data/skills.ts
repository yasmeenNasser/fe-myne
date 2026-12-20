import type { SkillGroup } from '../types'

/** Your toolkit, in the order it should appear on the page. */
export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    skills: ['Vue.js', 'TypeScript', 'JavaScript', 'Pinia', 'HTML5', 'CSS'],
  },
  {
    id: 'design',
    title: 'Design',
    skills: ['Figma', 'Adobe XD', 'Illustrator', 'Photoshop'],
  },
  {
    id: 'also',
    title: 'Also',
    skills: ['Node.js', 'C#', 'Unity'],
  },
  {
    id: 'learning',
    title: 'Currently learning',
    skills: ['Python', 'FastAPI', 'Gen AI'],
    learning: true,
  },
]
