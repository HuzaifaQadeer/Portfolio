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
  headline: 'Agentic AI and Full-Stack Developer',

  location: 'Islamabad, Pakistan',

  email: 'huzaifaqadeer13@gmail.com',

  summary: [
    'I finished my BS in Software Engineering at COMSATS University Islamabad in 2025. Since early that year I have worked independently, building software that makes videos for YouTube channels, and running it every day.',
    'That work taught me most of what I know about agents: how to give them tools, how to check what they did, and when a person should decide instead.',
  ],

  // The hero paragraph. This is about the person, not about the projects.
  currently:
    'I build software that runs on AI agents: multi-agent systems, the tools they use, and the apps and Python services around them.',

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
      title: 'AI and Software Developer',
      org: 'Independent, with a small group of collaborators',
      period: 'Early 2025 – Present',
      points: [
        'Build and run shaloom, a desktop studio where a team of agents takes a video from a title to a finished film.',
        'Built the services before it: footage search by image similarity, a motion graphics API and a script-to-video pipeline.',
        'Keep the running cost down: Qwen and small quantized models run locally for routine steps, and open video models on rented GPUs.',
        'Collect and analyse channel data to decide what to make next: views, video lengths and titles across 51 channels.',
      ],
    },
  ],

  social: [{ label: 'GitHub', href: 'https://github.com/HuzaifaQadeer' }],
}
