import Link from 'next/link'
import Icon from '@/components/Icon'

export type Crumb = {
  label: string
  /** Omit on the trailing crumb — it is the current page, so it is not a link. */
  href?: string
}

/**
 * The standard trail for a project detail page: Home > Work > <name>.
 * Written here so all six detail pages cannot drift apart.
 */
export function projectCrumbs(projectName: string): Crumb[] {
  return [
    { label: 'Home', href: '/' },
    { label: 'Projects', href: '/#projects' },
    { label: projectName },
  ]
}

const crumbLinkClass =
  'inline-flex min-h-10 items-center underline decoration-transparent underline-offset-4 transition-colors duration-200 ease-[var(--ease)] hover:text-fg hover:decoration-accent'

/**
 * Where you are, and every step back. Sits at the top of a detail page.
 *
 * Links are --color-muted rather than --color-faint on purpose: a detail page
 * breadcrumb sits inside the lit region of the page background, where faint
 * measures 3.8:1 against the composite. Muted holds 5.9:1 there.
 */
export default function Breadcrumb({
  items,
  className,
}: {
  items: Crumb[]
  className?: string
}) {
  const lastIndex = items.length - 1

  return (
    <nav
      aria-label="Breadcrumb"
      className={className ? `min-w-0 ${className}` : 'min-w-0'}
    >
      <ol
        role="list"
        className="flex flex-wrap items-center gap-x-1 font-mono text-[0.8125rem] leading-tight"
      >
        {items.map((item, index) => {
          const isLast = index === lastIndex

          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-x-1">
              {index > 0 ? (
                <Icon name="chevron-right" className="size-3.5 text-dim" />
              ) : null}

              {isLast || !item.href ? (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className="inline-flex min-h-10 items-center text-fg"
                >
                  {item.label}
                </span>
              ) : (
                <Link href={item.href} className={`text-muted ${crumbLinkClass}`}>
                  {item.label}
                </Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

/**
 * The explicit way out, for the top of a detail page — the breadcrumb tells you
 * where you are, this tells you what to press. Both are wanted: the trail reads
 * as location, a labelled control reads as an action.
 *
 * The icon set has no left arrow, so this is the right arrow turned around;
 * it is decorative and aria-hidden, so nothing is announced twice.
 */
export function BackLink({
  href = '/#projects',
  label = 'Back to all work',
  className,
}: {
  href?: string
  label?: string
  className?: string
}) {
  return (
    <Link
      href={href}
      className={[
        'group inline-flex min-h-10 items-center gap-2 text-sm text-muted',
        'underline decoration-transparent underline-offset-4',
        'transition-colors duration-200 ease-[var(--ease)] hover:text-fg hover:decoration-accent',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <Icon
        name="arrow-right"
        className="size-4 rotate-180 transition-transform duration-200 ease-[var(--ease)] group-hover:-translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
      />
      {label}
    </Link>
  )
}
