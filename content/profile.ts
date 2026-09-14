import type { Profile } from './types'

/**
 * Everything the site says about you: hero, about, education, experience and contact.
 * Keep the tone plain: short declarative sentences, one concrete fact each.
 */
export const profile: Profile = {
  name: 'Huzaifa Qadeer',

  // Hero portrait, served from /public.
  photo: '/profile.jpg',

  // Offered for download in the hero and the contact section, served from /public.
  cv: '/Raja-Huzaifa-Qadeer-CV.pdf',

  // The big accent role line in the hero, directly under the name. Keep it to two or three words.
  headline: 'Full-Stack AI Engineer',

  location: 'Islamabad, Pakistan',

  email: 'huzaifaqadeer13@gmail.com',

  summary: [
    "I finished my BS in Software Engineering at COMSATS University Islamabad in July 2025. Since August I have worked independently with a small group of collaborators, building and running these systems for YouTube channels.",
  ],

  // The hero paragraph. This is about the person, not about the projects.
  currently:
    'I build AI systems for video. My work covers computer vision, generation pipelines and the APIs behind them, mostly in Python. I have been shipping these systems to production for YouTube channels since 2025.',

  education: [
    {
      degree: 'BS Software Engineering',
      institution: 'COMSATS University Islamabad',
      period: '2021 – 2025',
      note: 'Final year project: Hoop Master, an AI-assisted basketball training application. I owned the computer-vision backend.',
    },
  ],

  experience: [
    {
      title: 'AI Developer',
      org: 'Independent, with a small group of collaborators',
      period: 'Aug 2025 – Present',
      points: [
        'Built the pipeline that takes a script to a finished video: storyboard, voiceover, timing alignment, footage acquisition, motion graphics, render.',
        'Split asset acquisition and motion design into standalone services, Source IT and the Motion Graphics API, so more than one product can call them.',
        'Operate the systems in production for YouTube channels.',
      ],
    },
  ],

  social: [],
}
