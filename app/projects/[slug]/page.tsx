import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import ArchDiagram from '@/components/ArchDiagram'
import Breadcrumb, { BackLink, projectCrumbs } from '@/components/Breadcrumb'
import Icon, { type IconName } from '@/components/Icon'
import MediaGrid from '@/components/MediaGrid'
import MetricStrip from '@/components/MetricStrip'
import Panel, { panelClasses } from '@/components/Panel'
import { hostingLabel, statusLabel } from '@/components/ProjectCard'
import Reveal from '@/components/Reveal'
import SectionHeading, { sectionTierClass } from '@/components/SectionHeading'
import Tag from '@/components/Tag'
import { isPlaceholder, TODO_LABEL } from '@/content/placeholder'
import { profile } from '@/content/profile'
import { getProject, projects } from '@/content/projects'
import type { Constraint, Decision, Project } from '@/content/types'

/**
 * Reading order for prev/next: dependencies before the things that call them,
 * which is the order the system is easiest to learn in. `order` is only the
 * tie-break — the two projects with no graph edges have nothing else to sort by.
 *
 * Kahn's algorithm over `dependsOn`, always taking the lowest-`order` project
 * whose dependencies have already been emitted. The final `?? values[0]` is a
 * cycle guard: if content ever describes a loop the list still contains every
 * project exactly once instead of looping forever.
 */
function dependencyOrder(list: Project[]): Project[] {
  const remaining = new Map(
    [...list].sort((a, b) => a.order - b.order).map((project) => [project.slug, project]),
  )
  const ordered: Project[] = []

  while (remaining.size > 0) {
    const values = [...remaining.values()]
    const next =
      values.find((project) =>
        (project.dependsOn ?? []).every((slug) => !remaining.has(slug)),
      ) ?? values[0]

    if (!next) break

    remaining.delete(next.slug)
    ordered.push(next)
  }

  return ordered
}

const orderedProjects: Project[] = dependencyOrder(projects)

/**
 * Mirrors the status dots on the project cards. Only a hosted project earns the
 * accent dot — it is one of the enumerated accent slots; the rest are neutral
 * marks and the word beside them carries the meaning.
 */
const statusDotClass: Record<Project['status'], string> = {
  finished: 'bg-muted',
  unfinished: 'bg-dim',
}

const hostingDotClass: Record<Project['hosting'], string> = {
  hosted: 'bg-accent',
  'not-hosted': 'bg-dim',
}

const dashedSlotClass =
  'rounded-[var(--radius)] border border-dashed border-dim font-mono text-[0.8125rem] leading-relaxed text-faint'

/** Dependency chips are one of the few places the accent is allowed at rest. */
const depLinkClass =
  'inline-flex min-h-10 items-center rounded-[var(--radius)] border border-accent-line bg-accent-tint px-3 py-1.5 font-mono text-xs tracking-[0.08em] text-accent uppercase underline decoration-transparent underline-offset-4 transition-colors duration-200 ease-[var(--ease)] hover:decoration-accent'

export function generateStaticParams(): { slug: string }[] {
  return projects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)

  if (!project) {
    return { title: 'Project not found', robots: { index: false, follow: false } }
  }

  return {
    title: project.name,
    description: project.tagline,
    openGraph: {
      type: 'article',
      url: `/projects/${project.slug}`,
      title: project.name,
      description: project.tagline,
    },
    twitter: {
      card: 'summary_large_image',
      title: project.name,
      description: project.tagline,
    },
  }
}

/** One labelled row of the at-a-glance strip. */
function Field({
  label,
  icon,
  className,
  children,
}: {
  label: string
  icon?: IconName
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={className}>
      <dt className="flex items-center gap-2 text-sm text-muted">
        {icon ? <Icon name={icon} className="size-3.5" /> : null}
        {label}
      </dt>
      <dd className="mt-2">{children}</dd>
    </div>
  )
}

/**
 * A supplied value, or the shape of the one that is missing. An unsupplied value
 * renders as a dashed slot carrying its own TODO text, so it can never be read
 * as a claim.
 */
function FieldValue({ value, mono = false }: { value: string; mono?: boolean }) {
  if (isPlaceholder(value)) {
    return (
      <span className={`inline-flex min-h-10 items-center px-3 py-2 ${dashedSlotClass}`}>
        {value}
      </span>
    )
  }

  return (
    <span
      className={
        mono
          ? 'font-mono text-[0.8125rem] tabular-nums text-fg'
          : 'text-[0.9375rem] leading-relaxed text-fg'
      }
    >
      {value}
    </span>
  )
}

