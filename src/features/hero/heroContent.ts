// All the words in the home hero (#top). Edit copy here; the components only display it.
// Used by HeroIntro.vue (left column) and HeroAskCard.vue (the "Ask about Yasmeen" card).

import { CHAT_ASKBAR_TITLE } from '@/shared/config/site'

/** One sample question with the answer the card shows for it. Each one is also a chip. */
export interface HeroSampleAnswer {
  question: string
  answer: string
}

/** A button that scrolls to a section on the home page. */
export interface HeroLink {
  label: string
  /** The section id with a leading "#", same format as NAV_LINKS in shared/config/site.ts. */
  hash: `#${string}`
}

export interface HeroContent {
  /** Small mono pill above the headline, next to the green "available" dot. */
  pill: string
  /**
   * The <h1>, in three parts. On desktop each part starts on its own line;
   * on phones they flow together, as in the mobile mockup.
   */
  headline: {
    greeting: string
    lead: string
    /** Shown in the mint → cyan gradient. */
    highlight: string
  }
  intro: string
  primaryLink: HeroLink
  secondaryLink: HeroLink
  askCard: {
    title: string
    subtitle: string
    tag: string
    tryAskingLabel: string
    /** Read by screen readers only (the input has a placeholder, but a placeholder is not a label). */
    inputLabel: string
    inputPlaceholder: string
    sendLabel: string
    /** The first one is shown when the page loads. Keep it to 4 so the chips fit on two rows. */
    samples: HeroSampleAnswer[]
  }
}

export const HERO_CONTENT: HeroContent = {
  pill: 'Frontend Developer @ Experian · Cyberjaya',
  headline: {
    greeting: 'Hi, I’m Yasmeen.',
    lead: 'I design, build —',
    highlight: 'and now teach interfaces to think.',
  },
  intro:
    'UI/UX designer and frontend developer. At Experian I build frontends for AI-driven and enterprise products, and I’m growing into full Gen AI application development. This site’s assistant is my first build of my own.',
  primaryLink: { label: 'See my work', hash: '#work' },
  secondaryLink: { label: 'Get in touch', hash: '#contact' },
  askCard: {
    title: CHAT_ASKBAR_TITLE, // same title as the mobile AskBar, so it's set in one place
    subtitle: 'Answers from her CV, projects & notes',
    tag: 'for recruiters',
    tryAskingLabel: 'Try asking',
    inputLabel: 'Ask a question',
    inputPlaceholder: 'Ask anything about my experience…',
    sendLabel: 'Send question',
    samples: [
      {
        question: 'Where does she work now?',
        answer:
          'She has been a Frontend Developer at Experian since May 2026, building frontends for AI-driven and enterprise products, including an AI chatbot that analyses finance data. Before that she spent almost 4 years at CIBC Technology, growing from intern to designer to frontend developer.',
      },
      {
        question: 'Which tools does she use?',
        answer:
          'Day to day: Vue, TypeScript and Pinia. She has also worked with Quasar, React, Next.js and Tailwind. For design she uses Figma and Adobe XD, plus Photoshop, Illustrator, Premiere and Blender for visuals, video and 3D.',
      },
      {
        question: 'What is she learning?',
        answer:
          'Gen AI application development: Python and FastAPI on the backend, the OpenAI API, and RAG with Azure AI Search. This assistant is her first build of her own.',
      },
      {
        question: 'Side projects?',
        answer:
          'Musicly, a music listening app concept she is designing and building now, and Myne & Pitto, her own brands, where she does graphic design and 3D animation.',
      },
    ],
  },
}
