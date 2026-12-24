export type Metric = { label: string; value: string; todo?: boolean }

export type MediaItem =
  | {
      kind: 'image'
      src: string
      alt: string
      caption?: string
      /** Shape of the source file. Screenshots of phone UI are 'portrait'. Defaults to 'landscape'. */
      aspect?: 'landscape' | 'portrait' | 'square'
      todo?: boolean
    }
  | {
      kind: 'video'
      src: string
      /** Still frame shown before playback. */
      poster?: string
      alt: string
      caption?: string
      /** Shape of the recording. Phone screen recordings are 'portrait'. Defaults to 'landscape'. */
      aspect?: 'landscape' | 'portrait' | 'square'
      todo?: boolean
    }
  | { kind: 'youtube'; id: string; title: string; caption?: string; todo?: boolean }

export type ArchLayer = { title: string; subtitle?: string; items: string[]; highlight?: boolean }
export type Architecture = { summary: string; layers: ArchLayer[] }

export type ProjectLink = { label: string; href: string; todo?: boolean }

/**
 * A single design decision on a project. Only write one the source material actually
 * supports; otherwise set `todo: true` and leave the fields as TODO placeholders so the
 * slot renders unfilled rather than reading as a real claim.
 */
export type Decision = { choice: string; alternative: string; rationale: string; todo?: boolean }

/**
 * A limit the system runs against and how it is handled. Same rule as Decision:
 * `todo: true` when there is nothing supported to say.
 */
export type Constraint = { limit: string; mechanism: string; todo?: boolean }

export type Project = {
  slug: string
  name: string
  tagline: string
  role: string
  /** Omit when the dates are not known; the detail page hides the field. */
  period?: string
  /** Is the build itself done? Separate from whether anyone can reach it. */
  status: 'active' | 'finished' | 'unfinished'
  /** 'hosted' means running online where someone else can reach it. */
  hosting: 'hosted' | 'not-hosted'
  flagship: boolean
  order: number
  problem: string[]
  approach: string[]
  architecture?: Architecture
  stack: string[]
  metrics: Metric[]
  media: MediaItem[]
  links: ProjectLink[]
  repo: 'private' | 'public'
  repoNote?: string
  decisions?: Decision[]
  constraints?: Constraint[]
  /** Slugs of projects this one calls. Drives the dependency graph and prev/next order. */
  dependsOn?: string[]
  /** Slugs of projects that call this one. Inverse of `dependsOn`. */
  calledBy?: string[]
}

export type Profile = {
  name: string
  /** Path under /public to the hero portrait. Leave undefined to hide it. */
  photo?: string
  /** Path under /public to the CV PDF. Leave undefined to hide the download buttons. */
  cv?: string
  headline: string
  location: string
  email: string
  summary: string[]
  currently: string
  education: { degree: string; institution: string; period: string; note?: string }[]
  experience: { title: string; org: string; period: string; points: string[] }[]
  social: { label: string; href: string; todo?: boolean }[]
}
