'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import Icon, { type IconName } from '@/components/Icon'

/**
 * One entry in the primary nav. Built on the server in SiteHeader and passed
 * down as plain data, so the profile module never enters the client bundle.
 */
export type NavItem = {
  label: string
  /** '/projects', '/#system', 'mailto:…' */
  href: string
  /**
   * id of the home-page <section> this item stands for. When it is present and
   * that section is in the reading band, the item lights up. Items whose id is
   * absent from the DOM are simply never lit — the nav degrades, it never breaks.
   */
  sectionId?: string
  /** Drawn before the label. */
  icon?: IconName
  /** mailto:/off-site. Rendered as a plain <a> and never marked current. */
  external?: boolean
  /**
   * Below 400px the label goes screen-reader-only and the icon carries the item.
   * Requires `icon`; the accessible name is unchanged.
   */
  compact?: boolean
}

/**
 * The reading band. Top edge sits just under the 56px header, bottom edge at
 * 45% of the viewport, so "current" means "this section's content occupies the
 * top of what you are reading", not "this section is somewhere on screen".
 */
const ROOT_MARGIN = '-72px 0px -55% 0px'

/** '/#system' -> '/', '/projects' -> '/projects'. */
function routeOf(href: string) {
  return href.split('#')[0] || '/'
}

/**
 * The header nav, with IntersectionObserver scroll-spy on the home page.
 *
 * The only client component in the header. It server-renders as a complete,
 * fully usable nav: with no JS the links all work and nothing is marked
 * current. The active indicator is absolutely positioned and always mounted,
 * so it can never move the row when it turns on.
 */
export default function SectionNav({ items }: { items: NavItem[] }) {
  const pathname = usePathname()
  const isHome = pathname === '/'
  const [inView, setInView] = useState<string | null>(null)

  // Depend on the ids by VALUE, not on the array identity — the prop is a fresh
  // array on every render, and an identity dep would re-run the observer setup
  // on each one.
  const spyKey = items.map((item) => item.sectionId ?? '').join('|')

  useEffect(() => {
    if (!isHome) {
      setInView(null)
      return
    }

    const sections = spyKey
      .split('|')
      .filter(Boolean)
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if (sections.length === 0) return

    const order = new Map<string, number>(sections.map((el, i) => [el.id, i] as const))
    const visible = new Set<string>()

    // Observer only. No scroll listener: this fires on band crossings, which is
    // a handful of callbacks per page rather than one per frame.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id)
          else visible.delete(entry.target.id)
        }

        // The section furthest down the document wins, so the nav updates the
        // moment a new heading crosses into the band rather than lagging behind.
        let current: string | null = null
        let best = -1
        for (const id of visible) {
          const index = order.get(id) ?? -1
          if (index > best) {
            best = index
            current = id
          }
        }
        setInView(current)
      },
      { rootMargin: ROOT_MARGIN, threshold: 0 },
    )

    for (const section of sections) observer.observe(section)
    return () => observer.disconnect()
  }, [isHome, spyKey])

  /**
   * 'page' for the exact route, 'true' for a page inside that section,
   * 'location' for a section in view — three genuinely different states, and
   * aria-current distinguishes them. Only one element on a page may claim
   * 'page', and on a detail page that element is the trailing breadcrumb, so
   * the 'Work' item settles for 'true' there.
   */
  function currentFor(item: NavItem) {
    if (item.external) return undefined
    if (item.sectionId && item.sectionId === inView) return 'location' as const
    if (isHome) return undefined
    const route = routeOf(item.href)
    if (route === '/') return undefined
    if (pathname === route) return 'page' as const
    if (pathname.startsWith(`${route}/`)) return 'true' as const
    return undefined
  }

  return (
    <nav
      aria-label="Primary"
      className="flex shrink-0 items-center gap-x-0.5 sm:gap-x-1"
    >
      {items.map((item) => {
        const current = currentFor(item)
        const active = current !== undefined

        const className = [
          'relative inline-flex h-14 min-w-10 items-center justify-center gap-1.5 px-2 text-[13px]',
          'transition-colors duration-200 ease-[var(--ease)]',
          // Keep the focus ring inside the header rather than letting it bleed
          // over the section below.
          'focus-visible:-outline-offset-4',
          'sm:px-3 sm:text-sm',
          active ? 'text-fg' : 'text-muted hover:text-fg',
        ].join(' ')

        const body = (
          <>
            {item.icon ? <Icon name={item.icon} /> : null}
            <span className={item.compact ? 'sr-only min-[400px]:not-sr-only' : undefined}>
              {item.label}
            </span>
            {/*
              Always mounted, so turning it on changes opacity and scale only —
              the row never reflows. Sits flush on the header hairline.
              Tailwind v4 compiles scale-x-* to the `scale` property rather than
              to `transform`, so `scale` is the name the transition list needs.
            */}
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-1 bottom-0 h-0.5 origin-left bg-accent transition-[opacity,scale] duration-200 ease-[var(--ease)] motion-reduce:transition-none ${
                active ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
              }`}
            />
          </>
        )

        return item.external ? (
          <a key={item.href} href={item.href} aria-current={current} className={className}>
            {body}
          </a>
        ) : (
          <Link key={item.href} href={item.href} aria-current={current} className={className}>
            {body}
          </Link>
        )
      })}
    </nav>
  )
}
