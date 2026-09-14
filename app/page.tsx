import type { Metadata } from 'next'
import Link from 'next/link'
import ArchDiagram from '@/components/ArchDiagram'
import Hero, { DownloadCvLink } from '@/components/Hero'
import Icon, { type IconName } from '@/components/Icon'
import ProjectCard from '@/components/ProjectCard'
import Reveal from '@/components/Reveal'
import SectionHeading, { sectionTierClass } from '@/components/SectionHeading'
import TechIcon from '@/components/TechIcon'
import { isPlaceholder } from '@/content/placeholder'
import { profile } from '@/content/profile'
import { projects, systemMap } from '@/content/projects'
import { skillGroups } from '@/content/skills'
import type { Project } from '@/content/types'

export const metadata: Metadata = {
  title: { absolute: `${profile.name} — ${profile.headline}` },
  description:
    'AI developer working on computer vision, video-generation pipelines and the APIs behind them, mostly in Python.',
  alternates: { canonical: '/' },
}

/** Matches SiteHeader and SiteFooter so every page rule lines up. */
const container = 'mx-auto w-full max-w-5xl px-5 sm:px-6'

const orderedProjects = [...projects].sort((a, b) => a.order - b.order)

const socialIcon: Record<string, IconName | undefined> = {
  GitHub: 'github',
  LinkedIn: 'linkedin',
  YouTube: 'youtube',
}

