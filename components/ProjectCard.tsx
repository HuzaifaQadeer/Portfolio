import Link from 'next/link'
import Icon from '@/components/Icon'
import Tag from '@/components/Tag'
import { PanelTicks, panelClasses } from '@/components/Panel'
import { isPlaceholder } from '@/content/placeholder'
import type { Project } from '@/content/types'

/**
 * Two independent facts, shown as two chips above the name.
 *
 * `status` is whether the build is done. `hosting` is whether anyone else can
 * reach it. A project can be finished and still not hosted — most of these
 * are — so collapsing the two into one word would misreport the work.
 */
export const statusLabel: Record<Project['status'], string> = {
  finished: 'Finished',
  unfinished: 'Unfinished',
}

export const hostingLabel: Record<Project['hosting'], string> = {
  hosted: 'Hosted',
  'not-hosted': 'Not hosted',
}

/** Only a live, reachable project earns the accent dot. */
const statusDotClass: Record<Project['status'], string> = {
  finished: 'bg-muted',
  unfinished: 'bg-dim',
}

const hostingDotClass: Record<Project['hosting'], string> = {
  hosted: 'bg-accent',
  'not-hosted': 'bg-dim',
}

const chipClass =
  'inline-flex items-center gap-1.5 font-mono text-[0.6875rem] tracking-[0.08em] text-faint uppercase'

/**
 * Focus twin of Panel's hover state, so a keyboard user sees the same lift a
 * mouse user gets. Written out in full rather than composed: Tailwind scans
 * source text, so a class name built from a template literal is never
 * generated. --panel-offset comes from the emphasis class on the card root.
 */
const focusLiftClass =
  'focus-within:-translate-y-0.5 focus-within:bg-surface-2 focus-within:[box-shadow:inset_0_1px_0_0_rgb(255_255_255/0.07),inset_0_0_0_1px_var(--color-accent-line),0_1px_2px_rgb(0_0_0/0.4),0_12px_32px_-12px_rgb(0_0_0/0.6),var(--panel-offset,3px)_var(--panel-offset,3px)_0_0_var(--color-accent)] motion-reduce:focus-within:translate-y-0'

type ProjectCardProps = {
  project: Project
  featured?: boolean
  /**
   * Card titles are h3 by default (section h2 -> card h3). Pass 4 when the
   * cards sit under a group heading, so the outline never skips a level.
   */
  headingLevel?: 3 | 4
}

/**
 * Four fields, in this order: status, name, description, stack. Nothing else.
 *
 * Everything that used to live here — dependency chips, a constraint line, a
 * descriptive link label — belongs on the detail page. A card exists to let
 * someone decide whether to open it, and every extra line makes that slower.
 */
export default function ProjectCard({
  project,
  featured = false,
  headingLevel = 3,
}: ProjectCardProps) {
  const Heading = headingLevel === 4 ? 'h4' : 'h3'
  const stack = project.stack.filter((item) => !isPlaceholder(item)).slice(0, 4)

  return (
    <article
      className={`${panelClasses({
        emphasis: featured ? 'featured' : 'grid',
        interactive: true,
      })} ${focusLiftClass} group relative flex h-full flex-col p-5 sm:p-6`}
    >
      <PanelTicks />

      {/* Status above the name: the first thing to know is what state it is in. */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <span className={chipClass}>
          <span className={`size-1.5 rounded-full ${statusDotClass[project.status]}`} />
          {statusLabel[project.status]}
        </span>
        <span className={chipClass}>
          <span className={`size-1.5 rounded-full ${hostingDotClass[project.hosting]}`} />
          {hostingLabel[project.hosting]}
        </span>
      </div>

      <Heading className="mt-3 text-[1.0625rem]/[1.35] font-semibold text-fg">
        <Link
          href={`/projects/${project.slug}`}
          className="outline-none after:absolute after:inset-0 after:content-[''] focus-visible:underline focus-visible:decoration-accent focus-visible:underline-offset-4"
        >
          {project.name}
        </Link>
      </Heading>

      <p className="mt-2 text-sm/[1.5] text-muted">{project.tagline}</p>

      {stack.length > 0 ? (
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`${project.name} stack`}>
          {stack.map((item) => (
            <li key={item}>
              <Tag>{item}</Tag>
            </li>
          ))}
        </ul>
      ) : null}

      <Icon
        name="arrow-up-right"
        className="mt-auto size-4 self-end text-dim transition-colors duration-200 ease-[var(--ease)] group-hover:text-accent group-focus-within:text-accent"
      />
    </article>
  )
}
