import Link from 'next/link'
import SectionNav, { type NavItem } from '@/components/SectionNav'
import { isPlaceholder } from '@/content/placeholder'
import { profile } from '@/content/profile'

/**
 * Four destinations, in the order the site presents them.
 *
 * `sectionId` is the home-page anchor each item stands for, which is what the
 * scroll-spy reads. Order matches the order of the sections down the page, so
 * the nav doubles as a map of where you are and what is left below you.
 */
const navItems: NavItem[] = [
  { label: 'About', href: '/#background', sectionId: 'background' },
  { label: 'Skills', href: '/#skills', sectionId: 'skills' },
  { label: 'Projects', href: '/#projects', sectionId: 'projects' },
  { label: 'System', href: '/#system', sectionId: 'system' },
  {
    label: 'Contact',
    href: `mailto:${profile.email}`,
    external: true,
    icon: 'mail',
    compact: true,
  },
]

/**
 * Sticky 56px header. Server component: only the nav inside it is client code.
 *
 * No backdrop-filter. On a near-black ground a blur is invisible, and on a
 * fixed/sticky element it costs a full-viewport re-composite on every scroll
 * frame in iOS Safari. A flat 92% ground plus a hairline does the same job.
 *
 * Also deliberately free of `transform`, `filter`, `contain` and `will-change`:
 * any of those on an ancestor would re-anchor the fixed .bg-layer and silently
 * kill the page background. `position: sticky` alone does not.
 */
export default function SiteHeader() {
  // The wordmark is the owner's name and may still be unfilled. Show it as a
  // dashed slot rather than letting a TODO string read as a styled brand.
  const namePending = isPlaceholder(profile.name)

  // Below 640px only the first name is drawn, so four nav items still fit on
  // one line at 320px. The remainder stays in the DOM as screen-reader-only
  // text (not `hidden`), so the link's accessible name is the full name at
  // every width. Split here rather than hardcoded: profile.ts stays the one
  // place the name is written.
  const [firstName, ...restOfName] = profile.name.split(' ')
  const surname = restOfName.join(' ')

  return (
    <header className="sticky top-0 z-40 h-14 border-b border-border bg-bg/92">
      <div className="mx-auto flex h-full w-full max-w-5xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          href="/"
          className="group flex h-14 min-w-0 items-center focus-visible:-outline-offset-4"
        >
          <span
            className={
              namePending
                ? 'truncate border-b border-dashed border-border text-sm font-semibold text-muted transition-colors group-hover:text-fg'
                : 'truncate text-sm font-semibold tracking-[-0.01em] text-fg transition-colors group-hover:text-accent'
            }
          >
            {namePending || !surname ? (
              profile.name
            ) : (
              <>
                {firstName}
                <span className="sr-only sm:not-sr-only">&nbsp;{surname}</span>
              </>
            )}
          </span>
        </Link>

        <SectionNav items={navItems} />
      </div>
    </header>
  )
}