function DecisionItem({ decision }: { decision: Decision }) {
  if (decision.todo === true) {
    return (
      <li className={`p-5 sm:p-6 ${dashedSlotClass}`}>
        <p>{decision.choice}</p>
        <p className="mt-2">{decision.alternative}</p>
        <p className="mt-2">{decision.rationale}</p>
      </li>
    )
  }

  return (
    <Panel as="li" className="p-5 sm:p-6">
      <h3 className="text-xl leading-[1.3] font-semibold text-fg">{decision.choice}</h3>
      <p className="mt-3 text-sm leading-[1.5] text-muted">
        <span className="text-faint">Instead of </span>
        {decision.alternative}
      </p>
      <p className="mt-4 text-base leading-[1.6] text-muted sm:text-[1.0625rem]">
        {decision.rationale}
      </p>
    </Panel>
  )
}

function ConstraintItem({ constraint }: { constraint: Constraint }) {
  if (constraint.todo === true) {
    return (
      <div className={`p-5 sm:p-6 ${dashedSlotClass}`}>
        <dt>{constraint.limit}</dt>
        <dd className="mt-2">{constraint.mechanism}</dd>
      </div>
    )
  }

  return (
    <div className="rounded-[var(--radius)] bg-surface p-5 [box-shadow:var(--panel)] sm:p-6">
      <dt className="text-[1.0625rem] leading-[1.35] font-semibold text-fg">{constraint.limit}</dt>
      <dd className="mt-2 text-base leading-[1.6] text-muted">{constraint.mechanism}</dd>
    </div>
  )
}