export default function HomePage() {
  return (
    <>
      <Hero profile={profile} />

      {/* 01 — Background. Education and practice, high on the page where a
          reader checking credentials will actually find them. */}
      <section id="background" aria-labelledby="background-heading" className={sectionTierClass.b}>
        <div className={container}>
          <Reveal>
            <SectionHeading
              id="background-heading"
              index={1}
              tier="b"
              eyebrow="About"
              title="Education and practice"
            />
          </Reveal>

          {profile.summary.length > 0 ? (
            <Reveal delay={60}>
              <div className="mt-6 max-w-2xl space-y-4">
                {profile.summary.map((paragraph) => (
                  <p key={paragraph.slice(0, 48)} className="leading-[1.6] text-muted">
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>
          ) : null}

          <div className="mt-12 grid gap-12 lg:max-w-3xl">
            <Reveal delay={80}>
              <BlockHeading icon="graduation-cap">Education</BlockHeading>
              <div className="mt-5 space-y-8">
                {profile.education.map((entry) => (
                  <article key={entry.period}>
                    <h4 className="text-[1.0625rem]/[1.35] font-semibold text-fg">
                      {entry.degree}
                    </h4>
                    <p className="mt-1 text-sm text-muted">{entry.institution}</p>
                    <p className="mt-1 font-mono text-[0.8125rem]/[1.4] tabular-nums text-faint">
                      {entry.period}
                    </p>
                    {entry.note ? (
                      <p className="mt-3 leading-[1.6] text-muted">
                        <LinkedProjectName text={entry.note} />
                      </p>
                    ) : null}
                  </article>
                ))}
              </div>
            </Reveal>

            <Reveal delay={120}>
              <BlockHeading icon="git-branch">Engineering practice</BlockHeading>
              <div className="mt-5 space-y-8">
                {profile.experience.map((entry) => (
                  <article key={entry.title}>
                    <h4 className="text-[1.0625rem]/[1.35] font-semibold text-fg">
                      {entry.title}
                    </h4>
                    <p className="mt-1 text-sm text-muted">{entry.org}</p>
                    <p className="mt-1 font-mono text-[0.8125rem]/[1.4] tabular-nums text-faint">
                      {entry.period}
                    </p>
                    <ul role="list" className="mt-4 space-y-3">
                      {entry.points.map((point) => (
                        <li
                          key={point.slice(0, 48)}
                          className="border-l border-border pl-4 leading-[1.6] text-muted"
                        >
                          {point}
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 02 — Skills & stack. Hand-written in content/skills.ts, not derived from
          the projects list: what you know and what one project used differ. */}
      <section id="skills" aria-labelledby="skills-heading" className={sectionTierClass.b}>
        <div className={container}>
          <Reveal>
            <SectionHeading
              id="skills-heading"
              index={2}
              tier="b"
              eyebrow="Skills"
              title="Skills and stack"
            />
          </Reveal>

          <div className="mt-12 grid gap-10 sm:grid-cols-2">
            {skillGroups.map((group, index) => (
              <Reveal key={group.title} delay={Math.min(60 + index * 30, 240)}>
                <div>
                  <h3 className="text-[1.25rem]/[1.3] font-semibold text-fg">{group.title}</h3>
                  <p className="mt-1.5 text-sm/[1.5] text-faint">{group.caption}</p>

                  <ul role="list" className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li key={item.name}>
                        <span className="inline-flex min-h-10 items-center gap-2.5 rounded-[var(--radius)] bg-surface px-3 py-2 [box-shadow:var(--panel)]">
                          <TechIcon brand={item.brand} name={item.name} className="size-5 text-muted" />
                          <span className="text-sm/[1.4] text-fg">{item.name}</span>
                          {item.note ? (
                            <span className="font-mono text-[0.6875rem] tracking-[0.08em] text-faint uppercase">
                              {item.note}
                            </span>
                          ) : null}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 03 — Projects. One grid, no sub-grouping: which of these compose and
          which stand alone is the job of the system map below. */}
      <section id="projects" aria-labelledby="projects-heading" className={sectionTierClass.a}>
        <div className={container}>
          <Reveal>
            <SectionHeading id="projects-heading" index={3} tier="a" eyebrow="Work" title="Projects" />
          </Reveal>

          <ul
            role="list"
            className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {orderedProjects.map((project, index) => (
              <li key={project.slug} className="h-full">
                <Reveal delay={Math.min(60 + index * 30, 240)} className="h-full">
                  <ProjectCard project={project} />
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 04 — System map. After the projects, so the names on it mean something. */}
      <section id="system" aria-labelledby="system-heading" className={sectionTierClass.a}>
        <div className={container}>
          <Reveal>
            <SectionHeading
              id="system-heading"
              index={4}
              tier="a"
              eyebrow="System"
              title="How it fits together"
            />
          </Reveal>

          <Reveal delay={80}>
            <ArchDiagram architecture={systemMap} className="mt-12" />
          </Reveal>
        </div>
      </section>

      {/* 05 — Contact. Social lives here and nowhere else. */}
      <section id="contact" aria-labelledby="contact-heading" className={sectionTierClass.c}>
        <div className={container}>
          <Reveal>
            <SectionHeading
              id="contact-heading"
              index={5}
              tier="c"
              eyebrow="Contact"
              title="Get in touch"
            />
          </Reveal>

          <Reveal delay={80}>
            <p className="mt-6 flex max-w-2xl items-start gap-2.5 leading-[1.6] text-muted">
              <Icon name="lock" className="mt-1 size-4 text-faint" />
              <span>
                Every repository here is private. Ask for a walkthrough of the architecture or of
                any part of the code.
              </span>
            </p>

            <a
              href={`mailto:${profile.email}`}
              className="mt-8 inline-flex min-h-11 items-center gap-3 font-mono text-lg break-all text-fg underline decoration-border underline-offset-8 transition-colors duration-200 ease-[var(--ease)] hover:decoration-accent sm:text-2xl"
            >
              <Icon name="mail" className="size-5 text-accent sm:size-6" />
              {profile.email}
            </a>
          </Reveal>

          <Reveal delay={160}>
            {profile.cv ? (
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <DownloadCvLink href={profile.cv} />
              </div>
            ) : null}
            {profile.social.length > 0 ? (
            <ul role="list" className="mt-10 flex flex-wrap gap-3">
              {profile.social.map((link) => {
                const icon = socialIcon[link.label]
                const inner = (
                  <>
                    {icon ? <Icon name={icon} className="size-4" /> : null}
                    {link.label}
                  </>
                )

                // Placeholder hrefs are not URLs. They must never be wrapped in
                // an anchor — a dead link reads as a real one.
                return (
                  <li key={link.label}>
                    {link.todo || isPlaceholder(link.href) ? (
                      <span className="inline-flex min-h-10 items-center gap-2 rounded-[var(--radius)] border border-dashed border-border px-4 py-2 text-sm text-muted">
                        {inner}
                        <span className="font-mono text-[0.8125rem] tracking-[0.08em]">TODO</span>
                      </span>
                    ) : (
                      <a
                        href={link.href}
                        className="inline-flex min-h-10 items-center gap-2 rounded-[var(--radius)] border border-border bg-surface-2 px-4 py-2 text-sm text-muted transition-colors duration-200 ease-[var(--ease)] hover:border-accent-line hover:text-fg"
                      >
                        {inner}
                      </a>
                    )}
                  </li>
                )
              })}
            </ul>
            ) : null}
          </Reveal>
        </div>
      </section>
    </>
  )
}

/** The 1.25rem h3 tier: a labelled block inside a section, not a section. */
function BlockHeading({ icon, children }: { icon: IconName; children: React.ReactNode }) {
  return (
    <h3 className="flex items-center gap-2.5 text-[1.25rem]/[1.3] font-semibold text-fg">
      <Icon name={icon} className="size-5 text-faint" />
      {children}
    </h3>
  )
}

/**
 * Links the first project name that appears inside a sentence of content, so
 * the education note reaches the project it describes. Nothing is hardcoded:
 * the name and the slug both come from content/projects.ts, and a sentence
 * mentioning no project renders unchanged.
 */
function LinkedProjectName({ text }: { text: string }) {
  if (isPlaceholder(text)) return <>{text}</>

  let match: Project | undefined
  let at = -1

  for (const project of projects) {
    const index = text.indexOf(project.name)
    if (index === -1) continue
    if (at === -1 || index < at) {
      at = index
      match = project
    }
  }

  if (!match || at === -1) return <>{text}</>

  return (
    <>
      {text.slice(0, at)}
      <Link
        href={`/projects/${match.slug}`}
        className="text-fg underline decoration-border underline-offset-4 transition-colors duration-200 ease-[var(--ease)] hover:decoration-accent"
      >
        {match.name}
      </Link>
      {text.slice(at + match.name.length)}
    </>
  )
}
