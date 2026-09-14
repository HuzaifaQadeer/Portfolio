import type { BrandName } from './brand-paths'

/**
 * HOW TO EDIT THIS FILE
 *
 * This is the Skills & Stack section. It is hand-written on purpose — it is NOT derived from
 * the projects list, because what you know and what a given project happened to use are two
 * different things.
 *
 * `brand` must be a key that exists in content/brand-paths.ts. Anything without one renders as
 * a monogram tile instead, which is a deliberate fallback, not a bug — several tools here have
 * no published mark that is free to redistribute.
 *
 * Only list things you would be comfortable being asked about in an interview.
 */

export type Skill = {
  name: string
  /** Key into brandPaths. Omit to render a monogram tile. */
  brand?: BrandName
  /** Optional one-word qualifier shown under the name, e.g. 'primary' or 'FYP'. */
  note?: string
}

export type SkillGroup = {
  title: string
  /** One line on what this group is for. Keep it short. */
  caption: string
  items: Skill[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Languages',
    caption: 'Python first, TypeScript for anything that renders.',
    items: [
      { name: 'Python', brand: 'python', note: 'primary' },
      { name: 'TypeScript', brand: 'typescript' },
      { name: 'JavaScript', brand: 'javascript' },
    ],
  },
  {
    title: 'AI & computer vision',
    caption: 'Pose estimation, video understanding, and model serving.',
    items: [
      { name: 'PyTorch', brand: 'pytorch' },
      { name: 'OpenCV', brand: 'opencv' },
      { name: 'MediaPipe Pose' },
      { name: 'LLM orchestration' },
      { name: 'Voice synthesis' },
    ],
  },
  {
    title: 'Video & rendering',
    caption: 'The layer that actually produces the finished file.',
    items: [
      { name: 'FFmpeg', brand: 'ffmpeg' },
      { name: 'Remotion' },
      { name: 'Hyper Frames' },
      { name: 'Motion graphics' },
    ],
  },
  {
    title: 'Backend & APIs',
    caption: 'Services that other services call.',
    items: [
      { name: 'Flask', brand: 'flask' },
      { name: 'Node.js', brand: 'nodedotjs' },
      { name: 'Express', brand: 'express' },
      { name: 'REST API design' },
      { name: 'Queueing' },
    ],
  },
  {
    title: 'Data & infrastructure',
    caption: 'Where things are stored and where they run.',
    items: [
      { name: 'MongoDB', brand: 'mongodb' },
      { name: 'AWS' },
      { name: 'RunPod' },
      { name: 'GPU inference' },
    ],
  },
  {
    title: 'Frontend',
    caption: 'Interfaces for the tools, and one mobile app.',
    items: [
      { name: 'React', brand: 'react' },
      { name: 'React Native', brand: 'react', note: 'FYP' },
      { name: 'Next.js', brand: 'nextdotjs' },
    ],
  },
  {
    title: 'Tools',
    caption: 'Day to day.',
    items: [
      { name: 'Git', brand: 'git' },
      { name: 'GitHub', brand: 'github' },
      { name: 'VS Code' },
      { name: 'Figma', brand: 'figma' },
      { name: 'Premiere Pro' },
    ],
  },
]