function NavCard({ project, direction }: { project: Project; direction: 'previous' | 'next' }) {
  const isNext = direction === 'next'

  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`flex h-full flex-col p-5 sm:p-6 ${panelClasses({ interactive: true })} ${
        isNext ? 'sm:items-end sm:text-right' : ''
      }`}
    >
      <span className="inline-flex items-center gap-2 text-sm text-muted">
        {isNext ? null : <Icon name="arrow-right" className="size-4 rotate-180" />}
        {isNext ? 'Next' : 'Previous'}
        {isNext ? <Icon name="arrow-right" className="size-4" /> : null}
      </span>
      <span className="mt-2 text-[1.0625rem] font-semibold text-fg">{project.name}</span>
    </Link>
  )
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = getProject(slug)

  if (!project) {
    notFound()
  }

  const position = orderedProjects.findIndex((entry) => entry.slug === project.slug)
  const previous = position > 0 ? orderedProjects[position - 1] : undefined
  const next =
    position >= 0 && position < orderedProjects.length - 1
      ? orderedProjects[position + 1]
      : undefined

  const dependsOn = (project.dependsOn ?? [])
    .map((entry) => getProject(entry))
    .filter((entry): entry is Project => entry !== undefined)
  const calledBy = (project.calledBy ?? [])
    .map((entry) => getProject(entry))
    .filter((entry): entry is Project => entry !== undefined)

  const decisions = project.decisions ?? []
  const constraints = project.constraints ?? []

  // Why it exists is one paragraph, not a stack of them: the content file caps
  // every `problem` at two short sentences, and they read as one thought.
  const why = project.problem.join(' ').trim()

  // Approach only earns its place when there is no diagram. Where both exist they
  // carry the same facts twice, a thousand pixels apart.
  const showApproach = !project.architecture && project.approach.length > 0

  // A page of six identical dashed boxes says nothing six times. One reserved
  // frame says the same thing once, and still names the capture it is waiting for.
  const mediaPending = project.media.length > 0 && project.media.every((item) => item.todo === true)
  const mediaItems = mediaPending ? project.media.slice(0, 1) : project.media

  // MetricStrip renders nothing when every figure is still a placeholder, so the
  // section around it has to disappear on the same test or the page shows a
  // labelled void.
  const hasMetrics = project.metrics.some((metric) => metric.todo !== true)

  const hasLinksSection = project.links.length > 0 || project.repo === 'private'

  // Counters are explicit, and sections are conditional, so the numbering is
  // built from the sections this project actually renders.
  const sections: string[] = [
    why ? 'why' : null,
    project.architecture ? 'architecture' : null,
    showApproach ? 'approach' : null,
    decisions.length > 0 ? 'decisions' : null,
    constraints.length > 0 ? 'constraints' : null,
    mediaItems.length > 0 ? 'media' : null,
    project.stack.length > 0 ? 'stack' : null,
    hasMetrics ? 'metrics' : null,
    hasLinksSection ? 'links' : null,
  ].filter((id): id is string => id !== null)

  const sectionIndex = (id: string) => sections.indexOf(id) + 1

  const hasDetailSections =
    decisions.length > 0 ||
    constraints.length > 0 ||
    mediaItems.length > 0 ||
    project.stack.length > 0 ||
    hasMetrics

  const walkthrough = `mailto:${profile.email}?subject=${encodeURIComponent(
    `${project.name} — code walkthrough`,
  )}`

  return (
    <article>
      {/*
        Transparent header block: the fixed background layer is only visible
        through the page, so nothing on the first screen paints its own ground.
      */}
      <div className="mx-auto w-full max-w-5xl px-5 pt-6 pb-12 sm:px-6 sm:pt-8 sm:pb-14">
        {/*
          Both are wanted and neither is redundant: the trail says where you are,
          the link says what to press to get back.
        */}
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
          <Breadcrumb items={projectCrumbs(project.name)} />
          <BackLink />
        </div>

        <h1 className="mt-5 max-w-3xl text-[clamp(2.25rem,6vw,3.75rem)] leading-[1.05] font-semibold tracking-[-0.02em] text-balance text-fg">
          {project.name}
        </h1>
        <p className="mt-4 max-w-2xl text-[1.125rem] leading-[1.5] text-fg">{project.tagline}</p>

        <Panel className="mt-8 p-5 sm:p-6">
          <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
            <Field label="Role">
              <FieldValue value={project.role} />
            </Field>

            {project.period ? (
              <Field label="Period">
                <FieldValue value={project.period} mono />
              </Field>
            ) : null}

            <Field label="Status">
              <span className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs tracking-[0.08em] text-fg uppercase">
                <span className="inline-flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className={`size-1.5 rounded-full ${statusDotClass[project.status]}`}
                  />
                  {statusLabel[project.status]}
                </span>
                <span className="inline-flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className={`size-1.5 rounded-full ${hostingDotClass[project.hosting]}`}
                  />
                  {hostingLabel[project.hosting]}
                </span>
              </span>
            </Field>

            {dependsOn.length > 0 ? (
              <Field label="Depends on" icon="git-branch" className="sm:col-span-2">
                <ul role="list" className="flex flex-wrap gap-2">
                  {dependsOn.map((entry) => (
                    <li key={entry.slug}>
                      <Link href={`/projects/${entry.slug}`} className={depLinkClass}>
                        {entry.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </Field>
            ) : null}

            {calledBy.length > 0 ? (
              <Field label="Called by" icon="layers" className="sm:col-span-2">
                <ul role="list" className="flex flex-wrap gap-2">
                  {calledBy.map((entry) => (
                    <li key={entry.slug}>
                      <Link href={`/projects/${entry.slug}`} className={depLinkClass}>
                        {entry.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </Field>
            ) : null}
          </dl>
        </Panel>

        {why ? (
          <Reveal as="section" className="mt-12 sm:mt-14">
            <SectionHeading
              id="why"
              index={sectionIndex('why')}
              tier="b"
              eyebrow="Context"
              title="Why it exists"
            />
            <p className="mt-6 max-w-2xl text-base leading-[1.6] text-muted sm:text-[1.0625rem]">
              {why}
            </p>
          </Reveal>
        ) : null}
      </div>

      {/* The one banded section: the diagram is the centrepiece of a detail page. */}
      {project.architecture ? (
        <section aria-labelledby="architecture" className={sectionTierClass.a}>
          <div className="mx-auto w-full max-w-5xl px-5 sm:px-6">
            <Reveal>
              <SectionHeading
                id="architecture"
                index={sectionIndex('architecture')}
                tier="a"
                eyebrow="Architecture"
                title="How it is put together"
              />
              <ArchDiagram architecture={project.architecture} className="mt-8" />
            </Reveal>
          </div>
        </section>
      ) : null}

      {showApproach ? (
        <section aria-labelledby="approach" className={sectionTierClass.a}>
          <div className="mx-auto w-full max-w-5xl px-5 sm:px-6">
            <Reveal>
              <SectionHeading
                id="approach"
                index={sectionIndex('approach')}
                tier="a"
                eyebrow="Approach"
                title="How it works"
              />
              <ul role="list" className="mt-8 max-w-2xl space-y-4">
                {project.approach.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-dim" />
                    <span
                      className={
                        isPlaceholder(point)
                          ? 'font-mono text-[0.8125rem] leading-relaxed text-faint'
                          : 'text-base leading-[1.6] text-muted sm:text-[1.0625rem]'
                      }
                    >
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>
      ) : null}

      {hasDetailSections ? (
        <div className="mx-auto w-full max-w-5xl space-y-16 px-5 py-20 sm:space-y-20 sm:px-6 sm:py-24">
          {decisions.length > 0 ? (
            <Reveal as="section">
              <SectionHeading
                id="decisions"
                index={sectionIndex('decisions')}
                tier="b"
                eyebrow="Decisions"
                title="Trade-offs"
              />
              <ul role="list" className="mt-8 max-w-3xl space-y-4">
                {decisions.map((decision) => (
                  <DecisionItem key={decision.choice} decision={decision} />
                ))}
              </ul>
            </Reveal>
          ) : null}

          {constraints.length > 0 ? (
            <Reveal as="section">
              <SectionHeading
                id="constraints"
                index={sectionIndex('constraints')}
                tier="b"
                eyebrow="Constraints"
                title="Limits and how they are handled"
              />
              <dl
                className={`mt-8 grid gap-4 ${constraints.length > 1 ? 'sm:grid-cols-2' : 'max-w-3xl'}`}
              >
                {constraints.map((constraint) => (
                  <ConstraintItem key={constraint.limit} constraint={constraint} />
                ))}
              </dl>
            </Reveal>
          ) : null}

          {mediaItems.length > 0 ? (
            <Reveal as="section">
              <SectionHeading
                id="media"
                index={sectionIndex('media')}
                tier="b"
                eyebrow="Media"
                title="What it looks like"
              />
              <MediaGrid items={mediaItems} className="mt-8" />
            </Reveal>
          ) : null}

          {project.stack.length > 0 ? (
            <Reveal as="section">
              <SectionHeading
                id="stack"
                index={sectionIndex('stack')}
                tier="b"
                eyebrow="Stack"
                title="Built with"
              />
              <ul role="list" className="mt-8 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <li key={item}>
                    <Tag muted={isPlaceholder(item)}>{item}</Tag>
                  </li>
                ))}
              </ul>
            </Reveal>
          ) : null}

          {hasMetrics ? (
            <Reveal as="section">
              <SectionHeading
                id="metrics"
                index={sectionIndex('metrics')}
                tier="b"
                eyebrow="Metrics"
                title="What is measured"
              />
              <MetricStrip metrics={project.metrics} className="mt-8" />
            </Reveal>
          ) : null}
        </div>
      ) : null}

      {hasLinksSection ? (
        <section aria-labelledby="links" className={sectionTierClass.c}>
          <div className="mx-auto w-full max-w-5xl px-5 sm:px-6">
            <SectionHeading
              id="links"
              index={sectionIndex('links')}
              tier="c"
              eyebrow="Links"
              title="Where to look next"
            />

            {project.links.length > 0 ? (
              <ul role="list" className="mt-8 flex flex-wrap gap-3">
                {project.links.map((link) =>
                  link.todo === true || isPlaceholder(link.href) ? (
                    <li key={link.label}>
                      <span
                        className={`inline-flex min-h-10 max-w-full items-center px-4 py-2 ${dashedSlotClass}`}
                      >
                        {`${TODO_LABEL}${link.label} — no URL yet`}
                      </span>
                    </li>
                  ) : (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="inline-flex min-h-10 max-w-full items-center gap-2 rounded-[var(--radius)] bg-surface px-4 py-2 text-sm text-fg [box-shadow:var(--panel)] transition-colors duration-200 ease-[var(--ease)] hover:bg-surface-2"
                      >
                        {link.label}
                        <Icon name="arrow-up-right" className="size-4 text-faint" />
                      </a>
                    </li>
                  ),
                )}
              </ul>
            ) : null}

            {/* The one place on the page that says this. */}
            {project.repo === 'private' ? (
              <p className="mt-8 flex max-w-2xl items-start gap-2.5 text-sm leading-[1.5] text-muted">
                <Icon name="lock" className="mt-0.5 size-4 text-faint" />
                <span>
                  The repository is private.{' '}
                  <a
                    href={walkthrough}
                    className="text-fg underline decoration-dim underline-offset-4 transition-colors duration-200 ease-[var(--ease)] hover:decoration-accent"
                  >
                    Ask for a walkthrough
                  </a>
                  .
                </span>
              </p>
            ) : null}
          </div>
        </section>
      ) : null}

      {previous || next ? (
        <nav aria-label="More projects" className="rule-top bg-bg">
          <div className="mx-auto w-full max-w-5xl px-5 py-12 sm:px-6 sm:py-16">
            <div className="grid gap-4 sm:grid-cols-2">
              {previous ? (
                <NavCard project={previous} direction="previous" />
              ) : (
                <div className="hidden sm:block" />
              )}
              {next ? <NavCard project={next} direction="next" /> : null}
            </div>
          </div>
        </nav>
      ) : null}
    </article>
  )
}
